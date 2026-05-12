import { getSession } from "@/lib/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    // 1. Read session from cookie
    const session = await getSession();
    if (!session) {
      return Response.json({ user: null }, { status: 401 });
    }

    // 2. Fetch fresh user data from database
    const supabase = createServerSupabaseClient();
    const { data: user, error } = await supabase
      .from("users")
      .select("id, name, email, role, city")
      .eq("id", session.userId)
      .single();

    if (error || !user) {
      return Response.json({ user: null }, { status: 401 });
    }

    // 3. Check if vendor has completed onboarding (has a vendor listing)
    let hasVendorProfile = false;
    if (user.role === "vendor") {
      const { data: vendor } = await supabase
        .from("vendors")
        .select("id")
        .eq("owner_id", user.id)
        .single();

      hasVendorProfile = !!vendor;
    }

    return Response.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        city: user.city,
        hasVendorProfile,
      },
    });
  } catch (error) {
    console.error("Auth me error:", error);
    return Response.json({ user: null }, { status: 500 });
  }
}
