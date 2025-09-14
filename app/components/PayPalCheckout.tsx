"use client";
import { PayPalButtons } from "@paypal/react-paypal-js";

export default function PayPalCheckout() {
  return (
    <div className="relative z-20">
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={async () => {
          const r = await fetch("/api/paypal/create-order", { method: "POST" });
          const d = await r.json();
          if (!d?.id) throw new Error("Failed to create order");
          return d.id;
        }}
        onApprove={async (data) => {
          const r = await fetch("/api/paypal/capture-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderID: data.orderID }),
          });
          const out = await r.json();
          if (out.status === "COMPLETED") window.location.href = "/success";
          else alert("Payment not completed. Status: " + out.status);
        }}
        onError={(e) => { console.error(e); alert("PayPal error. Please try again."); }}
      />
    </div>
  );
}
