import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Get all funds
export async function GET() {
  const records = await prisma.maintainfund.findMany({
    orderBy: { id: "desc" }
  });
  return NextResponse.json(records);
}

// Add new fund
export async function POST(request) {
  const { fund_name } = await request.json();

  const fund = await prisma.maintainfund.create({
    data: { fund_name }
  });

  return NextResponse.json({ message: "Fund added", fund });
}
