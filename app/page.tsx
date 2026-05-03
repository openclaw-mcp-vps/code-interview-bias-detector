export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          HR &amp; Recruiting Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Detect Bias in Technical<br />
          <span className="text-[#58a6ff]">Interview Feedback</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste interview notes and get instant NLP-powered analysis for gender, racial, and cultural bias — plus bias-free rephrasing suggestions.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>

        {/* Demo preview */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#8b949e] uppercase tracking-widest mb-3">Sample Analysis</p>
          <div className="bg-[#0d1117] rounded-lg p-4 mb-4 text-sm text-[#c9d1d9] border border-[#21262d]">
            &ldquo;He was very aggressive in his approach and lacked the cultural fit we need.&rdquo;
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[#3d1f1f] text-[#f85149] text-xs px-3 py-1 rounded-full border border-[#f85149]/30">Gender bias detected</span>
            <span className="bg-[#3d1f1f] text-[#f85149] text-xs px-3 py-1 rounded-full border border-[#f85149]/30">Cultural bias detected</span>
            <span className="bg-[#1f2d1f] text-[#3fb950] text-xs px-3 py-1 rounded-full border border-[#3fb950]/30">Bias score: 72/100</span>
          </div>
          <p className="text-xs text-[#8b949e] mb-1">Suggested rewrite:</p>
          <div className="bg-[#0d1117] rounded-lg p-4 text-sm text-[#3fb950] border border-[#21262d]">
            &ldquo;The candidate demonstrated a direct communication style. Their approach to collaboration differed from our team&apos;s current norms.&rdquo;
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              'Unlimited feedback analyses',
              'Gender, racial & cultural bias detection',
              'Bias-free rewrite suggestions',
              'Bias score & pattern breakdown',
              'CSV export for audit trails',
              'Priority email support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">&#10003;</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the bias detection work?',
              a: 'Our NLP engine scans feedback text against curated databases of biased language patterns — including gendered adjectives, racially coded phrases, and cultural exclusion signals — then scores and flags each instance.',
            },
            {
              q: 'Is my interview data kept private?',
              a: 'Yes. Feedback text is processed in memory and never stored. We do not log, retain, or share any candidate or interview data.',
            },
            {
              q: 'Can I cancel my subscription anytime?',
              a: 'Absolutely. Cancel with one click from your billing portal. You keep access until the end of your billing period with no questions asked.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Interview Bias Detector. All rights reserved.
      </footer>
    </main>
  )
}
