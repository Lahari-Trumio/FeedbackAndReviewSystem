import React, { useState } from "react";
import { createFeedback } from "../services/feedbackService";

function FeedbackForm({ onFeedbackAdded }) {
  const [userName, setUserName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    const feedback = {
      userName,
      message,
      rating,
    };

    createFeedback(feedback).then(() => {
      setUserName("");
      setMessage("");
      setRating(1);
      onFeedbackAdded();
    });
  };

  return (
    <div>
      <h2>Submit Feedback</h2>

      <form onSubmit={handleSubmit}>
        <label>Name </label>
        <input
          type="text"
          placeholder="Your Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />
        <lable>Feedback </lable>
        <textarea
          placeholder="Your Feedback"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <label>Rating </label>
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FeedbackForm;
