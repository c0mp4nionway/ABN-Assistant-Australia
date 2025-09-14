// app/api/paypal/capture-order/route.ts
import { NextRequest, NextResponse } from "next/server";
import { API_BASE, getAccessToken } from "../lib";

export async function POST(req: NextRequest) {
  const { orderID } = await req.json();
  if (!orderID) return NextResponse.json({ error: "orderID required" }, { status: 400 });

  const token = await getAccessToken();

  const res = await fetch(`${API_BASE}/v2/checkout/orders/${orderID}/capture`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  // TODO: store order/capture details and notify admin here.
  // Example fields: data.status === "COMPLETED", data.purchase_units[0].payments.captures[0].id

  if (!res.ok) {
    return NextResponse.json({ error: data }, { status: 400 });
  }

  return NextResponse.json({ status: data.status, data });
}
