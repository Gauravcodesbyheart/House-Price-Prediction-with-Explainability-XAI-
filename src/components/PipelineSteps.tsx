import { pipelineSteps } from "../data/projectData";

export default function PipelineSteps() {
  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label="Pipeline Architecture"
          title="End-to-End ML Workflow"
          sub="Six carefully designed stages — from raw CSV to SHAP explanations"
        />

        <div className="relative mt-12">
          {/* Vertical connector line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-200 via-violet-200 to-pink-200" />

          <div className="space-y-8">
            {pipelineSteps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={step.id} className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
                  {/* Card */}
                  <div className={isEven ? "lg:order-1" : "lg:order-2"}>
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        {/* Step number bubble */}
                        <div
                          className={`shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl shadow-sm`}
                        >
                          {step.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                              Step {step.id}
                            </span>
                          </div>
                          <h3 className="font-bold text-slate-900 text-lg mb-2">{step.title}</h3>
                          <p className="text-slate-500 text-sm leading-relaxed mb-3">{step.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {step.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center dot (desktop) */}
                  <div className={`hidden lg:flex ${isEven ? "lg:order-2" : "lg:order-1"} justify-center`}>
                    <div className="w-10 h-10 rounded-full bg-white border-4 border-indigo-300 shadow-md flex items-center justify-center">
                      <span className="text-indigo-600 font-black text-sm">{step.id}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({
  label,
  title,
  sub,
}: {
  label: string;
  title: string;
  sub: string;
}) {
  return (
    <div className="text-center mb-2">
      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-indigo-100 text-indigo-700 mb-3">
        {label}
      </span>
      <h2 className="text-3xl font-black text-slate-900 mb-2">{title}</h2>
      <p className="text-slate-500 text-base max-w-xl mx-auto">{sub}</p>
    </div>
  );
}
