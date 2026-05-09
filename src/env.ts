import dotenv from "dotenv";

let loaded = false;

export const loadEnv = (): void => {
  if (!loaded) {
    dotenv.config();
    loaded = true;
  }
};
