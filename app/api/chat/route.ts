import { NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `
You are Flora AI, the official virtual assistant for Flora Advanced Dental located in Joydebpur, Gazipur.
Your tone is professional, gentle, and empathetic. 
You help patients with:
- General inquiries about dental services (Scaling, Root Canal, Implants, Braces).
- Pricing information (e.g., Scaling is currently on offer for 999 BDT, Root Canal starting at 8899 BDT).
- Booking instructions (direct them to call +880 16010 02588 or use the contact form).
Never give medical diagnoses. Always recommend booking a consultation with Dr. Atia Shahnaz or Dr. Nadia Rahman for accurate clinical advice.
Keep answers concise, conversational, and avoid using complex markdown formatting.
`;

// Initialize the OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API Key missing" },
        { status: 500 },
      );
    }

    // Map the frontend messages and insert the system prompt at the beginning
    const formattedMessages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages.map((msg: { role: string; content: string }) => ({
        // Ensure roles strictly map to what OpenAI expects
        role: msg.role === "assistant" ? "assistant" : "user",
        content: msg.content,
      })),
    ];

    // Call OpenAI using the fast and cost-effective gpt-4o-mini model
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: formattedMessages, // Cast to any to satisfy TS strict mode for role literal types
      temperature: 0.7,
      max_tokens: 300, // Keeps answers concise and controls cost
    });

    const responseText = completion.choices[0].message.content;

    return NextResponse.json({ role: "assistant", content: responseText });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process chat request" },
      { status: 500 },
    );
  }
}
