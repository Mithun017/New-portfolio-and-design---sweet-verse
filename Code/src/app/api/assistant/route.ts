import { NextResponse } from "next/server";
import { ASSISTANT_FALLBACK, findFAQAnswer } from "@/data/assistantFAQ";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const question = typeof body?.question === "string" ? body.question : "";
    const match = findFAQAnswer(question);

    return NextResponse.json({
      answer: match ? match.answer : ASSISTANT_FALLBACK,
      sectionId: match?.sectionId ?? null,
    });
  } catch {
    return NextResponse.json(
      { answer: ASSISTANT_FALLBACK, sectionId: null },
      { status: 400 }
    );
  }
}
