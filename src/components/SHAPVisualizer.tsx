import { shapValues } from "../data/projectData";
import { SectionTitle } from "./PipelineSteps";

// SHAP beeswarm / bar chart — rendered in pure CSS/SVG to match Python output style
export default function SHAPVisualizer() {
  const maxImportance = shapValues[0].importance;

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-indigo-50 to-violet-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label="Explainability (XAI)"
          title="SHAP Feature Importance"
          sub="Mean |SHAP value| — how much each feature contributed to predictions on average"
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bar chart */}
          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <h3 className="font-bold text-slate-800">Global SHAP Bar Chart</h3>
            </div>
            <div className="space-y-3">
              {shapValues.map((item, i) => (
                <div key={item.feature} className="group">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-mono font-semibold text-slate-700 w-36 truncate">
                      {item.feature}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{item.importance.toFixed(3)}</span>
                  </div>
                  <div className="relative h-5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(item.importance / maxImportance) * 100}%`,
                        background:
                          i < 5
                            ? "linear-gradient(90deg, #6366f1, #8b5cf6)"
                            : i < 10
                            ? "linear-gradient(90deg, #3b82f6, #6366f1)"
                            : "linear-gradient(90deg, #94a3b8, #6366f1)",
                      }}
                    />
                    <div
                      className="absolute left-0 top-0 h-full rounded-full opacity-0 group-hover:opacity-20 transition-opacity"
                      style={{ width: "100%", background: "#6366f1" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: SHAP explanation card + waterfall example */}
          <div className="space-y-6">
            {/* Explanation panel */}
            <div className="bg-white rounded-2xl border border-indigo-100 p-6 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">How SHAP Works</h3>
              <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <div className="flex gap-3 items-start">
                  <div className="mt-0.5 w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0">
                    1
                  </div>
                  <p>
                    <strong className="text-slate-800">TreeExplainer</strong> computes exact Shapley
                    values for XGBoost — no approximations needed.
                  </p>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="mt-0.5 w-6 h-6 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-bold text-xs shrink-0">
                    2
                  </div>
                  <p>
                    Each SHAP value φᵢ tells you: <em>"How much did feature i push this prediction
                    above or below the base value?"</em>
                  </p>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="mt-0.5 w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">
                    3
                  </div>
                  <p>
                    Global importance = <code className="bg-slate-100 px-1 rounded">mean(|φᵢ|)</code>{" "}
                    averaged over all predictions in the validation set.
                  </p>
                </div>
              </div>

              {/* Formula */}
              <div className="mt-5 bg-slate-900 rounded-xl p-4">
                <p className="text-xs text-slate-400 mb-2 font-mono">// SHAP additive decomposition</p>
                <p className="text-emerald-400 font-mono text-sm">
                  f(x) = φ₀ + Σᵢ φᵢ(x)
                </p>
                <p className="text-indigo-300 font-mono text-xs mt-2">
                  {"// φ₀ = base value (mean prediction)"}
                  <br />
                  {"// φᵢ = contribution of feature i"}
                </p>
              </div>
            </div>

            {/* Mini waterfall */}
            <div className="bg-white rounded-2xl border border-indigo-100 p-6 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-1">Waterfall Example</h3>
              <p className="text-xs text-slate-500 mb-4">
                Single prediction — base $179k → final $312k
              </p>
              <WaterfallMini />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Simplified waterfall chart as pure JSX
function WaterfallMini() {
  const contributions = [
    { feature: "Base value", value: 179000, delta: 0, type: "base" },
    { feature: "OverallQual=9", value: 230000, delta: +51000, type: "positive" },
    { feature: "GrLivArea=2100", value: 267000, delta: +37000, type: "positive" },
    { feature: "GarageCars=3", value: 285000, delta: +18000, type: "positive" },
    { feature: "YearBuilt=2005", value: 297000, delta: +12000, type: "positive" },
    { feature: "MSZoning=RM", value: 289000, delta: -8000, type: "negative" },
    { feature: "OverallCond=5", value: 283000, delta: -6000, type: "negative" },
    { feature: "LotArea (sm)", value: 279000, delta: -4000, type: "negative" },
    { feature: "Prediction", value: 312000, delta: +33000, type: "final" },
  ];

  const maxVal = 320000;
  const minVal = 160000;
  const range = maxVal - minVal;

  return (
    <div className="space-y-1.5">
      {contributions.map((c) => {
        const barLeft = ((Math.min(c.value, c.value - Math.abs(c.delta)) - minVal) / range) * 100;
        const barWidth = (Math.abs(c.delta || 51000) / range) * 100;
        const color =
          c.type === "base"
            ? "#94a3b8"
            : c.type === "final"
            ? "#6366f1"
            : c.type === "positive"
            ? "#10b981"
            : "#ef4444";

        return (
          <div key={c.feature} className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-600 w-32 shrink-0 truncate">{c.feature}</span>
            <div className="flex-1 h-4 bg-slate-100 rounded-sm relative overflow-hidden">
              <div
                className="absolute top-0 h-full rounded-sm transition-all"
                style={{
                  left: `${c.type === "negative" ? barLeft : Math.max(0, barLeft)}%`,
                  width: `${Math.max(barWidth, 2)}%`,
                  background: color,
                }}
              />
            </div>
            <span
              className="text-xs font-bold font-mono w-16 text-right shrink-0"
              style={{ color }}
            >
              {c.delta > 0 ? "+" : ""}{c.delta !== 0 ? `$${(Math.abs(c.delta) / 1000).toFixed(0)}k` : `$${(c.value / 1000).toFixed(0)}k`}
            </span>
          </div>
        );
      })}
    </div>
  );
}
