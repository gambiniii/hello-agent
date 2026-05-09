import { helloDeepseek } from "../providers/deepseek.provider";
import { helloGemini } from "../providers/gemini.provider";
import { helloGroq } from "../providers/groq.provider";
import { HelloOutput, Provider } from "../providers/types/provider.type";

type Providers = {
  [provider in Provider]: () => Promise<HelloOutput>;
};

const providers: Providers = {
  deepseek: helloDeepseek,
  gemini: helloGemini,
  groq: helloGroq,
  openai: helloDeepseek,
};

export const selectAndHello = async (): Promise<HelloOutput> => {
  const defaultProvider = (
    process.env.PROVIDER || "gemini"
  ).toLowerCase() as Provider;

  const helloFunction = providers[defaultProvider];

  return helloFunction();
};
