import { forwardAuth } from "../_lib/forward";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id_student = searchParams.get("id_student");

  if (!id_student) {
    return Response.json(
      {
        statusCode: 400,
        error: "Bad Request",
        message: "id_student é obrigatório",
      },
      { status: 400 },
    );
  }

  const upstream = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/subjects?id_student=${encodeURIComponent(id_student)}`,
    { headers: forwardAuth(request) },
  );

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request: Request) {
  const body = await request.text();

  const upstream = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/subjects`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...forwardAuth(request) },
    body,
  });

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: { "Content-Type": "application/json" },
  });
}
