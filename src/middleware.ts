import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

let locales = ["en", "ru", "uz"];
let defaultLocale = "uz";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if there is any supported locale in the pathname
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect if there is no locale
  request.nextUrl.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip Next.js internals, API routes, and static assets
    "/((?!_next|api|favicon\\.ico|icon\\.svg|robots\\.txt|sitemap\\.xml|images|svg|og-image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
