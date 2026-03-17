import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { QuoteFormData, QuoteData } from "@/lib/types";
import { buildPrompt } from "@/lib/ai-prompt";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API-nyckel saknas. Konfigurera OPENAI_API_KEY." },
        { status: 500 }
      );
    }

    const formData: QuoteFormData = await request.json();

    if (!formData.job_description || !formData.job_type || !formData.region) {
      return NextResponse.json(
        { error: "Jobbeskrivning, typ av arbete och region krävs." },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });
    const prompt = buildPrompt(formData);

    const completion = await openai.chat.completions.create({
      model: "gpt-5-mini",
      messages: [
        {
          role: "system",
          content:
            "Du är en expert på svenska byggkalkyler och offerter. Svara alltid med korrekt JSON utan markdown-formatering.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.3,
      max_tokens: 4000,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json(
        { error: "Tomt svar från AI. Försök igen." },
        { status: 500 }
      );
    }

    // Strip markdown code fences if present
    const cleaned = content
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const quoteData: QuoteData = JSON.parse(cleaned);

    // Validate structure
    if (!quoteData.arbetsmoment || !quoteData.sammanfattning) {
      return NextResponse.json(
        { error: "Ogiltigt svar från AI. Saknar arbetsmoment eller sammanfattning." },
        { status: 500 }
      );
    }

    return NextResponse.json(quoteData);
  } catch (error) {
    console.error("Quote generation error:", error);
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Kunde inte tolka AI-svaret. Försök igen." },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { error: "Ett fel uppstod vid genereringen. Försök igen." },
      { status: 500 }
    );
  }
}
