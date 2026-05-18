import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",

      messages: [
        {
          role: "system",
          content: `
Extract expense details from text.

Return ONLY valid JSON.

Format:
{
  "description": "",
  "amount": "",
  "members": "",
  "payer": ""
}
`,
        },

        {
          role: "user",
          content: body.text,
        },
      ],
    });

    return Response.json({
      success: true,
      data: completion.choices[0].message.content,
    });

  } catch (error) {

    return Response.json({
      success: false,
      message: "AI parsing failed",
    });

  }
}