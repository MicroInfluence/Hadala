import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_HOST,
  ADMIN_SITE_URL,
  NO_INDEX_HEADER_VALUE,
} from "@/config/site";

function withAdminHeaders(response: NextResponse): NextResponse {
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Robots-Tag", NO_INDEX_HEADER_VALUE);
  return response;
}

function isLocalDevHost(host: string): boolean {
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.startsWith("192.168.")
  );
}

const ADMIN_ALLOWED_PUBLIC_PATHS = new Set([
  "/robots.txt",
  "/sitemap.xml",
  "/icon.png",
  "/apple-icon.png",
  "/manifest.webmanifest",
]);

const SCANNER_PREFIXES = [
  "/.git",
  "/.env",
  "/.npmrc",
  "/.bash_history",
  "/secrets.json",
  "/config.php",
  "/wp-",
  "/storage/logs",
];

const SCANNER_EXTENSIONS = [".sql", ".bak", ".zip", ".tar.gz"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lowerPath = pathname.toLowerCase();

  if (
    SCANNER_PREFIXES.some((prefix) => lowerPath.startsWith(prefix)) ||
    SCANNER_EXTENSIONS.some((ext) => lowerPath.endsWith(ext))
  ) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();

  // Dedicated isolated Admin Console host: admin.hadala.com.ng
  if (host === ADMIN_HOST) {
    if (pathname === "/") {
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = "/admin";
      return withAdminHeaders(NextResponse.rewrite(rewriteUrl));
    }
    if (pathname === "/admin" || pathname === "/admin/") {
      return withAdminHeaders(NextResponse.redirect(`${ADMIN_SITE_URL}/`, 308));
    }
    if (pathname === "/api/admin" || pathname.startsWith("/api/admin/")) {
      return withAdminHeaders(NextResponse.next());
    }
    if (ADMIN_ALLOWED_PUBLIC_PATHS.has(pathname)) {
      return NextResponse.next();
    }
    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": NO_INDEX_HEADER_VALUE,
      },
    });
  }

  // Block /admin and /api/admin on all non-admin production hosts
  if (
    !isLocalDevHost(host) &&
    (lowerPath === "/admin" ||
      lowerPath.startsWith("/admin/") ||
      lowerPath === "/api/admin" ||
      lowerPath.startsWith("/api/admin/"))
  ) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon\\.ico|images/).*)"],
};
