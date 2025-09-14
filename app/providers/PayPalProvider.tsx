"use client";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

export default function PayPalProvider({ children }: { children: React.ReactNode }) {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!;
  const options = { clientId, currency: "AUD", intent: "capture", components: "buttons" as const };
  return <PayPalScriptProvider options={options}>{children}</PayPalScriptProvider>;
}
