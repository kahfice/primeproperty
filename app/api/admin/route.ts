import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Verify the requesting user is a superadmin
    const { data: { user: authUser } } = await supabase.auth.getUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: userData } = await supabase
      .from("users")
      .select("role")
      .eq("id", authUser.id)
      .single();

    if (userData?.role !== "superadmin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { action } = body;

    if (action === "create") {
      const { email, full_name, password, role } = body;

      // Create user in Supabase Auth
      const { data: newAuthUser, error: authError } = await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

      if (authError) {
        // If admin API not available, use signUp as fallback
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });

        if (signUpError) {
          return NextResponse.json({ error: signUpError.message }, { status: 400 });
        }

        if (signUpData.user) {
          // Insert user record
          const { error: insertError } = await supabase.from("users").insert({
            id: signUpData.user.id,
            email,
            full_name,
            role,
            is_active: true,
          });

          if (insertError) {
            return NextResponse.json({ error: insertError.message }, { status: 400 });
          }
        }

        return NextResponse.json({ success: true });
      }

      if (newAuthUser.user) {
        // Insert user record
        const { error: insertError } = await supabase.from("users").insert({
          id: newAuthUser.user.id,
          email,
          full_name,
          role,
          is_active: true,
        });

        if (insertError) {
          return NextResponse.json({ error: insertError.message }, { status: 400 });
        }
      }

      // Audit log
      await supabase.from("audit_logs").insert({
        user_id: authUser.id,
        action: "CREATE",
        entity: "user",
        new_data: { email, full_name, role },
      });

      return NextResponse.json({ success: true });
    }

    if (action === "reset_password") {
      const { userId, password } = body;

      const { error } = await supabase.auth.admin.updateUserById(userId, {
        password,
      });

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      // Audit log
      await supabase.from("audit_logs").insert({
        user_id: authUser.id,
        action: "UPDATE",
        entity: "user",
        entity_id: userId,
        new_data: { action: "password_reset" },
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Admin API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
