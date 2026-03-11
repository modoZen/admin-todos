import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const take = Number(searchParams.get("take") ?? "10");
  const skip = Number(searchParams.get("skip") ?? "0");

  if (isNaN(take) || take < 1) {
    return NextResponse.json(
      { error: "Take tiene que ser un número positivo" },
      { status: 400 },
    );
  }

  if (isNaN(skip) || skip < 0) {
    return NextResponse.json(
      { error: "Skip tiene que ser un número no negativo" },
      { status: 400 },
    );
  }

  const todos = await prisma.todo.findMany({
    take: take,
    skip: skip,
  });

  return NextResponse.json(todos);
}
