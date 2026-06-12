import { useState } from "react";

type FileNode = {
  name: string;
  type: "file" | "folder";
  icon?: string;
  children?: FileNode[];
  description?: string;
};

const fileTree: FileNode[] = [
  {
    name: "house-price-xai/",
    type: "folder",
    icon: "📁",
    children: [
      {
        name: "data/",
        type: "folder",
        icon: "📂",
        children: [
          { name: "train.csv", type: "file", icon: "📄", description: "1,460 rows · 81 columns (Kaggle Ames Housing)" },
          { name: "test.csv", type: "file", icon: "📄", description: "1,459 rows · 80 columns (no SalePrice)" },
        ],
      },
      {
        name: "notebooks/",
        type: "folder",
        icon: "📂",
        children: [
          { name: "house_price_xai.ipynb", type: "file", icon: "🟠", description: "Full interactive Jupyter notebook with plots" },
        ],
      },
      {
        name: "src/",
        type: "folder",
        icon: "📂",
        children: [
          { name: "preprocessing.py", type: "file", icon: "🐍", description: "Data cleaning · imputation · log-transform · encoding" },
          { name: "feature_engineering.py", type: "file", icon: "🐍", description: "PCA via eigendecomposition · correlation heatmap · scree plot" },
          { name: "models.py", type: "file", icon: "🐍", description: "Ridge · Random Forest · XGBoost · GridSearchCV · evaluation" },
          { name: "shap_explainer.py", type: "file", icon: "🐍", description: "SHAP TreeExplainer · summary · waterfall · dependence plots" },
          { name: "linear_algebra.py", type: "file", icon: "🐍", description: "Eigendecomposition demo · VIF analysis · eigenvector visualisation" },
        ],
      },
      {
        name: "outputs/",
        type: "folder",
        icon: "📂",
        children: [
          { name: "shap_summary.png", type: "file", icon: "🖼️", description: "Global SHAP beeswarm plot" },
          { name: "shap_bar.png", type: "file", icon: "🖼️", description: "Bar chart of mean |SHAP| per feature" },
          { name: "pca_variance.png", type: "file", icon: "🖼️", description: "Scree plot + cumulative explained variance" },
          { name: "correlation_heatmap.png", type: "file", icon: "🖼️", description: "Pearson correlation matrix" },
          { name: "predictions.csv", type: "file", icon: "📄", description: "Final test predictions · 1,459 rows" },
        ],
      },
      { name: "main.py", type: "file", icon: "▶️", description: "Entry point — runs the entire pipeline end-to-end" },
      { name: "requirements.txt", type: "file", icon: "📋", description: "All Python dependencies pinned to exact versions" },
      { name: "README.md", type: "file", icon: "📖", description: "Full documentation with setup guide and math explanations" },
    ],
  },
];

export default function ProjectStructure() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-slate-100 text-slate-600 mb-3">
            Repository Layout
          </span>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Project Structure</h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto">
            Clean, modular codebase — every concern in its own file
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* File tree */}
          <div className="bg-slate-900 rounded-2xl p-6 font-mono text-sm shadow-xl">
            <div className="flex items-center gap-2 mb-4 text-slate-400 text-xs">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
              <span className="ml-2">Project Explorer</span>
            </div>
            <TreeNode node={fileTree[0]} depth={0} />
          </div>

          {/* Requirements + badges */}
          <div className="space-y-6">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <h3 className="font-bold text-slate-800 mb-4">📦 requirements.txt</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  ["numpy", "1.26.4"],
                  ["pandas", "2.2.2"],
                  ["scikit-learn", "1.4.2"],
                  ["xgboost", "2.0.3"],
                  ["shap", "0.45.0"],
                  ["matplotlib", "3.9.0"],
                  ["seaborn", "0.13.2"],
                  ["scipy", "1.13.0"],
                  ["jupyter", "1.0.0"],
                  ["ipykernel", "6.29.4"],
                ].map(([pkg, ver]) => (
                  <div key={pkg} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-slate-100">
                    <span className="font-mono text-sm text-indigo-700 font-semibold">{pkg}</span>
                    <span className="font-mono text-xs text-slate-400">{ver}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <h3 className="font-bold text-slate-800 mb-4">🚀 Quick Start Commands</h3>
              <div className="space-y-3">
                {[
                  { cmd: "git clone https://github.com/your-username/house-price-xai", label: "Clone" },
                  { cmd: "pip install -r requirements.txt", label: "Install" },
                  { cmd: "python src/main.py", label: "Run pipeline" },
                  { cmd: "jupyter notebook notebooks/house_price_xai.ipynb", label: "Notebook" },
                ].map(({ cmd, label }) => (
                  <div key={label} className="bg-slate-900 rounded-lg px-4 py-3 flex items-center gap-3">
                    <span className="text-emerald-400 font-mono text-xs shrink-0">$</span>
                    <span className="font-mono text-xs text-slate-200 flex-1 overflow-x-auto whitespace-nowrap">{cmd}</span>
                    <span className="text-xs text-slate-500 shrink-0">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TreeNode({ node, depth }: { node: FileNode; depth: number }) {
  const [open, setOpen] = useState(true);

  const indent = depth * 16;

  return (
    <div>
      <div
        className={`flex items-center gap-1.5 py-0.5 cursor-pointer group`}
        style={{ paddingLeft: indent }}
        onClick={() => node.type === "folder" && setOpen((o) => !o)}
        title={node.description}
      >
        <span className="text-base">{node.type === "folder" && open ? "📂" : node.icon}</span>
        <span
          className={`text-sm transition-colors ${
            node.type === "folder"
              ? "text-yellow-300 font-semibold group-hover:text-yellow-200"
              : node.name.endsWith(".py")
              ? "text-sky-300"
              : node.name.endsWith(".md")
              ? "text-emerald-300"
              : node.name.endsWith(".csv")
              ? "text-pink-300"
              : node.name.endsWith(".png")
              ? "text-violet-300"
              : "text-slate-300"
          }`}
        >
          {node.name}
        </span>
        {node.description && (
          <span className="text-slate-600 text-xs ml-1 hidden group-hover:inline-block whitespace-nowrap overflow-hidden max-w-xs text-ellipsis">
            — {node.description}
          </span>
        )}
      </div>

      {node.type === "folder" && open && node.children && (
        <div className="border-l border-slate-700 ml-4" style={{ marginLeft: indent + 10 }}>
          {node.children.map((child) => (
            <TreeNode key={child.name} node={child} depth={0} />
          ))}
        </div>
      )}
    </div>
  );
}
