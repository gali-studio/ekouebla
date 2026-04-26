import { loadStripe, Stripe } from "@stripe/stripe-js";

type StripeEnv = "sandbox" | "live";

const clientToken = import.meta.env.VITE_PAYMENTS_CLIENT_TOKEN as string | undefined;
const environment: StripeEnv = clientToken?.startsWith("pk_test_") ? "sandbox" : "live";

let stripePromise: Promise<Stripe | null> | null = null;

export function getStripe(): Promise<Stripe | null> {
  if (!stripePromise) {
    if (!clientToken) {
      throw new Error("VITE_PAYMENTS_CLIENT_TOKEN is not set");
    }
    stripePromise = loadStripe(clientToken);
  }
  return stripePromise;
}

export function getStripeEnvironment(): StripeEnv {
  return environment;
}

// Map project IDs → Stripe price IDs (created via batch_create_product)
export const PROJECT_PRICE_IDS: Record<string, string> = {
  fantasia: "art_fantasia_one",
  kekeli: "art_kekeli_one",
  ascension: "art_ascension_one",
  medi: "art_medi_one",
  tar: "art_tar_one",
  xes: "art_xes_one",
  "gnamien-nkou": "art_gnamien_nkou_one",
  waves: "art_waves_one",
};
