import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function DELETE(request) {
  const { id } = await request.json();

  await prisma.maintainfund.delete({
    where: { id }
  });

  return NextResponse.json({ message: "Fund deleted" });
}
