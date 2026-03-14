import { useState, FormEvent } from "react";
import type { AnalyzeResponse } from "../types";
import { analyzeRequestSchema } from "../lib/schema";
import { analyzeStory } from "../lib/api";
import { AnalysisResult } from "./AnalysisResult";

export function StoryForm() {
  const [userStory, setUserStory] = useState("");
  const [techStack, setTechStack] = useState("");
  const [context, setContext] = useState("");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    const parsed = analyzeRequestSchema.safeParse({
      userStory: userStory.trim(),
      techStack: techStack.trim(),
      context: context.trim() || undefined,
    });
    if (!parsed.success) {
      setError(parsed.error.errors.map((e) => e.message).join("; "));
      return;
    }
    setLoading(true);
    try {
      const data = await analyzeStory(parsed.data);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 24 }}>
      <h1 style={{ marginBottom: 8 }}>Story-to-Dev</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>
        Add your user story and tech stack; get R&D notes, development steps, library install steps, and an IDE prompt.
      </p>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="userStory" style={{ display: "block", marginBottom: 4, fontWeight: 600 }}>
            User story *
          </label>
          <textarea
            id="userStory"
            value={userStory}
            onChange={(e) => setUserStory(e.target.value)}
            rows={4}
            placeholder="As a user, I want to..."
            style={{ width: "100%", padding: 8, fontFamily: "inherit" }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="techStack" style={{ display: "block", marginBottom: 4, fontWeight: 600 }}>
            Tech stack *
          </label>
          <input
            id="techStack"
            type="text"
            value={techStack}
            onChange={(e) => setTechStack(e.target.value)}
            placeholder="e.g. React, TypeScript, Node"
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="context" style={{ display: "block", marginBottom: 4, fontWeight: 600 }}>
            Optional context
          </label>
          <textarea
            id="context"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            rows={2}
            placeholder="Any extra context..."
            style={{ width: "100%", padding: 8, fontFamily: "inherit" }}
          />
        </div>
        <button type="submit" disabled={loading} style={{ padding: "10px 20px", cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "Analyzing…" : "Analyze"}
        </button>
      </form>
      {error && (
        <div style={{ marginTop: 16, padding: 12, background: "#fee", color: "#c00", borderRadius: 6 }}>
          {error}
        </div>
      )}
      {result && (
        <div style={{ marginTop: 24 }}>
          <AnalysisResult data={result} />
        </div>
      )}
    </div>
  );
}
