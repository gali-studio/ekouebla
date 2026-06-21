import { encode } from "https://deno.land/std@0.168.0/encoding/hex.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";

const getEnv = (key: string): string => {
  const value = Deno.env.get(key);
  if (!value) throw new Error(`${key} is not configured`);
  return value;
};

export type StripeEnv = "sandbox" | "live";

const GATEWAY_STRIPE_BASE = "https://connector-gateway.lovable.dev/stripe";

// Server-side derivation of the active Stripe environment. Prefer 'live' when
// a live API key is configured; otherwise fall back to 'sandbox'. Clients
// must NOT be trusted to choose this.
export function resolveServerEnv(): StripeEnv {
  const live = Deno.env.get("STRIPE_LIVE_API_KEY");
  return live && live.length > 0 ? "live" : "sandbox";
}

export function getConnectionApiKey(env: StripeEnv): string {
  return env === "sandbox"
    ? getEnv("STRIPE_SANDBOX_API_KEY")
    : getEnv("STRIPE_LIVE_API_KEY");
}


export function createStripeClient(env: StripeEnv): Stripe {
  const connectionApiKey = getConnectionApiKey(env);
  const lovableApiKey = getEnv("LOVABLE_API_KEY");

  return new Stripe(connectionApiKey, {
    apiVersion: "2025-03-31.basil",
    httpClient: Stripe.createFetchHttpClient((url: string | URL, init?: RequestInit) => {
      const gatewayUrl = url.toString().replace("https://api.stripe.com", GATEWAY_STRIPE_BASE);
      return fetch(gatewayUrl, {
        ...init,
        headers: {
          ...Object.fromEntries(new Headers(init?.headers).entries()),
          "X-Connection-Api-Key": connectionApiKey,
          "Lovable-API-Key": lovableApiKey,
        },
      });
    }),
  });
}

export async function verifyWebhook(
  req: Request
): Promise<{ event: { type: string; data: { object: any } }; env: StripeEnv }> {
  const signature = req.headers.get("stripe-signature");
  const body = await req.text();

  if (!signature || !body) throw new Error("Missing signature or body");

  let timestamp: string | undefined;
  const v1Signatures: string[] = [];
  for (const part of signature.split(",")) {
    const [key, value] = part.split("=", 2);
    if (key === "t") timestamp = value;
    if (key === "v1") v1Signatures.push(value);
  }

  if (!timestamp || v1Signatures.length === 0) throw new Error("Invalid signature format");

  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (age > 300) throw new Error("Webhook timestamp too old");

  // Try each configured webhook secret; the one whose HMAC matches selects env.
  const candidates: Array<{ env: StripeEnv; secret: string | undefined }> = [
    { env: "live", secret: Deno.env.get("PAYMENTS_LIVE_WEBHOOK_SECRET") },
    { env: "sandbox", secret: Deno.env.get("PAYMENTS_SANDBOX_WEBHOOK_SECRET") },
  ];

  for (const { env, secret } of candidates) {
    if (!secret) continue;
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const signed = await crypto.subtle.sign(
      "HMAC",
      key,
      new TextEncoder().encode(`${timestamp}.${body}`)
    );
    const expected = new TextDecoder().decode(encode(new Uint8Array(signed)));
    if (v1Signatures.includes(expected)) {
      return { event: JSON.parse(body), env };
    }
  }

  throw new Error("Invalid webhook signature");
}

