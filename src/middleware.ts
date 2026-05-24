import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware-client";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
