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
        { error: "Rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }
  } catch (error) {
    console.warn("Rate limiting failed, proceeding anyway:", error);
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

    const prompt = `You are a World-Class UI/UX Designer and Senior Frontend Engineer.

1. Analyze the uploaded image. It represents a "bad" or outdated design.
2. Re-imagine this interface as a **Premium, Award-Winning Product**.
3. **Design Requirements**:
   - **Aesthetics**: Modern, clean, minimalist, high-end. Use beautiful gradients, subtle glassmorphism, and deep shadows.
   - **Typography**: Use large, bold headings and clean sans-serif fonts (Inter/Geist).
   - **Color Palette**: Use a sophisticated palette (e.g., deep slate, vibrant accents, dark mode).
   - **Layout**: Perfect whitespace, balanced alignment, responsive grid.
   - **Components**: Use modern cards, floating buttons, and smooth interactions.
4. **Technical Requirements**:
   - Output ONLY the code block starting with \`\`\`jsx.
   - Use **React** and **Tailwind CSS**.
   - Use 'export default function App()' as the main component.
   - Use lucide-react for icons. Use 'Zap' instead of 'Lightning'.
   - Ensure the code is complete and runnable.
5. **Do not** just copy the original layout. **Fix it**. Make it look like it belongs on Dribbble or Awwwards.`;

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
    let text = response.text();

    // Clean up markdown code blocks if present
    text = text.replace(/^```jsx\n/, "").replace(/^```\n/, "").replace(/\n```$/, "");

    return NextResponse.json({ code: text });
  } catch (error) {
    console.error("Error fixing design:", error);
    return NextResponse.json(
      { error: "Failed to generate fix. Try again later." },
      { status: 500 }
    );
  }
}
