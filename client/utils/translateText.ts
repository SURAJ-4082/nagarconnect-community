import translate from "translate";

translate.engine = "google";

export async function translateText(text: string, language: string) {
  if (!text) return "";

  // don't translate english
  if (language === "en") {
    return text;
  }

  try {
    const translated = await translate(text, language);

    return translated;
  } catch (error) {
    console.log(error);

    return text;
  }
}
