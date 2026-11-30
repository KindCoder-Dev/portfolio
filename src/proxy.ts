import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest, type ProxyConfig } from "next/server";

export function proxy(request: NextRequest) {
  const sessionToken = getSessionCookie(request);

  if (!sessionToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config: ProxyConfig = {
  matcher: ["/admin/:path*"],
};
