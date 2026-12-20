import { NextRequest, NextResponse } from "next/server";

const thankYouHosts = new Set([
  "thankyoupage.magarsara.com",
  "www.thankyoupage.magarsara.com",
]);

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host")?.split(":")[0].toLowerCase();
  if (thankYouHosts.has(hostname ?? "") && request.nextUrl.pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/thank-you";
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.png|robots.txt|sitemap.xml).*)"],
};
