import { ExternalLink, Brain, TrendingDown } from "lucide-react";

export default function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.4) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["Python", "XGBoost", "SHAP", "PCA", "Scikit-learn", "NumPy", "Pandas"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/20 backdrop-blur-sm text-indigo-200"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-indigo-500/30 border border-indigo-400/30">
                <Brain className="w-7 h-7 text-indigo-300" />
              </div>
              <span className="text-indigo-300 font-semibold text-sm uppercase tracking-widest">
                ML Project · Regression + XAI
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4 tracking-tight">
              House Price Prediction
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                with Explainability (XAI)
              </span>
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
              End-to-end regression pipeline over <strong className="text-white">80+ features</strong> using
              PCA via eigendecomposition, XGBoost ensembles with GridSearchCV, and SHAP values
              for full model transparency.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 shrink-0">
            <Stat icon="📉" label="Best RMSE" value="18,500" sub="XGBoost tuned" />
            <Stat icon="📐" label="PCA Comps" value="35" sub="95% variance" />
            <Stat icon="🔍" label="SHAP" value="XAI" sub="Full interpretability" />
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-4 mt-10">
          <a
            href="https://github.com/your-username/house-price-xai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold hover:bg-indigo-50 transition-colors"
          >
            <ExternalLink className="w-5 h-5" />
            View on GitHub
          </a>
          <a
            href="https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-colors backdrop-blur-sm"
          >
            <ExternalLink className="w-4 h-4" />
            Kaggle Dataset
          </a>
          <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-semibold">
            <TrendingDown className="w-5 h-5" />
            RMSE ≈ 18,500
          </div>
        </div>
      </div>
    </header>
  );
}

function Stat({ icon, label, value, sub }: { icon: string; label: string; value: string; sub: string }) {
  return (
    <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-center backdrop-blur-sm min-w-[100px]">
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-2xl font-black text-white">{value}</div>
      <div className="text-xs font-semibold text-indigo-300 uppercase tracking-wide">{label}</div>
      <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
    </div>
  );
}
