'use client';

import { useRouter } from 'next/navigation';
import AuthLayout from '@/components/AuthLayout';
import '@/styles/profile.css';

export default function ProfilePage() {
  const router = useRouter();

  const handleSubmit = () => {
    router.push('/instruction');
  };

  return (
    <AuthLayout>

      <h2 className="profile-title">Complete Your Profile</h2>

      {/* IMAGE */}
      <div className="profile-image-wrapper">
        <label className="profile-image-box">
          <img
            src="/assets/image/Group 1000007241.png"
            className="profile-image"
            alt="default"
          />

          <input
            type="file"
            hidden
            accept="image/*"
          />
        </label>
      </div>

      {/* NAME */}
      <div className="profile-group">
        <label>Name*</label>
        <input type="text" placeholder="John Doe" />
      </div>

      {/* EMAIL */}
      <div className="profile-group">
        <label>Email</label>
        <input type="email" placeholder="john.doe@example.com" />
      </div>

      {/* QUALIFICATION */}
      <div className="profile-group">
        <label>Your qualification*</label>
        <input type="text" placeholder="Enter your qualification" />
      </div>

      {/* BUTTON */}
      <button className="profile-btn" onClick={handleSubmit}>
        Continue to Instructions
      </button>

    </AuthLayout>
  );
}