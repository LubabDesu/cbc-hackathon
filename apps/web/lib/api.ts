const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export type RewriteRequest = {
  text: string;
  mode: "neutral" | "balanced";
  preserve_reading_level: boolean;
};

export type RewriteResponse = {
  rewritten_text: string;
  rationale: string[];
};

export type ClimateSceneRequest = {
  location: string;
  timeframe_years: number;
  scenario: "current_trajectory" | "moderate_mitigation" | "high_emissions";
  community_notes?: string;
};

export type ClimateSceneResponse = {
  scene_prompt: string;
  narration_script: string;
  risk_factors: string[];
  provider_payload: Record<string, string | number | boolean | null>;
};

export async function checkHealth() {
  const response = await fetch(`${API_BASE_URL}/api/health`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error("API health check failed");
  }

  return response.json() as Promise<{ status: string }>;
}

export async function rewriteTextbook(payload: RewriteRequest) {
  const response = await fetch(`${API_BASE_URL}/api/textbook/rewrite`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Textbook rewrite failed");
  }

  return response.json() as Promise<RewriteResponse>;
}

export async function createClimateScene(payload: ClimateSceneRequest) {
  const response = await fetch(`${API_BASE_URL}/api/climate/scene`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Climate scene generation failed");
  }

  return response.json() as Promise<ClimateSceneResponse>;
}
