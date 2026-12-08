
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
    const cookieStore = await cookies();

    const isLoggedIn =
        cookieStore.get("gv_logged_in")?.value === "true";

    const userId = cookieStore.get("gv_user_id")?.value;

    return NextResponse.json({
        isLoggedIn,
        userId: userId || null,
        hasUserId: /^\d+$/.test(userId || ""),
    });
}
