// ============================================
// PRIME PROPERTY - Supabase Middleware Client
// ============================================

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protected routes - redirect to login if not authenticated
  if (
    !user &&
    request.nextUrl.pathname.startsWith("/agent") &&
    !request.nextUrl.pathname.startsWith("/agent/login")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/agent/login";
    return NextResponse.redirect(url);
  }

  // If user is logged in and trying to access login page, redirect to dashboard
  if (user && request.nextUrl.pathname === "/agent/login") {
    const url = request.nextUrl.clone();
    url.pathname = "/agent/dashboard";
    return NextResponse.redirect(url);
  }

  // Check if user is active
  if (user && request.nextUrl.pathname.startsWith("/agent/") && !request.nextUrl.pathname.startsWith("/agent/login")) {
    const { data: userData } = await supabase
      .from("users")
      .select("is_active, role")
      .eq("id", user.id)
      .single();

    if (!userData?.is_active) {
      await supabase.auth.signOut();
      const url = request.nextUrl.clone();
      url.pathname = "/agent/login";
      url.searchParams.set("error", "account_disabled");
      return NextResponse.redirect(url);
    }

    // Check superadmin-only routes
    const superadminRoutes = ["/agent/admin", "/agent/audit-log"];
    const isCreatingProperty = request.nextUrl.pathname === "/agent/property/create";
    const isEditingProperty = request.nextUrl.pathname.match(/\/agent\/property\/[^/]+\/edit/);

    if (
      userData.role !== "superadmin" &&
      (superadminRoutes.some((route) => request.nextUrl.pathname.startsWith(route)) ||
        isCreatingProperty ||
        isEditingProperty)
    ) {
      const url = request.nextUrl.clone();
      url.pathname = "/agent/dashboard";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}
