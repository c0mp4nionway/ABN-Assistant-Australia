// app/api/paypal/create-order/route.ts
import { NextResponse } from "next/server";
import { API_BASE, getAccessToken } from "../lib";

export async function POST() {
  const token = await getAccessToken();

  const body = {
    intent: "CAPTURE",
    purchase_units: [
      {
        description: "ABN application assistance",
        amount: { currency_code: "AUD", value: "25.00" },
      },
    ],
    application_context: {
      shipping_preference: "NO_SHIPPING",
    },
  };

  const res = await fetch(`${API_BASE}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  if (!res.ok) {
    return NextResponse.json({ error: data }, { status: 400 });
  }

  return NextResponse.json({ id: data.id });
}
