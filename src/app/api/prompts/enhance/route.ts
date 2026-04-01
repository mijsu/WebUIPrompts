import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    const systemPrompt = `You are an expert UI/UX prompt engineer. Your task is to enhance and expand user prompts to make them more detailed, specific, and effective for generating UI designs.

Enhance the prompt by:
1. Adding specific design elements (colors, typography, spacing)
2. Including layout details
3. Mentioning interactions and animations
4. Adding accessibility considerations
5. Specifying responsive design requirements

Keep the original intent but make it more comprehensive.
Respond with only the enhanced prompt text, no additional formatting.`;

    const completion = await zai.chat.completions.create({
      messages: [
        { role: "assistant", content: systemPrompt },
        { role: "user", content: `Enhance this UI prompt: ${prompt}` },
      ],
      thinking: { type: "disabled" },
    });

    const enhancedPrompt = completion.choices[0]?.message?.content;

    if (!enhancedPrompt) {
      return NextResponse.json(
        { error: "Failed to enhance prompt" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      originalPrompt: prompt,
      enhancedPrompt: enhancedPrompt,
    });
  } catch (error) {
    console.error("Enhance prompt error:", error);
    return NextResponse.json(
      { error: "Failed to enhance prompt" },
      { status: 500 }
    );
  }
}
