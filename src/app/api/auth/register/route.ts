import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { RegisterSchema } from "@/lib/validations/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createSession } from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Validate input
    const parsed = RegisterSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, email, password, role } = parsed.data;

    // 2. Check if user already exists
    const supabase = createServerSupabaseClient();
    const { data: existingUser } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .single();

    if (existingUser) {
      return Response.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    // 3. Hash the password
    const passwordHash = await bcrypt.hash(password, 12);

    // 4. Insert user into database
    const { data: newUser, error: insertError } = await supabase
      .from("users")
      .insert({
        name,
        email,
        password_hash: passwordHash,
        role,
      })
      .select("id, name, email, role")
      .single();

    if (insertError || !newUser) {
      console.error("User insert error:", insertError);
      return Response.json(
        { error: "Failed to create account. Please try again." },
        { status: 500 }
      );
    }

    // 5. Create session (JWT cookie)
    await createSession(newUser.id, newUser.role);

    // 6. Return user data
    return Response.json(
      {
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Register error:", error);
    return Response.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
