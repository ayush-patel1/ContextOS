export type Platform = "chatgpt" | "claude" | "gemini" | "perplexity" | "unknown";
export interface CapturedConversation { platform: Platform; title: string; url: string; capturedAt: string; text: string; }
export interface ContextPackage { schemaVersion:"1.0"; title:string; sourcePlatform:Platform; sourceUrl:string; createdAt:string; objective:string; conversationContext:string; constraints:string[]; decisions:string[]; unresolvedItems:string[]; nextStep:string; disclaimer:string; }
export type PromptMode = "quick" | "smart" | "expert";
export interface OptimizePromptRequest { prompt:string; mode:PromptMode; taskType?:"general"|"coding"|"writing"|"research"|"analysis"; targetModel?:string; }
export interface OptimizePromptResponse { originalPrompt:string; optimizedPrompt:string; improvements:string[]; warnings:string[]; }
export type ExtensionMessage = {type:"CAPTURE_ACTIVE_TAB"} | {type:"INSERT_PROMPT";prompt:string} | {type:"TRANSFER_HANDOFF";destination:"chatgpt"|"claude"|"gemini"|"perplexity";handoffText:string} | {type:"OPEN_SIDE_PANEL"} | {type:"OPTIMIZE_ACTIVE_PROMPT";prompt:string;mode?:PromptMode};