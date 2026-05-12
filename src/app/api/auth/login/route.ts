import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { LoginSchema } from "@/lib/validations/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createSession } from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Validate input
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    // 2. Find user by email
    const supabase = createServerSupabaseClient();
    const { data: user, error: fetchError } = await supabase
      .from("users")
      .select("id, name, email, password_hash, role")
      .eq("email", email)
      .single();

    if (fetchError || !user) {
      return Response.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    // 3. Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return Response.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    // 4. Create session (JWT cookie)
    await createSession(user.id, user.role);

    // 5. Return user data (never return password_hash)
    return Response.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return Response.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
