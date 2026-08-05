import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request: { headers: request.headers } });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: Array<{ name: string; value: string; options: any }>) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Refreshes the session cookie if expired. Required so Server
  // Components always see a valid session.
  //
  // NOTE: Supabase refresh tokens are single-use (rotated on every
  // refresh). Next.js dev mode fires several near-simultaneous requests
  // for the same navigation (link prefetch + the actual navigation, or
  // Fast Refresh), and each one hits this middleware. The first request
  // to refresh wins and gets a new token; any other concurrent request
  // still holding the old cookie will fail with
  // "Invalid Refresh Token: Already Used". That failure is expected and
  // harmless — the winning request already updated the session cookie —
  // so we swallow it here instead of letting it spam the server console.
  try {
    await supabase.auth.getUser();
  } catch (error) {
    const isKnownRefreshRace =
      error instanceof Error &&
      error.message.includes("Refresh Token");
    if (!isKnownRefreshRace) {
      console.error("Unexpected auth error in middleware:", error);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
