import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("access-token")?.value;
  const role = req.cookies.get("access-role")?.value;

  // إذا ما في توكن → رجع لصفحة تسجيل الدخول
  if (!token && !req.nextUrl.pathname.startsWith("/Login")) {
    return NextResponse.redirect(new URL("/Login", req.url));
  }

  // صفحات خاصة بالمدير فقط
  const adminPages = ["/Users", "/Expenses", "/Calculations"];
  if (adminPages.some((path) => req.nextUrl.pathname.startsWith(path))) {
    if (role !== "مدير") {
      return NextResponse.redirect(new URL("/403", req.url)); // صفحة رفض صلاحية
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/Welcome/:path*",
    "/Users/:path*",
    "/Courses/:path*",
    "/Staff/:path*",
    "/Expenses/:path*",
    "/Calculations/:path*",
    "/Students/:path*",
    "/Teachers/:path*",
    "/403/:path*",
  ],
};
