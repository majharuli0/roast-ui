import { NextRequest, NextResponse } from "next/server";
import { ratelimit } from "@/lib/ratelimit";
import { model } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  // Rate Limit Check
  const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1";
  
  try {
    const { success } = await ratelimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: "You've been roasted too much today. Come back tomorrow." },
        { status: 429 }
      );
    }
  } catch (error) {
    console.warn("Rate limiting failed, proceeding anyway:", error);
    // Fail open if rate limiting errors (e.g. missing keys)
  }

  try {
    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Image = buffer.toString("base64");

    const prompt = `You are a world-class UI/UX Designer with a massive ego and a sharp tongue. You are reviewing a junior designer's work.

1. Analyze the uploaded interface image.
2. Identifies 3-4 critical flaws (alignment, contrast, spacing, typography).
3. ROAST the design. Be funny, sarcastic, and brutally honest. Use metaphors.
4. Keep it under 150 words.`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Image,
          mimeType: file.type,
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ roast: text });
  } catch (error) {
    console.error("Error roasting image:", error);
    return NextResponse.json(
      { error: "Failed to roast image. Try again later." },
      { status: 500 }
    );
  }
}
