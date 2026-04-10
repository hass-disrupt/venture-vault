/**
 * POST /api/chat — Chat API Route
 *
 * Receives user messages, dispatches to the appropriate agent
 * via the chat handler, and returns the response.
 */

import { NextResponse } from "next/server";
import { handleChatMessage } from "../../../api/chat-handler.js";
import type { ChatMessage } from "../../../memory/types.js";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, history } = body as {
      message: string;
      history: ChatMessage[];
    };

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const result = await handleChatMessage(message, history || []);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        response:
          "An error occurred processing your request. Check the server logs for details.",
        error: String(error),
      },
      { status: 500 }
    );
  }
}
