import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GraduationCap, Eye, EyeOff } from "lucide-react";
import { loginApi } from "@/lib/api";

const AnimatedMan = () => (
  <div className="relative flex flex-col items-center" style={{ width: 80, height: 160 }}>
    {/* Head */}
    <div
      className="animate-body-bob"
      style={{
        width: 38, height: 38,
        background: "#FFCC99",
        borderRadius: "50%",
        border: "2px solid #E8A87C",
        position: "relative",
        zIndex: 2,
      }}
    >
      {/* Eyes */}
      <div style={{ position: "absolute", top: 12, left: 7, width: 6, height: 6, background: "#333", borderRadius: "50%" }} />
      <div style={{ position: "absolute", top: 12, right: 7, width: 6, height: 6, background: "#333", borderRadius: "50%" }} />
      {/* Smile */}
      <div style={{ position: "absolute", bottom: 8, left: 9, width: 16, height: 7, borderBottom: "2px solid #333", borderRadius: "0 0 10px 10px" }} />
      {/* Hair */}
      <div style={{ position: "absolute", top: -4, left: 3, width: 32, height: 12, background: "#5D4037", borderRadius: "10px 10px 0 0" }} />
    </div>

    {/* Neck */}
    <div style={{ width: 14, height: 8, background: "#FFCC99", margin: "0 auto" }} />

    {/* Body (shirt) */}
    <div
      className="animate-body-bob"
      style={{
        width: 40, height: 55,
        background: "hsl(217, 91%, 32%)",
        borderRadius: "8px 8px 4px 4px",
        position: "relative",
        boxShadow: "inset 0 -4px 8px rgba(0,0,0,0.2)",
      }}
    >
      {/* Collar */}
      <div style={{ position: "absolute", top: 2, left: 10, width: 20, height: 8, background: "hsl(0,0%,100%)", borderRadius: "0 0 5px 5px" }} />

      {/* Right arm - pushing */}
      <div
        className="animate-push-arm"
        style={{
          width: 42, height: 11,
          background: "#FFCC99",
          borderRadius: 6,
          position: "absolute",
          top: 14, right: -40,
          border: "1px solid #E8A87C",
          transformOrigin: "left center",
        }}
      />
      {/* Left arm */}
      <div
        style={{
          width: 12, height: 38,
          background: "hsl(217, 91%, 32%)",
          borderRadius: 6,
          position: "absolute",
          top: 8, left: -10,
          transform: "rotate(-15deg)",
        }}
      />
    </div>

    {/* Pants */}
    <div style={{ display: "flex", gap: 4, marginTop: 2 }}>
      <div
        className="animate-walk-leg"
        style={{ width: 16, height: 48, background: "#263238", borderRadius: "4px 4px 6px 6px", transformOrigin: "top center" }}
      />
      <div
        className="animate-walk-leg"
        style={{ width: 16, height: 48, background: "#263238", borderRadius: "4px 4px 6px 6px", transformOrigin: "top center", animationDelay: "0.2s", animationDirection: "alternate-reverse" }}
      />
    </div>

    {/* Shoes */}
    <div style={{ display: "flex", gap: 6, marginTop: -4 }}>
      <div style={{ width: 20, height: 8, background: "#111", borderRadius: "4px 8px 4px 4px" }} />
      <div style={{ width: 20, height: 8, background: "#111", borderRadius: "8px 4px 4px 4px" }} />
    </div>
  </div>
);

const Login = () => {
  const navigate = useNavigate();
  const [sceneVisible, setSceneVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", role: "student" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSceneVisible(true);
    const timer = setTimeout(() => setFormVisible(true), 400);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginApi({
        email: form.email,
        password: form.password,
      });

      if (res.token) {
        localStorage.setItem("authToken", res.token);
      }
      if (res.user) {
        localStorage.setItem("user", JSON.stringify(res.user));
      }

      navigate("/dashboard");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.errors?.[0]?.message ||
        "Login failed. Please check your credentials.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col overflow-hidden relative"
      style={{ background: "var(--gradient-page)" }}
    >
      {/* University header */}
      <div className="w-full py-4 flex items-center justify-center gap-3 shadow-sm" style={{ background: "hsl(var(--primary))" }}>
        <GraduationCap className="text-primary-foreground" size={32} />
        <div className="text-center">
          <h1 className="font-display text-primary-foreground text-xl font-bold tracking-widest">ANURAG UNIVERSITY</h1>
          <p className="text-primary-foreground/70 text-xs tracking-wider">Venkatapur, Ghatkesar, Hyderabad</p>
        </div>
      </div>

      {/* Animated scene */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="relative flex items-center justify-center w-full max-w-2xl">

          {/* Scene wrapper - man + form */}
          <div
            className="flex items-center gap-0"
            style={{
              transition: "all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              opacity: sceneVisible ? 1 : 0,
              transform: sceneVisible ? "translateX(0)" : "translateX(-300px)",
            }}
          >
            {/* Animated man */}
            <div className="hidden sm:flex flex-col items-center justify-center mr-2 mt-8">
              <AnimatedMan />
              <p className="text-xs text-muted-foreground mt-1 font-medium text-center">Student</p>
            </div>

            {/* Login form */}
            <div
              className="bg-card rounded-2xl p-8 w-full sm:w-[360px] shadow-hero"
              style={{
                opacity: formVisible ? 1 : 0,
                transform: formVisible ? "scale(1)" : "scale(0.95)",
                transition: "opacity 0.5s, transform 0.5s",
                border: "1px solid hsl(var(--border))",
              }}
            >
              {/* Form header */}
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-3 shadow-button">
                  <GraduationCap className="text-primary-foreground" size={28} />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">Welcome!</h2>
                <p className="text-muted-foreground text-sm mt-1">Campus Resource Management System</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Role selector */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Login As</label>
                  <select
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  >
                    <option value="student">🎓 Student</option>
                    <option value="faculty">👨‍🏫 Faculty</option>
                    <option value="admin">⚙️ Admin</option>
                  </select>
                </div>

                {/* Email */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">
                    Email
                  </label>
                  <input
                    type="text"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="w-full rounded-lg border border-input bg-background px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Forgot password */}
                <div className="text-right">
                  <a href="#" className="text-xs text-primary hover:underline">Forgot Password?</a>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-lg font-semibold text-primary-foreground shadow-button transition-all hover:opacity-90 hover:shadow-hero active:scale-95"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  {loading ? "Signing In..." : "Sign In to CRMS"}
                </button>
                {error && (
                  <p className="text-xs text-red-500 text-center">
                    {error}
                  </p>
                )}
              </form>

              <div className="mt-4 space-y-1 text-center text-xs text-muted-foreground">
                <p>
                  Authorized users only · © 2024 Anurag University
                </p>
                <p>
                  Don&apos;t have an account?{" "}
                  <Link to="/register" className="text-primary hover:underline">
                    Register
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-10 pointer-events-none" style={{ background: "hsl(var(--accent))", filter: "blur(80px)" }} />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full opacity-10 pointer-events-none" style={{ background: "hsl(var(--primary))", filter: "blur(60px)" }} />
    </div>
  );
};

export default Login;
