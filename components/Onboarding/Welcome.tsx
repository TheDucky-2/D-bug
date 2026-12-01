
"use client"

import { ArrowRight } from "lucide-react"

const Welcome = ({ setStep, step }) => {
  return (
    <main
      className="min-h-screen w-full flex items-center justify-center px-6"
      style={{ background: "var(--background)" }}
    >
      <div className="flex flex-col items-center text-center gap-10 sm:gap-12 max-w-2xl mx-auto">

        {/* Heading */}
        <div>
          <h1
            className="text-6xl sm:text-7xl dark:text-zinc-400 text-zinc-800 lg:text-8xl font-bold leading-[1.04] tracking-tight"
          >
            Welcome
            <br />
            to d_<span style={{ color: "#EF4444" }}>bug</span>.
          </h1>

          <p
            className="mt-6 text-sm sm:text-base leading-relaxed"
            style={{ color: "var(--text-secondary-dark)" }}
          >
            AI-powered bug triage built for engineering teams.
          </p>
        </div>

        {/* Features */}
        <div className="flex flex-wrap justify-center items-center gap-5 sm:gap-6">
          <span className="text-xs" style={{ color: "var(--info)" }}>
            □ &nbsp; Smart Detection
          </span>

          <div
            className="w-px h-3"
            style={{ background: "var(--separator)" }}
          />

          <span className="text-xs" style={{ color: "var(--info)" }}>
            ○ &nbsp; Team Insights
          </span>

          <div
            className="w-px h-3"
            style={{ background: "var(--separator)" }}
          />

          <span className="text-xs" style={{ color: "var(--info)" }}>
            ⬡ &nbsp; Better Workflows
          </span>
        </div>

        {/* Continue */}
        <button
          onClick={() => setStep(prev => prev + 1)}
          className="flex items-center gap-2 px-7 cursor-pointer py-3 bg-teal-400 hover:bg-teal-700 text-md font-semibold rounded-sm border"
          style={{
            color: "var(--text-primary)",
            borderColor: "var(--border-subtle)",
            
          }}
        >
          Continue
          <ArrowRight size={18} strokeWidth={1.5} />
        </button>

      </div>
    </main>
  )
}

export default Welcome
