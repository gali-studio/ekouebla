import { createClient } from "npm:@supabase/supabase-js@2";
import { type StripeEnv, verifyWebhook } from "../_shared/stripe.ts";

let _supabase: ReturnType<typeof createClient> | null = null;
function getSupabase() {
  if (!_supabase) {
    _supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );
  }
  return _supabase;
}

async function handleCheckoutCompleted(session: any, env: StripeEnv) {
  const lineItem = session.line_items?.data?.[0] || null;
  const priceId =
    lineItem?.price?.metadata?.lovable_external_id || lineItem?.price?.id || null;

  await (getSupabase().from("orders") as any).insert({
    stripe_session_id: session.id,
    stripe_payment_intent_id: session.payment_intent || null,
    customer_email: session.customer_details?.email || session.customer_email || null,
    customer_name: session.customer_details?.name || null,
    amount_total: session.amount_total,
    currency: session.currency,
    price_id: priceId,
    status: session.payment_status || "paid",
    environment: env,
  });
}

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    // Environment is determined by which configured webhook secret verifies
    // the signature — never trusted from the URL or the client.
    const { event, env } = await verifyWebhook(req);

    switch (event.type) {
      case "checkout.session.completed":
      case "transaction.completed":
        await handleCheckoutCompleted(event.data.object, env);
        break;
      default:
        console.log("Unhandled event:", event.type);
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("Webhook error:", e);
    return new Response("Webhook error", { status: 400 });
  }
});
