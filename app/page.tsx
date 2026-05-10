export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Section 174 · Developer Finance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Overpaying Taxes on{" "}
          <span className="text-[#58a6ff]">Software R&amp;D</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Section 174 now forces developers to amortize R&amp;D costs over 5–15 years instead of expensing them immediately. Calculate exactly how much more you owe — and track when Congress might fix it.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Access — $19/mo
        </a>
        <p className="text-xs text-[#484f58] mt-3">Cancel anytime. Instant access.</p>
      </section>

      {/* Feature highlights */}
      <section className="grid sm:grid-cols-3 gap-4 mb-20">
        {[
          { title: "Impact Calculator", desc: "Enter your R&D spend and see your exact tax hit under current Section 174 rules vs. prior law." },
          { title: "Legislative Tracker", desc: "Live status of bills that would restore immediate expensing — know before your accountant does." },
          { title: "Scenario Planner", desc: "Model different income levels, entity types, and filing years to optimize your strategy." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              "Section 174 impact calculator",
              "Legislative bill tracker",
              "Multi-year scenario planner",
              "Save & export calculations",
              "Email alerts on bill updates"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What is Section 174 and why does it matter?",
              a: "Before 2022, developers could deduct R&D costs in the year they occurred. The Tax Cuts and Jobs Act changed this — now those costs must be amortized over 5 years (domestic) or 15 years (foreign), dramatically increasing taxable income for software developers."
            },
            {
              q: "Who is this tool for?",
              a: "Freelance developers, dev consultants, and small software companies who write off R&D expenses and want to understand their real tax exposure and plan accordingly."
            },
            {
              q: "Will Section 174 be repealed or fixed?",
              a: "Several bipartisan bills have been introduced to restore immediate expensing. Our legislative tracker monitors their progress in real time so you know when — and if — relief is coming."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Section 174 Tracker. Not legal or tax advice.
      </footer>
    </main>
  );
}
