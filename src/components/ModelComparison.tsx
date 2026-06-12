import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ScatterChart,
  Scatter,
  Line,
  LineChart,
  ReferenceLine,
} from "recharts";
import { modelResults, hyperparamGrid, predVsActual } from "../data/projectData";
import { SectionTitle } from "./PipelineSteps";

const MODEL_COLORS: Record<string, string> = {
  Ridge: "#94a3b8",
  "Random Forest": "#6366f1",
  XGBoost: "#10b981",
};

export default function ModelComparison() {
  const barData = modelResults.map((m) => ({
    name: m.model,
    "Actual RMSE": m.actualRMSE,
    "R² Score": +(m.r2 * 100).toFixed(1),
  }));

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label="Model Benchmarks"
          title="Model Comparison & Results"
          sub="Ridge baseline → Random Forest → XGBoost with full GridSearchCV tuning"
        />

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 mb-12">
          {modelResults.map((m) => (
            <div
              key={m.model}
              className={`rounded-2xl p-6 border-2 transition-all ${
                m.model === "XGBoost"
                  ? "border-emerald-400 bg-emerald-50 shadow-lg shadow-emerald-100"
                  : "border-slate-200 bg-white"
              }`}
            >
              {m.model === "XGBoost" && (
                <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white uppercase tracking-widest">
                  ✓ Best Model
                </span>
              )}
              <h3 className="font-black text-slate-900 text-xl mb-4">{m.model}</h3>
              <div className="space-y-3">
                <Metric label="CV RMSE (log)" value={m.cvRMSE.toFixed(3)} good={m.model === "XGBoost"} />
                <Metric label="Actual RMSE" value={`$${m.actualRMSE.toLocaleString()}`} good={m.model === "XGBoost"} />
                <Metric label="R² Score" value={(m.r2 * 100).toFixed(1) + "%"} good={m.model === "XGBoost"} />
              </div>
            </div>
          ))}
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* RMSE bar chart */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-1">Actual RMSE by Model</h3>
            <p className="text-xs text-slate-500 mb-4">Lower is better — XGBoost achieves ~18,500</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData} margin={{ left: 0, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value: any) => [`$${Number(value).toLocaleString()}`, "RMSE"]}
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
                />
                <Bar dataKey="Actual RMSE" radius={[8, 8, 0, 0]}>
                  {barData.map((entry) => (
                    <Cell key={entry.name} fill={MODEL_COLORS[entry.name]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Hyperparameter tuning chart */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-1">GridSearchCV Tuning Progress</h3>
            <p className="text-xs text-slate-500 mb-4">RMSE decreasing as n_estimators grows — best at 500</p>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={hyperparamGrid} margin={{ left: 0, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="n_estimators" tick={{ fontSize: 12 }} label={{ value: "n_estimators", position: "insideBottom", offset: -2, fontSize: 11 }} />
                <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12 }} domain={[17000, 23000]} />
                <Tooltip
                  formatter={(v: any) => [`$${Number(v).toLocaleString()}`, "RMSE"]}
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
                />
                <ReferenceLine y={18500} stroke="#10b981" strokeDasharray="5 5" label={{ value: "Best: 18,500", fill: "#10b981", fontSize: 11, position: "right" }} />
                <Line type="monotone" dataKey="rmse" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 5, fill: "#6366f1" }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Predicted vs Actual scatter */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 lg:col-span-2">
            <h3 className="font-bold text-slate-800 mb-1">Predicted vs Actual Sale Price</h3>
            <p className="text-xs text-slate-500 mb-4">Tighter cluster around diagonal = better predictions</p>
            <ResponsiveContainer width="100%" height={280}>
              <ScatterChart margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="actual"
                  name="Actual"
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  tick={{ fontSize: 11 }}
                  label={{ value: "Actual Price", position: "insideBottom", offset: -5, fontSize: 11 }}
                />
                <YAxis
                  dataKey="predicted"
                  name="Predicted"
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  tick={{ fontSize: 11 }}
                  label={{ value: "Predicted", angle: -90, position: "insideLeft", fontSize: 11 }}
                />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  formatter={(v: any) => [`$${Number(v).toLocaleString()}`]}
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
                />
                <Scatter data={predVsActual} fill="#6366f1" fillOpacity={0.6} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-slate-500">{label}</span>
      <span className={`font-bold text-sm ${good ? "text-emerald-600" : "text-slate-700"}`}>{value}</span>
    </div>
  );
}
