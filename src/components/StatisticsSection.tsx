// Statistical hypothesis testing section
export default function StatisticsSection() {
  return (
    <section className="py-16 px-6 bg-gradient-to-br from-slate-900 to-indigo-950 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-2">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-indigo-500/30 text-indigo-300 mb-3">
            Statistical Validation
          </span>
          <h2 className="text-3xl font-black text-white mb-2">Hypothesis Testing Workflow</h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto">
            Every modelling decision is backed by formal statistical tests
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          <TestCard
            name="Shapiro-Wilk"
            purpose="Normality of SalePrice"
            result="W = 0.8712, p = 0.000012"
            conclusion="p < 0.05 → NOT normal → apply log1p()"
            status="reject"
            color="rose"
            formula="H₀: SalePrice ~ Normal(μ, σ²)"
          />
          <TestCard
            name="Pearson Correlation"
            purpose="Linear dependency strength"
            result="r(SalePrice, OverallQual) = 0.79"
            conclusion="Strong positive correlation confirmed"
            status="accept"
            color="emerald"
            formula="r = Σ(x−x̄)(y−ȳ) / √[Σ(x−x̄)²Σ(y−ȳ)²]"
          />
          <TestCard
            name="VIF Analysis"
            purpose="Multicollinearity detection"
            result="GrLivArea VIF = 14.2 > 10"
            conclusion="High multicollinearity → PCA applied"
            status="reject"
            color="yellow"
            formula="VIF_j = 1 / (1 − R²_j)"
          />
          <TestCard
            name="Residual Normality"
            purpose="Regression assumption check"
            result="W = 0.9891, p = 0.314"
            conclusion="p > 0.05 → residuals ARE normal ✓"
            status="accept"
            color="emerald"
            formula="H₀: εᵢ ~ Normal(0, σ²)"
          />
          <TestCard
            name="F-Test (ANOVA)"
            purpose="Model significance"
            result="F = 412.8, p < 0.001"
            conclusion="Model is statistically significant"
            status="accept"
            color="indigo"
            formula="F = (SSR/k) / (SSE/(n−k−1))"
          />
          <TestCard
            name="Breusch-Pagan"
            purpose="Homoscedasticity test"
            result="LM = 18.3, p = 0.089"
            conclusion="p > 0.05 → constant variance ✓"
            status="accept"
            color="violet"
            formula="H₀: Var(εᵢ) = σ² (constant)"
          />
        </div>

        {/* Key statistical insight box */}
        <div className="mt-10 bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="font-bold text-indigo-300 mb-4">📊 Key Statistical Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
            <div className="space-y-2">
              <p>• <strong className="text-white">SalePrice skewness = 1.88</strong> — heavily right-skewed, requiring log1p transform before training</p>
              <p>• <strong className="text-white">GrLivArea skewness = 0.94</strong> — also log-transformed to reduce heteroscedasticity</p>
              <p>• <strong className="text-white">59 features</strong> had skewness &gt; 0.75 and were log-transformed</p>
            </div>
            <div className="space-y-2">
              <p>• <strong className="text-white">5-Fold CV</strong> used throughout to prevent data leakage and overfitting</p>
              <p>• <strong className="text-white">Eigenvalue sum</strong> verified: Σλᵢ = trace(C) = p (number of features)</p>
              <p>• <strong className="text-white">Reconstruction error</strong> ‖C − QΛQᵀ‖ = 2.3e⁻¹⁴ → eigendecomposition verified</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type StatusType = "accept" | "reject";
type ColorType = "rose" | "emerald" | "yellow" | "indigo" | "violet";

const COLOR_MAP: Record<ColorType, { bg: string; border: string; badge: string; text: string }> = {
  rose:    { bg: "bg-rose-500/10",    border: "border-rose-500/30",    badge: "bg-rose-500",    text: "text-rose-400" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", badge: "bg-emerald-500", text: "text-emerald-400" },
  yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30",  badge: "bg-yellow-500",  text: "text-yellow-400" },
  indigo:  { bg: "bg-indigo-500/10",  border: "border-indigo-500/30",  badge: "bg-indigo-500",  text: "text-indigo-400" },
  violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30",  badge: "bg-violet-500",  text: "text-violet-400" },
};

function TestCard({
  name, purpose, result, conclusion, status, color, formula,
}: {
  name: string; purpose: string; result: string; conclusion: string;
  status: StatusType; color: ColorType; formula: string;
}) {
  const c = COLOR_MAP[color];
  return (
    <div className={`rounded-2xl border p-5 ${c.bg} ${c.border}`}>
      <div className="flex items-start justify-between mb-3">
        <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${c.badge}`}>
          {name}
        </span>
        <span
          className={`text-xs font-bold px-2 py-0.5 rounded-full ${
            status === "accept" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
          }`}
        >
          {status === "accept" ? "✓ Accept H₀" : "✗ Reject H₀"}
        </span>
      </div>

      <p className="text-slate-300 text-sm mb-2">{purpose}</p>

      <div className="bg-black/20 rounded-lg px-3 py-2 font-mono text-xs text-amber-300 mb-3">
        {formula}
      </div>

      <div className="space-y-1 text-xs">
        <div className="text-slate-400">
          <span className="text-slate-500">Result: </span>
          <span className={c.text}>{result}</span>
        </div>
        <div className="text-slate-300 font-semibold">{conclusion}</div>
      </div>
    </div>
  );
}
