import { NextRequest, NextResponse } from "next/server";

// Protects every route with HTTP Basic Auth. Credentials come from
// BASIC_AUTH_USER / BASIC_AUTH_PASSWORD (set in .env locally, and in the
// Vercel project's environment variables for production).
//
// If either env var is unset, auth always fails closed (nobody gets in)
// rather than silently allowing everyone through.
export function middleware(request: NextRequest) {
  const expectedUser = process.env.BASIC_AUTH_USER;
  const expectedPassword = process.env.BASIC_AUTH_PASSWORD;

  const authHeader = request.headers.get("authorization");
  if (expectedUser && expectedPassword && authHeader?.startsWith("Basic ")) {
    const decoded = atob(authHeader.slice("Basic ".length));
    const separatorIndex = decoded.indexOf(":");
    const user = decoded.slice(0, separatorIndex);
    const password = decoded.slice(separatorIndex + 1);

    if (user === expectedUser && password === expectedPassword) {
      return NextResponse.next();
    }
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="pachiwin"' },
  });
}

export const config = {
  // Protect everything except Next's own static/image assets.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
