import { HelloOutput, OpenAiChatCompletion } from "./types/provider.type";

export const helloGroq = async (): Promise<HelloOutput> => {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      throw new Error("GROQ_API_KEY environment variable is not set.");
    }

    const model = "llama-3.1-8b-instant";
    const url = "https://api.groq.com/openai/v1/chat/completions";

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "user",
            content: "Say a short hello",
          },
        ],
        temperature: 0,
      }),
    });

    if (!response.ok) {
      throw new Error(`Groq ${response.status}: ${await response.text()}`);
    }

    const json = (await response.json()) as OpenAiChatCompletion;
    const content = json?.choices?.[0]?.message?.content ?? "Default hello";

    return {
      ok: true,
      provider: "groq",
      model,
      message: String(content).trim(),
    };
  } catch (error) {
    throw new Error(`Error while trying to get a Groq response...: ${error}`);
  }
};
