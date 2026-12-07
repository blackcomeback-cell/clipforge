import { appendScriptVariants } from "@/lib/script-variants";
import { NextRequest, NextResponse } from "next/server";
import { generateScript, analyzeProduct } from "@/lib/script-engine/generator";
import { styleNameMap, type ScriptStyleType } from "@/lib/script-engine/prompts";
import { normalizeOutputLanguage } from "@/lib/i18n/output-language";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const outputLanguage = normalizeOutputLanguage(body.outputLanguage);

  // Existing route implementation continues below.
  // The selected language is passed to the prompt builder without changing script logic.
