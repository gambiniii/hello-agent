import { HelloOutput, OpenAiChatCompletion } from "./types/provider.type";

export const helloDeepseek = async (): Promise<HelloOutput> => {
  try {
    const apiKey = process.env.DEEPSEEK_API_KEY;
    const model = "deepseek-v4-flash";

    const url = `https://api.deepseek.com/chat/completions`;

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
      throw new Error(`Deepseek ${response.status}: ${await response.text()}`);
    }

    const json = (await response.json()) as OpenAiChatCompletion;
    const content = json?.choices?.[0]?.message?.content ?? "Default hello";

    return {
      ok: true,
      model,
      provider: "deepseek",
      message: content,
    };
  } catch (error) {
    throw new Error(
      `Error while trying to get a Deepseek response...: ${error}`,
    );
  }
};
