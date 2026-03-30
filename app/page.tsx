"use client";

import { useState } from "react";

export default function CognitiveBias() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("detect");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const prompt = `You are an expert cognitive psychologist, critical thinking coach, and debiasing specialist. Analyze the following decision, belief, or thought pattern for cognitive biases and distortions.

## User Input
${input}

## Mode
${mode === "detect" ? "Bias Detection & Reframing: Identify cognitive biases at play and offer reframing strategies." : "Deep Critical Thinking Analysis: Provide a comprehensive critical thinking analysis with bias mapping and structured reasoning improvement."}

## Instructions
Generate a comprehensive analysis with ALL of the following sections:

### THE SITUATION SUMMARY
[Restate what the user described in clear, neutral terms — showing you understood it accurately before evaluating it]

### DETECTED COGNITIVE BIASES (Labeled & Explained)
[Identify and label 4-7 specific cognitive biases that are likely influencing this situation. For each bias, provide:]
- **Bias Name** (e.g., Confirmation Bias, Availability Heuristic, Anchoring, Sunk Cost Fallacy, Dunning-Kruger, etc.)
- **What it is** — a brief, clear definition
- **How it's showing up here** — specific evidence from the user's description
- **Why we fall for it** — the evolutionary or psychological mechanism

### COGNITIVE DISTORTION TAXONOMY
[Map the identified biases onto a taxonomy — are they predominantly:]
- Heuristics & Simplifications (mental shortcuts that sometimes err)
- Motivated Reasoning biases (emotion-driven cognition)
- Social Cognition biases (how others shape our thinking)
- Memory & Retrospective biases
Explain your classification and what it implies.

### THE BIAS MAP / INFLUENCE DIAGRAM
[Describe a conceptual "map" showing how each bias interconnects and compounds the others in this specific situation. Show the cascade of reasoning distortions.]

### EVIDENCE AUDIT
[Based on the user's description, what evidence EXISTS that supports their belief/decision? What evidence is MISSING, IGNORED, or OVERWEIGHTED? List at least 3 points each.]

### REFRAMING STRATEGIES
[Offer 5-7 concrete, actionable reframing techniques the user can apply. Each should:]
- Name the technique
- Explain how it counters a specific identified bias
- Provide a sentence or two the user could say to themselves as a practical exercise

### CRITICAL THINKING EXERCISE
[Pose 5 challenging questions the user should honestly answer to stress-test their reasoning. Frame these as genuine intellectual challenges, not rhetorical traps.]

### CLOSING REFLECTION
[A brief, practical takeaway — one thing to remember, one thing to do differently starting today]

Use markdown. Be precise about which bias is which — don't just list vague criticisms. Show the psychology.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch { setOutput("Error connecting to generation service."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-2xl">🧠</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Cognitive Bias Detector
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Describe a decision or belief and AI will identify cognitive biases, explain why we fall for them, and offer evidence-based reframing strategies.
          </p>
        </div>

        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40" : "text-gray-400 hover:text-gray-200"}`}>
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">Your Decision, Belief, or Thought Pattern</label>
              <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. I didn't take that job offer because the company seemed unstable. My friend took a similar job and got laid off 6 months later..." rows={4} className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-yellow-500/60 focus:ring-1 focus:ring-yellow-500/30 transition-all resize-none" />
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-3">Analysis Mode</label>
              <div className="flex gap-3">
                {[{ value: "detect", label: "🔍 Bias Detection", desc: "Identify + reframe" }, { value: "deep", label: "🧩 Deep Analysis", desc: "Comprehensive critique" }].map((opt) => (
                  <button key={opt.value} onClick={() => setMode(opt.value)} className={`flex-1 py-3 px-4 rounded-xl border text-sm transition-all ${mode === opt.value ? "border-yellow-500/60 bg-yellow-500/10 text-yellow-400" : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"}`}>
                    <div className="font-medium">{opt.label}</div>
                    <div className="text-xs mt-1 opacity-70">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleGenerate} disabled={!input.trim() || loading} className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 border border-yellow-500/50 text-yellow-400 hover:from-yellow-500/30 hover:to-yellow-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {loading ? "⟳ Analyzing cognitive patterns..." : "🔍 Analyze for Cognitive Biases"}
            </button>
          </div>
        )}

        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">🧠</div>
                <p className="text-gray-400 text-sm">Mapping cognitive distortions...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="p-6">
                  <div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>{output}</div>
                </div>
                <div className="px-6 pb-4"><button onClick={() => setActiveTab("form")} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">← New analysis</button></div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">Your bias analysis will appear here...</div>
            )}
          </div>
        )}
        <p className="text-center text-gray-600 text-xs mt-8">Powered by DeepSeek · Cycle 49 · Cognitive Science</p>
      </div>
    </div>
  );
}
