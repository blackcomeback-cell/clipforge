/** Vietnamese prompt and output-language support for AI-generated scripts. */

export type OutputLanguage = "zh" | "en" | "vi";

export function normalizeOutputLanguage(raw: unknown): OutputLanguage {
  const value = String(raw ?? "").toLowerCase();
  if (value === "vi" || value === "vi-vn" || value.startsWith("vi_")) return "vi";
  if (value === "zh" || value === "zh-cn" || value.startsWith("zh-") || value.startsWith("zh_")) return "zh";
  if (value === "en" || value.startsWith("en-") || value.startsWith("en_")) return "en";
  return "zh";
}

/** Append a high-priority instruction that controls the language of generated titles and narration. */
export function buildOutputLanguageInstruction(language: unknown): string {
  const normalized = normalizeOutputLanguage(language);

  if (normalized === "vi") {
    return `
【NGÔN NGỮ ĐẦU RA — BẮT BUỘC, ƯU TIÊN CAO NHẤT】
- Toàn bộ kịch bản, title, voiceover, description, character dialogue, caption, SEO title, hashtag text, coverText, interactionGuide và description trong JSON phải bằng tiếng Việt tự nhiên.
- Không được trả lời bằng tiếng Trung hoặc tiếng Anh, trừ trường hợp tên thương hiệu, tên sản phẩm hoặc thuật ngữ chuyên ngành không có bản dịch tự nhiên.
- Giữ nguyên JSON field names, enum values và visual prompt bằng tiếng Anh.
- Mọi lời dẫn phải nghe tự nhiên như người Việt đang nói trong video ngắn thương mại, không dịch từng câu theo kiểu máy.
- Phải dùng dấu câu tiếng Việt, từ ngữ phổ biến và đúng ngữ cảnh bán hàng tại Việt Nam.
`;
  }

  if (normalized === "en") {
    return `
【OUTPUT LANGUAGE — REQUIRED, HIGHEST PRIORITY】
- Write titles, voiceovers, dialogue, captions, descriptions and SEO text in natural English.
- Keep JSON field names, enum values and image-generation visual prompts in English.
`;
  }

  return `
【输出语言 — 强制要求，最高优先级】
- 所有 title、voiceover、对白、字幕、描述和 SEO 文案必须使用自然、地道的简体中文。
- 保持 JSON 字段名、枚举值不变；用于 AI 图像/视频生成的 visual prompt 可继续使用英文。
`;
}
