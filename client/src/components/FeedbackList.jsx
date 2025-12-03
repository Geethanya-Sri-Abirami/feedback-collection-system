import { useEffect, useState } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { getFeedbacks } from "../api/feedbackAPI";

const FeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    const response = await getFeedbacks();
    setFeedbacks(response.data);
  };

  return (
    <div style={{ maxWidth: 700, margin: "auto", marginTop: 30 }}>
      {feedbacks.map((item) => (
        <Card key={item._id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{item.name}</Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              {item.feedback}
            </Typography>
            <Typography variant="caption" sx={{ color: "gray" }}>
              {new Date(item.createdAt).toLocaleString()}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default FeedbackList;
