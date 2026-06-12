import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { pcaVariance, correlationFeatures, correlationMatrix } from "../data/projectData";
import { SectionTitle } from "./PipelineSteps";

export default function PCASection() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label="Linear Algebra"
          title="PCA via Eigendecomposition"
          sub="Covariance matrix → Eigenvectors → Principal Components — retaining 95% variance in ~35 components"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
          {/* Scree + cumulative chart */}
          <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6">
            <h3 className="font-bold text-slate-800 mb-1">Scree Plot & Cumulative Variance</h3>
            <p className="text-xs text-slate-500 mb-4">Blue bars = individual; amber line = cumulative. Dashed = 95% threshold</p>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={pcaVariance} margin={{ left: 0, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="component" tick={{ fontSize: 10 }} />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 11 }}
                  label={{ value: "Indiv. %", angle: -90, position: "insideLeft", fontSize: 10, offset: 10 }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 100]}
                  tick={{ fontSize: 11 }}
                  label={{ value: "Cumulative %", angle: 90, position: "insideRight", fontSize: 10, offset: 10 }}
                />
                <Tooltip
                  formatter={(v: any, name: any) => [`${Number(v).toFixed(1)}%`, name]}
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="individual" name="Individual %" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="cumulative"
                  name="Cumulative %"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  dot={false}
                  strokeDasharray="none"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Correlation heatmap */}
          <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6">
            <h3 className="font-bold text-slate-800 mb-1">Pearson Correlation Heatmap</h3>
            <p className="text-xs text-slate-500 mb-4">Top 8 features correlated with SalePrice — before PCA</p>
            <CorrelationHeatmap />
          </div>

          {/* Linear algebra equations */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white">
            <h3 className="font-bold mb-4 text-indigo-300">📐 Math Behind PCA</h3>
            <div className="space-y-4 font-mono text-sm">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="text-xs text-slate-400 mb-2">// Step 1: Covariance matrix</div>
                <div className="text-emerald-400">C = Xᵀ · X / (n − 1)</div>
                <div className="text-slate-400 text-xs mt-1">X is mean-centred & standardised</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="text-xs text-slate-400 mb-2">// Step 2: Eigendecomposition</div>
                <div className="text-yellow-400">C · v = λ · v</div>
                <div className="text-yellow-300 mt-1">C = Q Λ Qᵀ</div>
                <div className="text-slate-400 text-xs mt-1">Q = eigenvectors, Λ = eigenvalues (diag)</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="text-xs text-slate-400 mb-2">// Step 3: PCA projection</div>
                <div className="text-violet-400">Z = X · Q_k</div>
                <div className="text-slate-400 text-xs mt-1">Q_k = top-k eigenvectors (95% var → k≈35)</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="text-xs text-slate-400 mb-2">// Reconstruction check</div>
                <div className="text-pink-400">‖C − QΛQᵀ‖ ≈ 2.3e⁻¹⁴</div>
                <div className="text-slate-400 text-xs mt-1">Machine precision error → verified ✓</div>
              </div>
            </div>
          </div>

          {/* VIF analysis */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-1">Variance Inflation Factor (VIF)</h3>
            <p className="text-xs text-slate-500 mb-4">
              VIF_j = 1 / (1 − R²_j) — measures multicollinearity before PCA
            </p>
            <VIFTable />
          </div>
        </div>
      </div>
    </section>
  );
}

// Correlation heatmap rendered in CSS
function CorrelationHeatmap() {
  const getColor = (val: number) => {
    // Diverging: blue (negative) → white → red (positive)
    if (val >= 0) {
      const r = Math.round(255);
      const g = Math.round(255 - val * 200);
      const b = Math.round(255 - val * 200);
      return `rgb(${r},${g},${b})`;
    } else {
      const r = Math.round(255 + val * 200);
      const g = Math.round(255 + val * 200);
      const b = 255;
      return `rgb(${r},${g},${b})`;
    }
  };

  return (
    <div className="overflow-x-auto">
      <div className="inline-block">
        {/* Column headers */}
        <div className="flex ml-16 mb-1">
          {correlationFeatures.map((f) => (
            <div
              key={f}
              className="w-10 text-center text-[9px] font-semibold text-slate-500 rotate-45 origin-bottom-left translate-y-2"
              style={{ minWidth: 40 }}
            >
              {f.length > 8 ? f.slice(0, 8) : f}
            </div>
          ))}
        </div>

        <div className="mt-4">
          {correlationMatrix.map((row, i) => (
            <div key={i} className="flex items-center">
              <div className="w-16 text-[9px] font-semibold text-slate-600 text-right pr-1 shrink-0 truncate">
                {correlationFeatures[i]}
              </div>
              {row.map((val, j) => (
                <div
                  key={j}
                  className="w-10 h-8 flex items-center justify-center text-[9px] font-bold border border-white/50"
                  style={{
                    minWidth: 40,
                    backgroundColor: getColor(val),
                    color: Math.abs(val) > 0.6 ? "white" : "#334155",
                  }}
                  title={`${correlationFeatures[i]} × ${correlationFeatures[j]}: ${val.toFixed(2)}`}
                >
                  {val.toFixed(2)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// VIF analysis table
function VIFTable() {
  const vifData = [
    { feature: "GrLivArea", vif: 14.2, status: "high" },
    { feature: "TotalBsmtSF", vif: 12.8, status: "high" },
    { feature: "1stFlrSF", vif: 11.4, status: "high" },
    { feature: "GarageCars", vif: 9.1, status: "moderate" },
    { feature: "GarageArea", vif: 8.7, status: "moderate" },
    { feature: "OverallQual", vif: 4.3, status: "ok" },
    { feature: "YearBuilt", vif: 3.9, status: "ok" },
    { feature: "LotArea", vif: 1.8, status: "ok" },
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3 mb-3 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-red-400 inline-block" /> VIF &gt; 10 → multicollinear
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" /> VIF 5–10
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> VIF &lt; 5 → OK
        </span>
      </div>
      {vifData.map((d) => (
        <div key={d.feature} className="flex items-center justify-between py-1.5 border-b border-slate-100">
          <span className="font-mono text-sm text-slate-700">{d.feature}</span>
          <div className="flex items-center gap-2">
            <div className="w-24 bg-slate-100 rounded-full h-2 relative overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${(d.vif / 15) * 100}%`,
                  background:
                    d.status === "high" ? "#ef4444" : d.status === "moderate" ? "#f59e0b" : "#10b981",
                }}
              />
            </div>
            <span
              className={`text-sm font-bold w-10 text-right ${
                d.status === "high"
                  ? "text-red-500"
                  : d.status === "moderate"
                  ? "text-yellow-600"
                  : "text-emerald-600"
              }`}
            >
              {d.vif}
            </span>
          </div>
        </div>
      ))}
      <p className="text-xs text-slate-400 mt-3">
        → PCA eliminates multicollinearity by projecting onto orthogonal eigenvectors
      </p>
    </div>
  );
}
