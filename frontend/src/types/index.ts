/** Request payload for POST /analyze */
export interface AnalyzeRequest {
  userStory: string;
  techStack: string;
  context?: string | null;
}

/** Response from POST /analyze (camelCase from API) */
export interface AnalyzeResponse {
  rAndD: string;
  developingSteps: string[];
  libraryDownloadSteps: string[];
  idePrompt: string;
}
