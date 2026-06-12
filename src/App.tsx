import Header from "./components/Header";
import PipelineSteps from "./components/PipelineSteps";
import ModelComparison from "./components/ModelComparison";
import SHAPVisualizer from "./components/SHAPVisualizer";
import PCASection from "./components/PCASection";
import CodeViewer from "./components/CodeViewer";
import StatisticsSection from "./components/StatisticsSection";
import ProjectStructure from "./components/ProjectStructure";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* Navigation anchor bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-1 overflow-x-auto scrollbar-thin">
          <div className="flex items-center gap-2 mr-6 shrink-0">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <span className="text-white text-xs font-black">H</span>
            </div>
            <span className="font-black text-slate-900 text-sm whitespace-nowrap">House Price · XAI</span>
          </div>

          {[
            { label: "Pipeline", href: "#pipeline" },
            { label: "Models", href: "#models" },
            { label: "SHAP", href: "#shap" },
            { label: "PCA", href: "#pca" },
            { label: "Code", href: "#code" },
            { label: "Stats", href: "#stats" },
            { label: "Structure", href: "#structure" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}

          <a
            href="https://github.com/your-username/house-price-xai"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto shrink-0 px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors"
          >
            GitHub →
          </a>
        </div>
      </nav>

      {/* Page sections */}
      <Header />

      <section id="pipeline">
        <PipelineSteps />
      </section>

      <section id="models">
        <ModelComparison />
      </section>

      <section id="shap">
        <SHAPVisualizer />
      </section>

      <section id="pca">
        <PCASection />
      </section>

      <section id="code">
        <CodeViewer />
      </section>

      <section id="stats">
        <StatisticsSection />
      </section>

      <section id="structure">
        <ProjectStructure />
      </section>

      <Footer />
    </div>
  );
}
