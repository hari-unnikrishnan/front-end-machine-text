'use client';

import { useRouter } from 'next/navigation';
import '@/styles/submitModal.css';

export default function SubmitTestPage() {
  const router = useRouter();

  const handleFinalSubmit = () => {
    router.push('/results');
  };

  return (
    <div className="page-wrapper">
      {/* MAIN CONTENT - Blurs when modal is open */}
      {/* Main background container that blurs */}
      <div className="q-container">
        <header className="navbar">
          <div className="logo-section">
            <div className="logo-icon">🎓</div>
            <div className="logo-text">
              <h1>NexLearn</h1>
              <p>futuristic learning</p>
            </div>
          </div>
          <button className="logout-btn">Logout</button>
        </header>

        <div className="q-layout">
          {/* ... Rest of your Question and Grid Code ... */}
          <button className="submit-trigger" onClick={handleFinalSubmit}>
            Submit Test
          </button>
        </div>
      </div>
    </div>
  );
}