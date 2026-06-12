import { useState } from "react";
import { codeSnippets } from "../data/projectData";
import { SectionTitle } from "./PipelineSteps";

const TABS = [
  { key: "preprocessing", label: "preprocessing.py", icon: "🧹" },
  { key: "pca", label: "feature_engineering.py", icon: "📐" },
  { key: "models", label: "models.py", icon: "🤖" },
  { key: "shap", label: "shap_explainer.py", icon: "🔍" },
  { key: "linearAlgebra", label: "linear_algebra.py", icon: "🧮" },
  { key: "mainRunner", label: "main.py", icon: "▶️" },
];

// Simple token-based Python syntax highlighter (no external deps needed)
function highlightPython(code: string): React.ReactNode[] {
  const lines = code.split("\n");
  return lines.map((line, i) => {
    // Determine line type
    const isComment = line.trim().startsWith("#");
    const isDocstring = line.trim().startsWith('"""') || line.trim().startsWith("'''");

    if (isComment) {
      return (
        <div key={i} className="text-slate-500 select-text">
          {line || " "}
        </div>
      );
    }

    if (isDocstring) {
      return (
        <div key={i} className="text-emerald-400 select-text">
          {line || " "}
        </div>
      );
    }

    // Tokenise the line
    const tokens = tokeniseLine(line);
    return (
      <div key={i} className="select-text min-h-[1.5em]">
        {tokens.map((tok, j) => (
          <span key={j} style={{ color: tok.color }}>
            {tok.text}
          </span>
        ))}
        {tokens.length === 0 && " "}
      </div>
    );
  });
}

type Token = { text: string; color: string };

function tokeniseLine(line: string): Token[] {
  const keywords = new Set([
    "def", "class", "import", "from", "return", "if", "else", "elif",
    "for", "while", "in", "not", "and", "or", "is", "True", "False",
    "None", "with", "as", "pass", "break", "continue", "lambda", "yield",
  ]);
  const builtins = new Set(["print", "len", "range", "zip", "enumerate", "dict", "list", "set", "int", "float", "str"]);

  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    // Inline comment
    if (line[i] === "#") {
      tokens.push({ text: line.slice(i), color: "#64748b" });
      break;
    }

    // String literal
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let end = i + 1;
      while (end < line.length && line[end] !== quote) {
        if (line[end] === "\\") end++;
        end++;
      }
      tokens.push({ text: line.slice(i, end + 1), color: "#a3e635" });
      i = end + 1;
      continue;
    }

    // Number
    if (/[0-9]/.test(line[i]) && (i === 0 || !/\w/.test(line[i - 1]))) {
      let end = i;
      while (end < line.length && /[0-9._e]/.test(line[end])) end++;
      tokens.push({ text: line.slice(i, end), color: "#fb923c" });
      i = end;
      continue;
    }

    // Word (keyword / builtin / identifier)
    if (/[a-zA-Z_]/.test(line[i])) {
      let end = i;
      while (end < line.length && /\w/.test(line[end])) end++;
      const word = line.slice(i, end);
      let color = "#e2e8f0"; // default identifier
      if (keywords.has(word)) color = "#c084fc";
      else if (builtins.has(word)) color = "#38bdf8";
      else if (/^[A-Z]/.test(word)) color = "#fbbf24"; // ClassName
      // decorator / function def next word
      tokens.push({ text: word, color });
      i = end;
      continue;
    }

    // Operators / punctuation
    if (/[=+\-*/<>!&|%^~@]/.test(line[i])) {
      tokens.push({ text: line[i], color: "#f472b6" });
      i++;
      continue;
    }

    // Whitespace and other chars
    tokens.push({ text: line[i], color: "#e2e8f0" });
    i++;
  }

  return tokens;
}

export default function CodeViewer() {
  const [activeTab, setActiveTab] = useState<string>("preprocessing");

  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label="Source Code"
          title="Readable Python Implementation"
          sub="Human-written code — each file is self-contained, well-commented, and follows clean coding principles"
        />

        <div className="mt-10 bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-3 text-slate-400 text-sm font-mono">house-price-xai /</span>
          </div>

          {/* Tabs */}
          <div className="flex overflow-x-auto border-b border-slate-700 bg-slate-800/60 scrollbar-thin">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`shrink-0 px-4 py-2.5 text-xs font-mono font-semibold border-r border-slate-700 transition-colors ${
                  activeTab === tab.key
                    ? "bg-slate-900 text-indigo-400 border-b-2 border-b-indigo-500"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* Code body */}
          <div className="p-6 overflow-x-auto max-h-[600px] overflow-y-auto">
            <pre className="text-sm leading-6 font-mono">
              {highlightPython(codeSnippets[activeTab] || "")}
            </pre>
          </div>

          {/* Footer bar */}
          <div className="flex items-center justify-between px-4 py-2 bg-indigo-900/30 border-t border-slate-700 text-xs font-mono text-slate-500">
            <span>Python 3.11 · UTF-8</span>
            <span>{(codeSnippets[activeTab] || "").split("\n").length} lines</span>
            <span>house-price-xai/{TABS.find((t) => t.key === activeTab)?.label}</span>
          </div>
        </div>

        {/* Copy hint */}
        <p className="text-center text-xs text-slate-400 mt-3">
          All code is human-readable and follows Python best practices — no auto-generated boilerplate
        </p>
      </div>
    </section>
  );
}
