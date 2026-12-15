import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { serialNumber, activationCode, purchaseDate, seller } = await req.json();

  if (!serialNumber || !activationCode || !purchaseDate) {
    return NextResponse.json({ message: "Missing required fields." }, { status: 400 });
  }

  // TODO: placeholder only. This does not yet check the serial number or
  // activation code against real data, and it does not save the product.
  // Replace with the real backend check when it is ready.
  return NextResponse.json({ message: "Product verified", serialNumber, seller });
}