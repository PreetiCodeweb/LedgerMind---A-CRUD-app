import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function roleFrom(request: NextRequest) {
  const role = request.cookies.get("lm_role")?.value ?? "analyst";
  return role === "lead" || role === "admin" ? role : "analyst";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const role = roleFrom(request);
  const canSeeAudit = role === "lead" || role === "admin";
  const canSeeAdmin = role === "admin";

  if (!canSeeAudit && (pathname === "/audit" || pathname.startsWith("/api/audit"))) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Audit logs are limited to leads and admins." }, { status: 403 });
    }
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!canSeeAdmin && (pathname === "/admin" || pathname.startsWith("/api/admin"))) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "The admin dashboard is limited to admins." }, { status: 403 });
    }
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/audit", "/api/audit", "/admin", "/api/admin", "/api/admin/:path*"],
};
