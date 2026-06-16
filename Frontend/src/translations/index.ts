import en from "./en";
import hi from "./hi";
import mr from "./mr";

export type Translations = typeof en;
export type Language = "en" | "hi" | "mr";

const translations: Record<Language, Translations> = { en, hi: hi as unknown as Translations, mr: mr as unknown as Translations };

export default translations;
