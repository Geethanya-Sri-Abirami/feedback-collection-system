import { useState, useEffect } from "react";
import SubmitFeedback from "./pages/SubmitFeedback";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import { AppBar, Toolbar, Button, Typography, Box } from "@mui/material";

function App() {
  const [page, setPage] = useState("user");
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <Box sx={{ width: "100%", minHeight: "100vh" }}>
      <AppBar position="static" sx={{ background: "#111" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Feedback System
          </Typography>

          <Button color="inherit" onClick={() => setPage("user")}>
            Submit Feedback
          </Button>

          <Button color="inherit" onClick={() => setPage("admin")}>
            Admin
          </Button>
        </Toolbar>
      </AppBar>

      {page === "user" && <SubmitFeedback />}

      {page === "admin" && !token && <AdminLogin setRole={setRole} setToken={setToken} />}

      {page === "admin" && token && role === "admin" && <AdminDashboard token={token} />}
    </Box>
  );
}

export default App;
