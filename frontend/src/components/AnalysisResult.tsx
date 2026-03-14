import type { AnalyzeResponse } from "../types";

interface Props {
  data: AnalyzeResponse;
}

export function AnalysisResult({ data }: Props) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 20, background: "#fafafa" }}>
      <h2 style={{ marginTop: 0, marginBottom: 16 }}>Analysis</h2>

      <section style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 8, fontSize: 14, color: "#555" }}>R&D (libraries / tools)</h3>
        <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{data.rAndD}</p>
      </section>

      <section style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 8, fontSize: 14, color: "#555" }}>Developing steps</h3>
        <ol style={{ margin: 0, paddingLeft: 20 }}>
          {data.developingSteps.map((step, i) => (
            <li key={i} style={{ marginBottom: 4 }}>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 8, fontSize: 14, color: "#555" }}>Library download steps</h3>
        <ol style={{ margin: 0, paddingLeft: 20 }}>
          {data.libraryDownloadSteps.map((step, i) => (
            <li key={i} style={{ marginBottom: 4, fontFamily: "monospace" }}>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h3 style={{ marginBottom: 8, fontSize: 14, color: "#555" }}>IDE prompt</h3>
        <pre
          style={{
            margin: 0,
            padding: 12,
            background: "#eee",
            borderRadius: 6,
            overflow: "auto",
            fontSize: 13,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {data.idePrompt}
        </pre>
      </section>
    </div>
  );
}
