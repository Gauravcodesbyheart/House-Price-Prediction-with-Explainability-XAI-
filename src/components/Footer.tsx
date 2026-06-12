export default function Footer() {
  const skills = [
    { category: "Languages", items: ["Python 3.11", "NumPy", "Pandas", "SQL"] },
    { category: "ML Libraries", items: ["XGBoost", "Scikit-learn", "SHAP", "Scipy"] },
    { category: "Techniques", items: ["PCA", "Eigendecomposition", "GridSearchCV", "Ensemble Methods"] },
    { category: "Explainability", items: ["SHAP TreeExplainer", "Waterfall Plots", "Force Plots", "Beeswarm"] },
    { category: "Statistics", items: ["Shapiro-Wilk", "Pearson Correlation", "VIF", "Breusch-Pagan"] },
    { category: "Tooling", items: ["Jupyter Notebook", "Matplotlib", "Seaborn", "Git"] },
  ];

  return (
    <footer className="bg-slate-900 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Skills grid */}
        <div className="mb-12">
          <h3 className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">
            Full Tech Stack
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {skills.map((group) => (
              <div key={group.category}>
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">{group.category}</p>
                <ul className="space-y-1">
                  {group.items.map((item) => (
                    <li key={item} className="text-xs text-slate-400 font-mono">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-black text-lg">House Price Prediction · XAI</p>
            <p className="text-slate-500 text-sm">RMSE ≈ 18,500 · XGBoost + SHAP + PCA</p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/your-username/house-price-xai"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold transition-colors"
            >
              GitHub →
            </a>
            <a
              href="https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold transition-colors"
            >
              Kaggle Dataset →
            </a>
          </div>
        </div>

        <p className="text-center text-slate-600 text-xs mt-8">
          README.md is included in the repository root — git push ready 🚀
        </p>
      </div>
    </footer>
  );
}
