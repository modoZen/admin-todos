import prisma from "@/lib/prisma";

export async function GET() {
  await prisma.todo.deleteMany();

  await prisma.todo.createMany({
    data: [
      { description: "Piedra del alma", complete: true },
      { description: "Piedra del tiempo" },
      { description: "Piedra de la realidad" },
      { description: "Piedra del poder" },
      { description: "Piedra del espacio" },
    ],
  });

  return new Response(JSON.stringify({ message: "Seed executed" }));
}
