import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const { email, password, action } = await request.json();

    if (!action) {
      return NextResponse.json({ message: "Action required" }, { status: 400 });
    }

    if (action === "login") {
      return await handleLogin(email, password);
    }

    if (action === "register") {
      return await handleRegister(email, password);
    }

    return NextResponse.json({ message: "Invalid action" }, { status: 400 });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Server Error", error: error.message },
      { status: 500 }
    );
  }
}

/* ---------------- LOGIN FUNCTION ---------------- */
async function handleLogin(email, password) {
  const user = await prisma.apartments.findUnique({
    where: { email },
  });

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return NextResponse.json(
      { message: "Incorrect password" },
      { status: 401 }
    );
  }

  return NextResponse.json(
    { message: "Login Success", user: { id: user.id, email: user.email } },
    { status: 200 }
  );
}


/* ---------------- REGISTER FUNCTION ---------------- */
async function handleRegister(email, password) {
  const existing = await prisma.user.findUnique({
    where: { email },
  });

  if (existing) {
    return NextResponse.json(
      { message: "Email already exists" },
      { status: 409 }
    );
  }

  const hashedPass = await bcrypt.hash(password, 10);

  const newUser = await prisma.user.create({
    data: {
      email,
      password: hashedPass,
    },
  });

  return NextResponse.json(
    { message: "User Registered Successfully", user: newUser },
    { status: 201 }
  );
}
