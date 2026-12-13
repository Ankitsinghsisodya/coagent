import { createGeminiProvider } from "./gemini.js";
import { createGroqProvider } from "./groq.js";
import type { ModelInfo, Provider } from "./types.js";

// All supported models — add more here as needed
export const MODELS: ModelInfo[] = [
	// Gemini
	{
		id: "gemini-2.5-pro",
		name: "Gemini 2.5 Pro",
		provider: "gemini",
		contextWindow: 1_048_576,
		maxOutputTokens: 65536,
	},
	{
		id: "gemini-2.5-flash",
		name: "Gemini 2.5 Flash",
		provider: "gemini",
		contextWindow: 1_048_576,
		maxOutputTokens: 65536,
	},
	{
		id: "gemini-2.0-flash",
		name: "Gemini 2.0 Flash",
		provider: "gemini",
		contextWindow: 1_048_576,
		maxOutputTokens: 8192,
	},
	// Groq — free/developer chat models (llama-3.x is enterprise-only as of Aug 2026)
	// https://console.groq.com/docs/models
	{
		id: "openai/gpt-oss-120b",
		name: "GPT-OSS 120B",
		provider: "groq",
		contextWindow: 131_072,
		maxOutputTokens: 65_536,
	},
	{
		id: "openai/gpt-oss-20b",
		name: "GPT-OSS 20B",
		provider: "groq",
		contextWindow: 131_072,
		maxOutputTokens: 65_536,
	},
	{
		id: "qwen/qwen3.8-27b",
		name: "Qwen3.8 27B",
		provider: "groq",
		contextWindow: 131_072,
		maxOutputTokens: 16_384,
	},
];

export function createProvider(providerName: string, apiKey: string): Provider {
	switch (providerName) {
		case "gemini":
			return createGeminiProvider(apiKey);
		case "groq":
			return createGroqProvider(apiKey);
		default:
			throw new Error(`Unknown provider: "${providerName}". Available: gemini, groq`);
	}
}

export function getModelInfo(modelId: string): ModelInfo | undefined {
	return MODELS.find((m) => m.id === modelId);
}

export function getProviderModels(providerName: string): ModelInfo[] {
	return MODELS.filter((m) => m.provider === providerName);
}

export function getDefaultModel(providerName: string): string {
	const models = getProviderModels(providerName);
	if (models.length === 0) throw new Error(`No models for provider: ${providerName}`);
	return models[0]!.id;
}
