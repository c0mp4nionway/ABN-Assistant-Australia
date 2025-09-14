"use client";

import React from "react";
import PayPalCheckout from "./PayPalCheckout";

export default function ABNAssistLanding() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Circle Group — ABN Assistance</h1>
      <p className="mt-2">Circle Contracting Pty Ltd — ABN 92 665 105 322</p>

      <div className="mt-6 rounded-2xl border bg-white p-4 max-w-xl">
        <p className="text-sm text-gray-700">
          Pay a fixed $25 assistance fee and we’ll guide you and (if authorised) help lodge your ABN details.
        </p>

        {/* PayPal button inserted here */}
        <div className="mt-4">
          <PayPalCheckout />
          <p className="mt-2 text-xs text-gray-500">
            Payments processed by PayPal. We do not store card details.
          </p>
        </div>
      </div>
    </main>
  );
}
