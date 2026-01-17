import React from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import "./styles.css";

function App() {
  const [refresh, setRefresh] = React.useState(false);

  const refreshFeedback = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="container">
      <h1>Feedback and Review System</h1>

      <FeedbackForm onFeedbackAdded={refreshFeedback} />
      <FeedbackList key={refresh} />
    </div>
  );
}

export default App;
