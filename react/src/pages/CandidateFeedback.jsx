import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CandidateFeedback() {
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const candidateId = 1; // later from login/session
    axios.get(`http://localhost:8080/api/ai/candidate-feedback/${candidateId}`)
      .then(res => setFeedback(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!feedback) return <h3 className="text-center mt-5">Loading AI Feedback...</h3>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">AI Candidate Feedback</h2>

      <div className="card shadow p-4 mb-4 text-center">
        <h4>{feedback.name}</h4>
        <p>Applied Role: <strong>{feedback.role}</strong></p>
        <h1 className="text-primary">{feedback.matchScore}% Match</h1>
      </div>

      <div className="card shadow p-3 mb-3">
        <h5>💪 Strengths Identified</h5>
        <ul>{feedback.strengths.map((s,i)=><li key={i}>{s}</li>)}</ul>
      </div>

      <div className="card shadow p-3 mb-3">
        <h5>⚠ Skill Gaps</h5>
        <ul>{feedback.skillGaps.map((g,i)=><li key={i}>{g}</li>)}</ul>
      </div>

      <div className="card shadow p-3 mb-3">
        <h5>📈 Improvement Suggestions</h5>
        <ul>{feedback.suggestions.map((t,i)=><li key={i}>{t}</li>)}</ul>
      </div>

      <div className="card shadow p-3 mb-3">
        <h5>🎯 AI Interview Tips</h5>
        <ul>{feedback.interviewTips.map((q,i)=><li key={i}>{q}</li>)}</ul>
      </div>
    </div>
  );
}
