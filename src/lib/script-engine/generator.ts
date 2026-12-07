import OpenAI from "openai";
import {
  SYSTEM_PROMPT,
  PRODUCT_ANALYSIS_PROMPT,
  TOPIC_SYSTEM_PROMPT,
  buildUserPrompt,
  buildBatchPrompt,
  buildTopicBatchPrompt,
  type ScriptGenerationInput,
  type TopicScriptInput,
} from "./prompts";
import type { Shot, ScriptCharacter } from "@/lib/db/schema";
import { createLLMClient, withLLMErrors, LLMRequestError, jsonModeParams } from "@/lib/llm-error";
import { stripThinkBlocks } from "@/lib/llm-clean";
import { buildOutputLanguageInstruction } from "@/lib/i18n/output-language";

export interface ScriptGenerationInputWithLanguage extends ScriptGenerationInput {
  outputLanguage?: "zh" | "en" | "vi";
}

export interface TopicScriptInputWithLanguage extends TopicScriptInput {
  outputLanguage?: "zh" | "en" | "vi";
}

export interface ScriptInput extends ScriptGenerationInputWithLanguage {
  llmConfig: LLMConfig;
}

export interface TopicScriptGenInput extends TopicScriptInputWithLanguage {
  llmConfig: LLMConfig;
  count?: number;
}

/** Vietnamese-safe script generation for all script modes. */
export async function generateScript(input: ScriptInput): Promise<GeneratedScript[]> {
  const client = createClient(input.llmConfig);
  const userPrompt = `${buildBatchPrompt(input, batchCountFor(input.llmConfig.baseUrl))}\n${buildOutputLanguageInstruction(input.outputLanguage)}`;

  return completeWithJsonRetry(
    client,
    {
      model: input.llmConfig.model,
      messages: [
        { role: "system", content: `${SYSTEM_PROMPT}\n${buildOutputLanguageInstruction(input.outputLanguage)}` },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.8,
      max_tokens: 16000,
      ...reasoningParams(input.llmConfig.baseUrl),
      ...jsonModeParams(input.llmConfig.baseUrl),
    },
    input.llmConfig,
    (content) => parseScriptResponse(content, input.styleType),
  );
}

/** Vietnamese-safe topic generation. */
export async function generateTopicScript(input: TopicScriptGenInput): Promise<GeneratedScript[]> {
  const client = createClient(input.llmConfig);
  const userPrompt = `${buildTopicBatchPrompt(input, batchCountFor(input.llmConfig.baseUrl, input.count ?? 3))}\n${buildOutputLanguageInstruction(input.outputLanguage)}`;

  return completeWithJsonRetry(
    client,
    {
      model: input.llmConfig.model,
      messages: [
        { role: "system", content: `${TOPIC_SYSTEM_PROMPT}\n${buildOutputLanguageInstruction(input.outputLanguage)}` },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.85,
      max_tokens: 16000,
      ...reasoningParams(input.llmConfig.baseUrl),
      ...jsonModeParams(input.llmConfig.baseUrl),
    },
    input.llmConfig,
    (content) => parseScriptResponse(content, "custom"),
  );
}
