import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api";

function Login() {
  const [lampOn, setLampOn] = useState(false);
  const [pulling, setPulling] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handlePull = () => {
    setPulling(true);
    setTimeout(() => {
      setLampOn(!lampOn);
      setPulling(false);
    }, 400);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username || !password) return;

    setLoading(true);
    setError("");

    try {
      const result = await loginUser(username, password);

      if (result.success) {
        localStorage.setItem("codepulse_user", result.username);
        localStorage.setItem("codepulse_user_id", result.user_id);
        navigate("/dashboard");
      } else {
        setError(result.error || "Login failed");
      }
    } catch (err) {
      setError("Cannot connect to server. Is n8n running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center transition-colors duration-[1500ms] ease-in-out overflow-hidden"
      style={{
        backgroundColor: lampOn ? "#1a1408" : "#000000",
      }}
    >
      <div className="flex w-full max-w-6xl items-center justify-between px-16">
        {/* LEFT: Lamp */}
        <div className="relative flex flex-col items-center">
          <div
            className="absolute top-20 left-1/2 -translate-x-1/2 rounded-full pointer-events-none transition-all duration-[1500ms] ease-in-out"
            style={{
              width: "600px",
              height: "600px",
              background: lampOn
                ? "radial-gradient(circle, rgba(250,204,21,0.25) 0%, rgba(250,204,21,0.05) 40%, transparent 70%)"
                : "transparent",
              opacity: lampOn ? 1 : 0,
            }}
          />

          <div className="relative z-10">
            <div
              className="w-44 h-24 transition-all duration-[1200ms] ease-in-out"
              style={{
                clipPath: "polygon(22% 0, 78% 0, 100% 100%, 0 100%)",
                borderRadius: "6px 6px 4px 4px",
                backgroundColor: lampOn ? "#ca8a04" : "#1f2937",
                boxShadow: lampOn
                  ? "0 0 80px 30px rgba(250,204,21,0.4), 0 20px 60px 20px rgba(250,204,21,0.3)"
                  : "none",
              }}
            />

            <div
              className="absolute flex flex-col items-center"
              style={{ top: "96px", right: "20px" }}
            >
              <div
                className="w-0.5 bg-gray-500 transition-all duration-300"
                style={{
                  height: pulling ? "70px" : "50px",
                }}
              />
              <div
                onClick={handlePull}
                className="w-3 h-3 bg-yellow-600 rounded-full cursor-pointer hover:scale-125 transition-transform shadow-lg"
                title="Pull the string"
              />
            </div>
          </div>

          <div className="w-2 h-40 bg-gray-700 relative z-10" />
          <div className="w-32 h-3 bg-gray-800 rounded-full relative z-10" />

          <p
            className="mt-8 text-gray-500 text-sm transition-opacity duration-700"
            style={{ opacity: lampOn ? 0 : 1 }}
          >
            Pull the string to turn on
          </p>
        </div>

        {/* RIGHT: Login form */}
        <div
          className="transition-all duration-[1200ms] ease-in-out"
          style={{
            opacity: lampOn ? 1 : 0,
            transform: lampOn ? "translateX(0)" : "translateX(40px)",
            pointerEvents: lampOn ? "auto" : "none",
          }}
        >
          <div className="bg-yellow-950/30 backdrop-blur-sm border border-yellow-800/40 rounded-2xl p-8 w-96 shadow-2xl">
            <h2 className="text-2xl font-semibold text-yellow-100 mb-1 text-center">
              Welcome to CodePulse
            </h2>
            <p className="text-yellow-200/60 text-sm text-center mb-6">
              Sign in to continue
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs text-yellow-200/70">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full mt-1 bg-black/40 border border-yellow-800/40 rounded-lg px-3 py-2 text-yellow-100 outline-none focus:border-yellow-500 transition"
                  placeholder="testuser"
                />
              </div>

              <div>
                <label className="text-xs text-yellow-200/70">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full mt-1 bg-black/40 border border-yellow-800/40 rounded-lg px-3 py-2 text-yellow-100 outline-none focus:border-yellow-500 transition"
                  placeholder="••••••••"
                />
              </div>

              {error && (
                <p className="text-red-400 text-xs text-center bg-red-950/30 border border-red-800/40 rounded-lg p-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-medium py-2.5 rounded-lg transition disabled:opacity-50"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="text-xs text-yellow-200/50 text-center mt-4">
              Try: testuser / hashed_password
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;