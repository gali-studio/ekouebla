import { createStripeClient, resolveServerEnv } from "../_shared/stripe.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface CheckoutRequest {
  priceId?: unknown;
  quantity?: unknown;
  customerEmail?: unknown;
  returnUrl?: unknown;
}

const MAX_QUANTITY = 5;

function genericError(status = 400) {
  return new Response(
    JSON.stringify({ error: "Unable to create checkout session. Please try again." }),
    { status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }

  try {
    const body = (await req.json()) as CheckoutRequest;

    // priceId — required, slug-shaped
    if (typeof body?.priceId !== "string" || !/^[a-zA-Z0-9_-]{1,64}$/.test(body.priceId)) {
      console.error("create-checkout: invalid priceId");
      return genericError();
    }
    // returnUrl — required, http(s)
    if (typeof body.returnUrl !== "string" || !/^https?:\/\//.test(body.returnUrl) || body.returnUrl.length > 2048) {
      console.error("create-checkout: invalid returnUrl");
      return genericError();
    }
    // quantity — optional, bounded integer
    let quantity = 1;
    if (body.quantity !== undefined && body.quantity !== null) {
      if (
        typeof body.quantity !== "number" ||
        !Number.isInteger(body.quantity) ||
        body.quantity < 1 ||
        body.quantity > MAX_QUANTITY
      ) {
        console.error("create-checkout: invalid quantity", body.quantity);
        return genericError();
      }
      quantity = body.quantity;
    }
    // customerEmail — optional, basic shape + length cap
    let customerEmail: string | undefined;
    if (body.customerEmail !== undefined && body.customerEmail !== null && body.customerEmail !== "") {
      if (
        typeof body.customerEmail !== "string" ||
        body.customerEmail.length > 255 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.customerEmail)
      ) {
        console.error("create-checkout: invalid customerEmail");
        return genericError();
      }
      customerEmail = body.customerEmail;
    }

    // Environment is derived server-side from configured secrets — never trusted from the client.
    const env = resolveServerEnv();
    const stripe = createStripeClient(env);

    const prices = await stripe.prices.list({ lookup_keys: [body.priceId] });
    if (!prices.data.length) {
      console.error("create-checkout: price not found for lookup_key", body.priceId);
      return genericError();
    }
    const stripePrice = prices.data[0];

    const session = await stripe.checkout.sessions.create({
      line_items: [{ price: stripePrice.id, quantity }],
      mode: "payment",
      ui_mode: "embedded",
      return_url: body.returnUrl,
      ...(customerEmail && { customer_email: customerEmail }),
    });

    return new Response(JSON.stringify({ clientSecret: session.client_secret }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    // Log full details server-side; do NOT leak Stripe/internal errors to the client.
    console.error("create-checkout error:", message);
    return genericError();
  }
});
