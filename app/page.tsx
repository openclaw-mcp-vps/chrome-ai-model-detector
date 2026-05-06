export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Privacy Tool
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Detect Hidden AI Models<br />
          <span className="text-[#58a6ff]">Installed by Your Browser</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Browsers like Chrome silently download AI models to your device without asking. Our scanner finds them, alerts you, and puts you back in control.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Scanning — $19/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">Cancel anytime. Works on Windows, macOS, Linux.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: "🔍", label: "Deep Scan", desc: "Finds models in browser profiles and caches" },
          { icon: "🔔", label: "Real-time Alerts", desc: "Dashboard notifies you when new models appear" },
          { icon: "🛡️", label: "IT Ready", desc: "Export reports for compliance and audits" }
        ].map((f) => (
          <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-center">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white text-sm mb-1">{f.label}</div>
            <div className="text-xs text-[#8b949e]">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-sm text-[#58a6ff] font-semibold mb-2 uppercase tracking-wide">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              "Unlimited scans across all browsers",
              "Real-time dashboard & alerts",
              "Downloadable scanner for Windows/macOS/Linux",
              "Exportable compliance reports",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which browsers does it detect AI models from?",
              a: "Currently supports Google Chrome, Microsoft Edge, and Brave — the main browsers deploying on-device AI models like Gemini Nano."
            },
            {
              q: "How does the scanner work?",
              a: "After subscribing, you download a lightweight CLI tool. It scans your browser profile directories for known AI model files and reports findings to your secure dashboard."
            },
            {
              q: "Is my data sent to your servers?",
              a: "Only file metadata (names, sizes, paths) is reported — never the model files themselves. All sensitive data stays on your machine."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-sm text-[#8b949e] border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} AI Model Detector. All rights reserved.
      </footer>
    </main>
  );
}
