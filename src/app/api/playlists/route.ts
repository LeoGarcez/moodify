import { NextResponse } from "next/server";
import { auth } from "../../../../auth";
import { getUserPlaylists } from "@/lib/spotify";

export async function GET() {
  const session = await auth();

  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const playlists = await getUserPlaylists(session.accessToken);
  return NextResponse.json({ playlists });
}
