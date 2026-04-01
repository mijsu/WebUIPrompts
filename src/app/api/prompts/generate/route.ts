import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, style, enhance } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    const systemPrompt = `You are an expert UI/UX designer and prompt engineer. Your task is to generate detailed, high-quality UI prompts for websites and applications.

When given a description, generate 3-6 unique UI prompt variations that:
1. Are detailed and specific
2. Include design elements like colors, typography, layout
3. Mention interactions and animations where appropriate
4. Are tailored to the requested style

For each prompt, provide:
- A catchy title
- The detailed prompt text
- 2-3 relevant tags

Respond in JSON format:
{
  "prompts": [
    {
      "id": "1",
      "title": "...",
      "prompt": "...",
      "tags": ["...", "..."]
    }
  ]
}`;

    const styleDescriptions: Record<string, string> = {
      minimal: "clean, minimalist design with lots of whitespace, simple typography, and subtle colors",
      "dark-saas": "professional dark theme with gradients, glassmorphism effects, and accent colors",
      glassmorphism: "frosted glass effects, blur, transparency, and subtle shadows",
      corporate: "professional business design with conservative colors and clear hierarchy",
      startup: "bold, modern design with vibrant colors, animations, and engaging visuals",
    };

    const styleDesc = styleDescriptions[style] || styleDescriptions["dark-saas"];

    const userPrompt = enhance
      ? `First, enhance this prompt to be more detailed and specific, then generate UI variations:\n\nOriginal: ${prompt}\n\nStyle: ${styleDesc}`
      : `Generate UI prompt variations for:\n\nDescription: ${prompt}\n\nStyle: ${styleDesc}`;

    const completion = await zai.chat.completions.create({
      messages: [
        { role: "assistant", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      thinking: { type: "disabled" },
    });

    const response = completion.choices[0]?.message?.content;

    if (!response) {
      return NextResponse.json(
        { error: "Failed to generate prompts" },
        { status: 500 }
      );
    }

    // Try to parse the JSON response
    try {
      const parsed = JSON.parse(response);
      return NextResponse.json({
        success: true,
        prompts: parsed.prompts || [],
      });
    } catch {
      // If parsing fails, return a structured response
      return NextResponse.json({
        success: true,
        prompts: [
          {
            id: "1",
            title: "AI Generated UI",
            prompt: response,
            tags: [style, "ai-generated", "custom"],
          },
        ],
      });
    }
  } catch (error) {
    console.error("Generate prompt error:", error);
    return NextResponse.json(
      { error: "Failed to generate prompts" },
      { status: 500 }
    );
  }
}
