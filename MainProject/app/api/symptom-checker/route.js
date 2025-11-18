import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // make sure this is in your .env
});

export async function POST(req) {
  try {
    const { symptoms, days } = await req.json();

    if (!symptoms || !days) {
      return new Response(
        JSON.stringify({ error: "Please provide both symptoms and number of days." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const prompt = `
You are MediGro AI, a medical assistant.

A patient reports the following symptoms: ${symptoms}, lasting for ${days} day(s).
Provide possible conditions or advice. Keep it concise, clear, and professional.
`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini", // or "gpt-4" if you have access
      messages: [{ role: "user", content: prompt }],
    });

    const diagnosis = response.choices[0]?.message?.content || "No response from AI";

    return new Response(
      JSON.stringify({ diagnosis }),
      { headers: { "Content-Type": "application/json" } }
    );

  } catch (err) {
    console.error("OpenAI API Error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to get AI response" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
