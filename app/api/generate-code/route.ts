import { type NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const { projectName, description, framework } = await request.json();

    if (!description) {
      return NextResponse.json(
        { error: "Description is required" },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are an expert ${framework} developer. Generate a complete, production-ready React component based on the following requirements:

Project Name: ${projectName}
Framework: ${framework}
Description: ${description}

Requirements:
1. Create a modern, responsive component using Tailwind CSS
2. Use TypeScript if applicable
3. Include proper imports for any UI components (assume shadcn/ui is available)
4. Make it functional and interactive where appropriate
5. Follow best practices for ${framework}
6. Include proper accessibility attributes
7. Use semantic HTML elements

Generate ONLY the code without any explanations or markdown formatting. The code should be ready to copy and paste into a ${framework} project.`

    const result = await model.generateContent(prompt);
    const generatedCode = result.response.text();

    return NextResponse.json({
      code: generatedCode,
      framework,
      projectName,
    });
  } catch (error: any) {
    console.error("Code generation error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate code" },
      { status: 500 }
    );
  }
}
