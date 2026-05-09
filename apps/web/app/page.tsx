"use client";

import { ArrowRight, BookOpenCheck, Globe2, Server, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { checkHealth, createClimateScene, rewriteTextbook } from "../lib/api";

const sampleText =
  "The explorers discovered new land and brought civilization to the region, changing the lives of the native people forever.";

export default function Home() {
  const [apiStatus, setApiStatus] = useState<"checking" | "online" | "offline">("checking");
  const [rewrite, setRewrite] = useState<string>("");
  const [scenePrompt, setScenePrompt] = useState<string>("");

  useEffect(() => {
    checkHealth()
      .then(() => setApiStatus("online"))
      .catch(() => setApiStatus("offline"));
  }, []);

  async function handleRewrite() {
    const result = await rewriteTextbook({
      text: sampleText,
      mode: "balanced",
      preserve_reading_level: true
    });
    setRewrite(result.rewritten_text);
  }

  async function handleScene() {
    const result = await createClimateScene({
      location: "San Diego, California",
      timeframe_years: 30,
      scenario: "current_trajectory",
      community_notes: "Coastal neighborhoods, UCSD students, commuters, and small businesses."
    });
    setScenePrompt(result.scene_prompt);
  }

  return (
    <main className="page-shell">
      <section className="workspace">
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark">
              <Sparkles size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="eyebrow">Claude Builder Club</p>
              <h1>Hackathon Scaffold</h1>
            </div>
          </div>
          <div className="api-pill">
            <Server size={16} aria-hidden="true" />
            <span>API {apiStatus}</span>
          </div>
        </header>

        <div className="content-grid">
          <section className="intro-panel">
            <div>
              <p className="section-label">Track-flexible starter</p>
              <h2>
                Pick the track tomorrow. Keep the product loop ready today.
              </h2>
              <p className="intro-copy">
                This scaffold gives you typed API boundaries, provider stubs, and demo-ready frontend
                panels for the two strongest directions: textbook bias rewriting and climate future
                visualization.
              </p>
            </div>
            <div className="metric-grid">
              <Metric label="Backend" value="FastAPI" />
              <Metric label="Frontend" value="Next.js + TS" />
              <Metric label="Mode" value="Stateless first" />
            </div>
          </section>

          <section className="prototype-grid">
            <PrototypeCard
              icon={<BookOpenCheck size={22} aria-hidden="true" />}
              title="Textbook Bias Detector"
              description="Analyze framing, evidence, and perspective gaps. Rewrite toward neutral or balanced language."
              buttonLabel="Run rewrite stub"
              onClick={handleRewrite}
              output={rewrite || sampleText}
            />
            <PrototypeCard
              icon={<Globe2 size={22} aria-hidden="true" />}
              title="Climate Future Visualizer"
              description="Generate a 3D scene prompt and narration plan for a community under climate trajectories."
              buttonLabel="Build scene stub"
              onClick={handleScene}
              output={scenePrompt || "Scene prompt output will appear here."}
            />
          </section>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric">
      <p>{label}</p>
      <strong>{value}</strong>
    </div>
  );
}

function PrototypeCard({
  icon,
  title,
  description,
  buttonLabel,
  onClick,
  output
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonLabel: string;
  onClick: () => Promise<void>;
  output: string;
}) {
  return (
    <article className="prototype-card">
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <button
        type="button"
        onClick={onClick}
        className="action-button"
      >
        {buttonLabel}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
      <pre>{output}</pre>
    </article>
  );
}
