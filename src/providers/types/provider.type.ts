export type Provider = "openai" | "gemini" | "groq" | "deepseek";

export type HelloOutput = {
  ok: true;
  provider: Provider;
  model: string;
  message: string;
};

export type GeminiGeneratedContent = {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
};

// Valid for deepseek, openai and groq
export type OpenAiChatCompletion = {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
};
