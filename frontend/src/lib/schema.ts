import { z } from "zod";

/** Request schema for form validation. Matches backend AnalyzeRequest. */
export const analyzeRequestSchema = z.object({
  userStory: z.string().min(1, "User story is required"),
  techStack: z.string().min(1, "Tech stack is required"),
  context: z.string().optional().nullable(),
});

/** Response schema for API response validation. Matches backend AnalyzeResponse. */
export const analyzeResponseSchema = z.object({
  rAndD: z.string(),
  developingSteps: z.array(z.string()),
  libraryDownloadSteps: z.array(z.string()),
  idePrompt: z.string(),
});

export type AnalyzeRequestInput = z.infer<typeof analyzeRequestSchema>;
export type AnalyzeResponseOutput = z.infer<typeof analyzeResponseSchema>;
