import { NextRequest } from "next/server";
import { VendorOnboardingSchema } from "@/lib/validations/vendor";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/session";

/**
 * Generate a URL-safe slug from vendor name.
 * Appends a short random suffix to ensure uniqueness.
 */
function generateSlug(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .substring(0, 50);

  const suffix = Math.random().toString(36).substring(2, 7);
  return `${base}-${suffix}`;
}

export async function POST(request: NextRequest) {
  try {
    // 1. Check authentication
    const session = await getSession();
    if (!session) {
      return Response.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    // 2. RBAC: Only vendors can create listings
    if (session.role !== "vendor") {
      return Response.json(
        { error: "Access denied. Only vendors can create business listings." },
        { status: 403 }
      );
    }

    // 3. Check if vendor already has a listing
    const supabase = createServerSupabaseClient();
    const { data: existingVendor } = await supabase
      .from("vendors")
      .select("id")
      .eq("owner_id", session.userId)
      .single();

    if (existingVendor) {
      return Response.json(
        { error: "You already have a business listing." },
        { status: 409 }
      );
    }

    // 4. Validate input
    const body = await request.json();
    const parsed = VendorOnboardingSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, category, city, area, address } = parsed.data;

    // 5. Generate unique slug
    const slug = generateSlug(name);

    // 6. Insert vendor into database
    const { data: vendor, error: insertError } = await supabase
      .from("vendors")
      .insert({
        owner_id: session.userId,
        name,
        slug,
        category,
        city: city.toLowerCase(),
        area,
        address,
        status: "closed",
      })
      .select("id, name, slug")
      .single();

    if (insertError || !vendor) {
      console.error("Vendor insert error:", insertError);
      return Response.json(
        { error: "Failed to create business listing. Please try again." },
        { status: 500 }
      );
    }

    // 7. Update user's city if not set
    await supabase
      .from("users")
      .update({ city: city.toLowerCase() })
      .eq("id", session.userId);

    return Response.json(
      {
        vendor: {
          id: vendor.id,
          name: vendor.name,
          slug: vendor.slug,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Vendor onboarding error:", error);
    return Response.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
