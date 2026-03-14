import type { AnalyzeRequest, AnalyzeResponse } from "../types";
import { analyzeResponseSchema } from "./schema";

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export async function analyzeStory(
  payload: AnalyzeRequest
): Promise<AnalyzeResponse> {
  const res = await fetch(`${BASE_URL}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? `Request failed: ${res.status}`);
  }
  const data = await res.json();
  return analyzeResponseSchema.parse(data) as AnalyzeResponse;
}
