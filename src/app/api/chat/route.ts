import OpenAI from "openai";
import type { ChatRequest } from "@/lib/types";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_MESSAGE = {
  role: "system" as const,
  content:
    "You are a helpful AI copilot embedded in a productivity dashboard. " +
    "You help users summarize content, explain concepts, brainstorm ideas, " +
    "and suggest improvements. Be concise, clear, and actionable. " +
    "Use markdown formatting when it helps readability.",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequest;

    if (!body.messages?.length) {
      return Response.json(
        { error: "Messages are required." },
        { status: 400 }
      );
    }

    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        SYSTEM_MESSAGE,
        ...body.messages.map((m) => ({ role: m.role, content: m.content })),
      ],
      temperature: 0.7,
      max_tokens: 1024,
      stream: true,
    });

    const encoder = new TextEncoder();

    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content;
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (err) {
    console.error("Chat API error:", err);

    const message =
      err instanceof OpenAI.APIError
        ? `OpenAI error: ${err.message}`
        : "Something went wrong. Please try again.";

    return Response.json({ error: message }, { status: 500 });
  }
}
