'use client';

import { useRouter } from 'next/navigation';
import '@/styles/ParagraphModal.css';
import '@/styles/mcq.css';

export default function ParagraphModalPage() {
  const router = useRouter();

  const handleNext = () => {
    router.push('/Submit-Test');
  };

  return (
    <div className="q-container">
      {/* LOGO */}
      <div className="logo">
        <img src="/assets/image/Group2222.png" className="logo-img" alt="NexLearn Logo" />
        <div className="logo-text">
          <h1>NexLearn</h1>
          <p>futuristic learning</p>
        </div>
      </div>

      {/* HEADER */}
      <div className="q-header">
        <h2 className="title">Ancient Indian History MCQ</h2>
        <div className="timer">⏱ 87:13</div>
      </div>

      <div className="q-main">
        {/* LEFT SIDE */}
        <div className="q-left">
          <button
            className="paragraph-btn"
            onClick={() => router.push('/Submit-Test')}
          >
            Continue to Submit Test →
          </button>

          <div className="question-card">
            <p className="question-text">
              This is a comprehensive paragraph about Ancient Indian History. You can read through the detailed information to help answer the multiple-choice questions.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="q-actions">
            <button className="next" onClick={handleNext}>
              Next
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="q-right">
          <div className="q-top">
            <span>01/100</span>
            <span>Question No. Sheet:</span>
          </div>

          <div className="grid">
            {Array.from({ length: 100 }).map((_, i) => (
              <div
                key={i}
                className={`box ${i === 1 ? "red" : ""} ${i < 5 && i !== 1 ? "green" : ""}`}
              >
                {i + 1}
              </div>
            ))}
          </div>

          <div className="legend">
            <span className="green-box">Attended</span>
            <span className="red-box">Not Attended</span>
            <span className="purple-box">Marked For Review</span>
          </div>
        </div>
      </div>
    </div>
  );
}
