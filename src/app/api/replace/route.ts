import { NextRequest, NextResponse } from "next/server";
import { auth } from "../../../../auth";
import { generateReplacementTrack } from "@/lib/claude";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { mood, energy, currentTracks, trackToReplace } = body as {
    mood: string;
    energy?: number;
    currentTracks: Array<{ title: string; artist: string }>;
    trackToReplace: { title: string; artist: string };
  };

  if (!mood || !trackToReplace) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const suggestion = await generateReplacementTrack(
    mood,
    currentTracks,
    trackToReplace,
    energy,
  );

  return NextResponse.json({ suggestion });
}
