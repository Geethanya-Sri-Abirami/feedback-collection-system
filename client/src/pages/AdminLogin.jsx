import React, { useState } from "react";

const AdminLogin = ({ setRole, setToken }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [snack, setSnack] = useState({ open: false, message: "", severity: "error" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setSnack({ open: true, message: "Enter username and password", severity: "error" });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      if (!res.ok) throw new Error("Invalid credentials");
      const data = await res.json();
      const token = data.token;
      const role = data.role || "admin";

      if (!token) throw new Error("No token returned");

      if (remember) {
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);
      } else {
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("role", role);
      }

      setToken(token);
      setRole(role);
    } catch (err) {
      setSnack({ open: true, message: err.message || "Login failed", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      position: "relative",
      width: "100%",
      height: "100vh",                     // fill full browser viewport
      display: "grid",
      placeItems: "center",                // perfect vertical + horizontal centering
      background: "linear-gradient(180deg,#071025 0%, #0b1220 60%)",
      boxSizing: "border-box",
      paddingLeft: 12,
      paddingRight: 12,
      margin: 0,
    },
    cardWrap: {
      width: "100%",
      maxWidth: 980,                       // card container max width (keeps it centered on wide screens)
      margin: "0 auto",
      boxSizing: "border-box",
      padding: "20px",                     // breathing room so card can reach edges visually
    },
    card: {
      width: "100%",
      maxWidth: 560,                       // visual card width
      margin: "0 auto",
      borderRadius: 12,
      boxShadow: "0 12px 40px rgba(2,6,23,0.6)",
      background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
      border: "1px solid rgba(255,255,255,0.04)",
      padding: 28,
      color: "#E6EEF8",
      boxSizing: "border-box",
    },
    title: { margin: 0, marginBottom: 6, fontSize: 22, fontWeight: 700, textAlign: "center" },
    subtitle: { margin: 0, marginBottom: 18, color: "rgba(230,238,248,0.75)", textAlign: "center", fontSize: 13 },
    input: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.06)",
      background: "rgba(255,255,255,0.02)",
      color: "#E6EEF8",
      outline: "none",
      fontSize: 14,
      boxSizing: "border-box",
    },
    labelRow: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, marginBottom: 8, color: "rgba(230,238,248,0.8)" },
    checkbox: { marginRight: 8 },
    submitBtn: {
      width: "100%",
      padding: "12px 16px",
      borderRadius: 10,
      border: "none",
      cursor: "pointer",
      color: "#fff",
      fontWeight: 700,
      fontSize: 15,
      background: "linear-gradient(90deg,#4c8bf5,#2f6fe6)",
    },
    smallBtn: { background: "transparent", border: "none", color: "#AEB6C1", cursor: "pointer" },
    snack: {
      position: "fixed",
      top: 18,
      left: "50%",
      transform: "translateX(-50%)",
      background: snack.severity === "error" ? "#d32f2f" : "#2e7d32",
      color: "#fff",
      padding: "10px 16px",
      borderRadius: 6,
      zIndex: 9999,
      boxShadow: "0 6px 26px rgba(2,6,23,0.6)",
    },
    spinner: {
      display: "inline-block",
      width: 16,
      height: 16,
      border: "2px solid rgba(255,255,255,0.3)",
      borderTopColor: "#fff",
      borderRadius: "50%",
      animation: "spin 0.8s linear infinite",
      marginRight: 8,
      verticalAlign: "middle",
    },
  };

  return (
    <div style={styles.page}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>

      <div style={styles.cardWrap}>
        <div style={styles.card}>
          <h2 style={styles.title}>Admin Sign in</h2>
          <p style={styles.subtitle}>Enter admin credentials to continue</p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <div style={styles.labelRow}>
                <label style={{ fontSize: 13 }}>Username</label>
              </div>
              <input
                autoComplete="username"
                style={styles.input}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
              />
            </div>

            <div>
              <div style={styles.labelRow}>
                <label style={{ fontSize: 13 }}>Password</label>
                <button type="button" onClick={() => setShowPassword((s) => !s)} style={styles.smallBtn}>
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <input
                autoComplete="current-password"
                style={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                type={showPassword ? "text" : "password"}
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <label style={{ display: "flex", alignItems: "center", color: "rgba(230,238,248,0.85)", fontSize: 14 }}>
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={styles.checkbox} />
                Remember me
              </label>

              <button type="button" onClick={() => { setUsername(""); setPassword(""); }} style={styles.smallBtn}>
                Clear
              </button>
            </div>

            <button type="submit" style={styles.submitBtn} disabled={loading}>
              {loading ? (
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={styles.spinner} /> Signing in...
                </span>
              ) : (
                "Sign in"
              )}
            </button>
          </form>
        </div>
      </div>

      {snack.open && (
        <div style={styles.snack} role="status" onClick={() => setSnack((s) => ({ ...s, open: false }))}>
          {snack.message}
        </div>
      )}
    </div>
  );
};

export default AdminLogin;
