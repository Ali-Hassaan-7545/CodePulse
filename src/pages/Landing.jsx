import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const features = [
    {
      title: "AI Bug Detection",
      desc: "Automatically detect bugs, logic errors, and code smells before they hit production.",
      icon: "🐛",
    },
    {
      title: "Security Scanning",
      desc: "Find vulnerabilities, hardcoded secrets, and unsafe patterns in your codebase.",
      icon: "🔐",
    },
    {
      title: "Smart Suggestions",
      desc: "Get intelligent recommendations to improve readability and performance.",
      icon: "✨",
    },
  ];

  const steps = [
    { num: "01", title: "Connect", desc: "Link your GitHub repository in seconds." },
    { num: "02", title: "Review", desc: "AI analyzes every file and pull request." },
    { num: "03", title: "Improve", desc: "Get actionable feedback and ship better code." },
  ];

  const stats = [
    { value: "10K+", label: "Developers" },
    { value: "50K+", label: "Reviews Completed" },
    { value: "99.9%", label: "Uptime" },
    { value: "8.2/10", label: "Avg Code Score" },
  ];

  return (
    <div className="min-h-screen bg-bg text-text fade-in">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-semibold">CodePulse</h1>

          <div className="hidden md:flex items-center gap-8 text-sm text-muted">
            <button onClick={() => scrollTo("features")} className="hover:text-text transition">
              Features
            </button>
            <button onClick={() => scrollTo("how")} className="hover:text-text transition">
              How It Works
            </button>
            <button onClick={() => scrollTo("stats")} className="hover:text-text transition">
              Stats
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="text-sm bg-accent text-black font-medium px-4 py-2 rounded-lg hover:opacity-90 transition"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none glow-pulse"
          style={{
            background:
              "radial-gradient(circle, rgba(88,166,255,0.15) 0%, transparent 60%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-3 py-1 rounded-full border border-border bg-panel text-xs text-muted mb-6">
              AI-Powered Code Reviews
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Let AI Review <br />
              Your <span className="text-accent">Code Instantly</span>
            </h1>
            <p className="text-muted mt-6 text-lg max-w-md">
              CodePulse analyzes your code, finds bugs, spots security issues,
              and suggests improvements — all in real time.
            </p>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => navigate("/login")}
                className="bg-accent text-black font-medium px-6 py-3 rounded-lg hover:opacity-90 transition"
              >
                Start for Free
              </button>
              <button
                onClick={() => scrollTo("features")}
                className="border border-border px-6 py-3 rounded-lg hover:bg-panel transition"
              >
                Learn More
              </button>
            </div>

            <p className="text-xs text-muted mt-4">
              Free forever. No credit card required.
            </p>
          </div>

          <div className="bg-panel border border-border rounded-2xl overflow-hidden shadow-2xl">
            <div className="h-9 border-b border-border bg-bg px-4 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-danger/60" />
              <div className="w-3 h-3 rounded-full bg-warning/60" />
              <div className="w-3 h-3 rounded-full bg-success/60" />
              <span className="ml-3 text-xs text-muted">auth.js</span>
            </div>
            <pre className="p-5 text-sm text-text overflow-x-auto">
              <code>
                <span className="text-muted">// AI Review Score: </span>
                <span className="text-danger">5.6/10</span>
                {"\n\n"}
                <span className="text-accent">const</span> jwt = require(
                <span className="text-success">"jsonwebtoken"</span>);{"\n\n"}
                <span className="text-accent">function</span> login(req, res) {"{"}
                {"\n"}  <span className="text-danger">// ⚠ Hardcoded secret</span>
                {"\n"}  <span className="text-accent">const</span> token = jwt.sign(
                {"\n"}    {"{"} id: req.body.id {"}"},
                {"\n"}    <span className="text-success">"secret"</span>
                {"\n"}  );
                {"\n"}  res.send(token);
                {"\n"}
                {"}"}
              </code>
            </pre>
            <div className="border-t border-border p-3 flex items-center gap-2 bg-bg/50">
              <span className="text-xs text-danger">🔐 1 Security Issue</span>
              <span className="text-xs text-warning">✨ 2 Suggestions</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="border-y border-border py-8 bg-panel/30">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs uppercase tracking-wider text-muted mb-5">
            Trusted by developers worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10 text-muted text-lg font-semibold opacity-60">
            <span>Google</span>
            <span>Meta</span>
            <span>Vercel</span>
            <span>Netflix</span>
            <span>Spotify</span>
            <span>Shopify</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Everything you need</h2>
          <p className="text-muted mt-3">
            Powerful tools to ship better code, faster.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-panel border border-border rounded-2xl p-6 card-hover"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-panel/30 border-y border-border py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">How it works</h2>
            <p className="text-muted mt-3">Three simple steps to cleaner code.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div
                key={i}
                className="bg-bg border border-border rounded-2xl p-6 card-hover"
              >
                <div className="text-accent text-sm font-mono mb-3">{s.num}</div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-panel border border-border rounded-2xl p-6 text-center card-hover"
            >
              <div className="text-3xl font-bold text-accent">{s.value}</div>
              <p className="text-sm text-muted mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="bg-panel border border-border rounded-3xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to ship better code?
          </h2>
          <p className="text-muted mb-8">
            Join thousands of developers using CodePulse every day.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-accent text-black font-medium px-8 py-3 rounded-lg hover:opacity-90 transition"
          >
            Get Started Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted">
          <p>© 2025 CodePulse. Built for developers.</p>
          <div className="flex gap-6">
            <button className="hover:text-text transition">Privacy</button>
            <button className="hover:text-text transition">Terms</button>
            <button className="hover:text-text transition">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;