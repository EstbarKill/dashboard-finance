import { login } from "../../../services/auth.service";

export async function POST({ request }) {
  const { email, password } = await request.json();

  try {
    const { token, user } = await login(email, password);

    return new Response(
      JSON.stringify({
        user: {
          id: user.id,
          name: user.name,
          role: user.role,
        },
      }),
      {
        status: 200,
        headers: {
          "Set-Cookie": `token=${token}; HttpOnly; Path=/; Max-Age=28800`,
        },
      }
    );
  } catch (e) {
    return new Response(
      JSON.stringify({ message: e.message }),
      { status: 401 }
    );
  }
}
