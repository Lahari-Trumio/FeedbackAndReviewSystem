import React, { useEffect, useState } from "react";
import { getAllFeedback, updateStatus } from "../services/feedbackService";

function FeedbackList() {
  const [feedbackList, setFeedbackList] = useState([]);

  const loadFeedback = () => {
    getAllFeedback().then((response) => {
      setFeedbackList(response.data);
    });
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  const handleStatusUpdate = (id) => {
    updateStatus(id, "REVIEWED").then(() => {
      loadFeedback();
    });
  };

  return (
    <div>
      <h2>Feedback List</h2>

      {feedbackList.length === 0 && <p>No feedback available</p>}

      {feedbackList.map((feedback) => (
        <div key={feedback.id} className="feedback-item">
          <p>
            <strong>Name:</strong> {feedback.userName}
          </p>
          <p>
            <strong>Message:</strong> {feedback.message}
          </p>
          <p>
            <strong>Rating:</strong> {feedback.rating}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span className={feedback.status === "NEW" ? "new" : "reviewed"}>
              {feedback.status}
            </span>
          </p>

          {feedback.status === "NEW" && (
            <button onClick={() => handleStatusUpdate(feedback.id)}>
              Mark as Reviewed
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default FeedbackList;
