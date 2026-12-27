import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getSupabase } from "@/lib/supabase";

const anthropic = new Anthropic();

export async function POST(req: NextRequest) {
  const { message } = await req.json();

  if (!message || typeof message !== "string") {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const response = await anthropic.messages.create({
    model: "claude-sonnet-5-6",
    max_tokens: 1024,
    messages: [{ role: "user", content: message }],
  });

  const reply =
    response.content[0].type === "text" ? response.content[0].text : "";

  await getSupabase().from("runs").insert({
    input: message,
    output: reply,
  });

  return NextResponse.json({ reply });
}
