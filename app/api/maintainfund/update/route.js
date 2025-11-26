import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function PUT(request) {
  const { id, fund_name } = await request.json();

  const updated = await prisma.maintainfund.update({
    where: { id },
    data: { fund_name }
  });

  return NextResponse.json({ message: "Fund updated", updated });
}
