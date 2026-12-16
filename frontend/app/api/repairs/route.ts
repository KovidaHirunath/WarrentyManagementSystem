import { NextResponse } from "next/server";
import type { NewRepairRequest } from "@/features/repair and services/types";

export async function POST(req: Request) {
  const { productId, issueCategory, serviceCenter, description } = (await req.json()) as Partial<NewRepairRequest>;

  if (!productId || !issueCategory || !serviceCenter || !description?.trim()) {
    return NextResponse.json({ message: "Missing required fields." }, { status: 400 });
  }

  // TODO: placeholder only. This does not save the request anywhere, and the
  // id is made up. Replace with the real backend call when it is ready.
  const id = `RP-${Math.floor(1000 + Math.random() * 9000)}`;
  return NextResponse.json({ message: "Repair request submitted", id }, { status: 201 });
}
