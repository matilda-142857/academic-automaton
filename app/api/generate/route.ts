import { NextResponse } from "next/server";
import { generateFlashcards } from "@/lib/cohere";

export async function POST(req: Request) {
  const { topic } = await req.json();
  if (!topic) {
    return NextResponse.json({ error: "Topic is required" }, { status: 400 });
  }

  try {
    const flashcards = await generateFlashcards(topic);
    return NextResponse.json({ flashcards });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to generate flashcards" }, { status: 500 });
  }
}
