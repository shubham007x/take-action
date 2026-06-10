import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Only protect /dashboard routes
  if (path.startsWith("/dashboard")) {
    const authCookie = request.cookies.get("admin_session");
    
    if (!authCookie || authCookie.value !== "authenticated") {
      // Redirect to login if not authenticated
      const url = new URL("/login", request.url);
      url.searchParams.set("callbackUrl", path);
      return NextResponse.redirect(url);
    }
  }

  // Redirect /login to /dashboard if already authenticated
  if (path === "/login") {
    const authCookie = request.cookies.get("admin_session");
    if (authCookie && authCookie.value === "authenticated") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
