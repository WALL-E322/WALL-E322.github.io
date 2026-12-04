import { NextResponse, type NextRequest } from "next/server";

// English is the default at "/": serve /en/* content without showing /en in the URL.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/en${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, locale-prefixed paths, and any file with an extension (art, pdf, the game demo).
  matcher: ["/((?!_next|en(?:/|$)|fa(?:/|$)|.*\\..*).*)"],
};
