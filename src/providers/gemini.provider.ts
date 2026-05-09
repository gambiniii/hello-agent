import { GeminiGeneratedContent, Provider } from "./types/provider.type";

type HelloOutput = {
  ok: true;
  provider: Provider;
  model: string;
  message: string;
};

export async function helloGemini(): Promise<HelloOutput> {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set.");
    }

    const model = "gemini-3.1-flash-lite";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: "Say a short hello",
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini ${response.status}: ${await response.text()}`);
    }

    const json = (await response.json()) as GeminiGeneratedContent;

    const text =
      json.candidates?.[0].content?.parts?.[0].text ?? "Hello as default";

    return {
      ok: true,
      provider: "gemini",
      model,
      message: String(text).trim(),
    };
  } catch (error) {
    throw new Error(`Error while trying to get a Gemini response...: ${error}`);
  }
}
