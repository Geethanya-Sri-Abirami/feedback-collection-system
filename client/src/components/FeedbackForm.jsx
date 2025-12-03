import { useState } from "react";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Box,
  Snackbar,
  Alert,
  CircularProgress,
  Stack,
} from "@mui/material";

import { submitFeedback } from "../api/feedbackAPI";

const FeedbackForm = () => {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");
  const [alertType, setAlertType] = useState("success");
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    if (!name.trim() || !feedback.trim()) {
      setAlertType("error");
      setMessage("Please fill all fields.");
      setOpen(true);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitFeedback({ name: name.trim(), feedback: feedback.trim() });
      setAlertType("success");
      setMessage("Feedback submitted successfully!");
      setOpen(true);
      setName("");
      setFeedback("");
    } catch {
      setAlertType("error");
      setMessage("Submission failed. Please try again.");
      setOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh", // fill the full browser viewport
        boxSizing: "border-box",
        // account for a fixed AppBar (responsive)
        pt: { xs: "56px", md: "64px" },
        px: 3,
        display: "grid", // perfect centering
        placeItems: "center",
        background: "linear-gradient(180deg,#071025 0%, #0b1220 60%)",
      }}
    >
      <Card
        sx={{
          width: "min(92vw, 720px)",
          borderRadius: 3,
          boxShadow: "0 14px 48px rgba(2,6,23,0.7)",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
          border: "1px solid rgba(255,255,255,0.04)",
          backdropFilter: "blur(6px)",
          overflow: "auto",
          maxHeight: "calc(100vh - 120px)", // ensure the card always fits the viewport
          transition: "transform 180ms ease, box-shadow 180ms ease",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: "0 20px 70px rgba(2,6,23,0.75)",
          },
        }}
        elevation={0}
      >
        <CardContent
          sx={{
            px: { xs: 3, md: 5 },
            py: { xs: 2.5, md: 4 },
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
            height: "100%",
            boxSizing: "border-box",
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="h5" fontWeight={700} sx={{ color: "#E6EEF8" }}>
              Submit Feedback
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "rgba(230,238,248,0.8)", mt: 0.5 }}
            >
              We value your thoughts — tell us what you think.
            </Typography>
          </Box>

          <form
            onSubmit={handleSubmit}
            aria-label="feedback form"
            style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}
          >
            <TextField
              variant="outlined"
              label="Your Name"
              fullWidth
              value={name}
              onChange={(e) => setName(e.target.value)}
              InputLabelProps={{ style: { color: "#AEB6C1" } }}
              inputProps={{ maxLength: 80 }}
              autoFocus
              sx={{
                "& .MuiInputBase-root": { color: "#F7FBFF" },
                "& .MuiOutlinedInput-root": { background: "rgba(255,255,255,0.02)" },
                "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.06)" },
                "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.12)" },
              }}
            />

            <TextField
              variant="outlined"
              label="Your Feedback"
              fullWidth
              multiline
              minRows={4}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              InputLabelProps={{ style: { color: "#AEB6C1" } }}
              sx={{
                "& .MuiInputBase-root": { color: "#F7FBFF" },
                "& .MuiOutlinedInput-root": { background: "rgba(255,255,255,0.02)" },
                "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.06)" },
                "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.12)" },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={isSubmitting}
              aria-label="submit feedback"
              sx={{
                py: 1.1,
                background: "linear-gradient(90deg,#4c8bf5,#2f6fe6)",
                fontSize: "1rem",
                fontWeight: 700,
                borderRadius: 2,
                textTransform: "none",
                "&:hover": { background: "linear-gradient(90deg,#3b6fd1,#285ec0)" },
              }}
            >
              {isSubmitting ? (
                <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                  <CircularProgress size={18} color="inherit" />
                  <span>Submitting...</span>
                </Stack>
              ) : (
                "Submit"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleClose} severity={alertType} variant="filled" sx={{ width: "100%" }} role="status">
          {message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default FeedbackForm;
