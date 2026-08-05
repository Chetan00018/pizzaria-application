import "./Feedback.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Feedback = () => {
  const navigate = useNavigate();

  const { currentUser } = useSelector((state) => state.auth);

  const [feedback, setFeedback] = useState({
    rating: 5,
    comment: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const feedbacks =
      JSON.parse(localStorage.getItem(`feedback_${currentUser.email}`)) || [];

    feedbacks.push({
      id: Date.now(),
      name: currentUser.name,
      email: currentUser.email,
      rating: feedback.rating,
      comment: feedback.comment,
      date: new Date().toLocaleString(),
    });

    localStorage.setItem(
      `feedback_${currentUser.email}`,
      JSON.stringify(feedbacks),
    );

    alert("Thank you for your feedback ❤️");

    navigate("/");
  };

  return (
    <div className="feedback-container">
      <div className="feedback-card">
        <h1>Thank You!</h1>

        <p>Your order has been placed successfully.</p>

        <h2>Rate Your Experience</h2>

        <form onSubmit={handleSubmit}>
          <label>Rating</label>

          <select
            value={feedback.rating}
            onChange={(e) =>
              setFeedback({
                ...feedback,
                rating: e.target.value,
              })
            }
          >
            <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
            <option value="4">⭐⭐⭐⭐ Very Good</option>
            <option value="3">⭐⭐⭐ Good</option>
            <option value="2">⭐⭐ Fair</option>
            <option value="1">⭐ Poor</option>
          </select>

          <label>Comment</label>

          <textarea
            rows="5"
            placeholder="Share your experience..."
            value={feedback.comment}
            onChange={(e) =>
              setFeedback({
                ...feedback,
                comment: e.target.value,
              })
            }
          />

          <button type="submit">Submit Feedback</button>
        </form>
      </div>
    </div>
  );
};

export default Feedback;
