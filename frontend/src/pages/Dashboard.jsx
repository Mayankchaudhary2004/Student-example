import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const { user, logout, updateProfile } = useContext(AuthContext);
  const navigate = useNavigate();

  const [courseForm, setCourseForm] = useState({ course: user?.course || '' });
  const [passwordForm, setPasswordForm] = useState({ oldPassword: '', newPassword: '' });
  
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleCourseUpdate = async (e) => {
    e.preventDefault();
    try {
      const msg = await updateProfile('course', courseForm);
      showMessage('success', msg);
    } catch (err) {
      showMessage('error', err);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    try {
      const msg = await updateProfile('password', passwordForm);
      showMessage('success', msg);
      setPasswordForm({ oldPassword: '', newPassword: '' });
    } catch (err) {
      showMessage('error', err);
    }
  };

  if (!user) return null;

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="logo">StudentPortal</div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      <div className="dashboard-content">
        <header className="dashboard-header">
          <h1>Welcome, {user.name}!</h1>
          <p>Manage your profile and settings here.</p>
        </header>

        {message.text && (
          <div className={`alert-message ${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="cards-grid">
          {/* Profile Info Card */}
          <div className="card profile-card">
            <h3>Profile Information</h3>
            <div className="info-item">
              <span className="label">Name</span>
              <span className="value">{user.name}</span>
            </div>
            <div className="info-item">
              <span className="label">Email</span>
              <span className="value">{user.email}</span>
            </div>
            <div className="info-item">
              <span className="label">Enrolled Course</span>
              <span className="value badge">{user.course}</span>
            </div>
          </div>

          {/* Update Course Card */}
          <div className="card form-card">
            <h3>Change Course</h3>
            <form onSubmit={handleCourseUpdate}>
              <div className="form-group">
                <label>New Course</label>
                <input 
                  type="text" 
                  value={courseForm.course} 
                  onChange={(e) => setCourseForm({ course: e.target.value })}
                  required 
                />
              </div>
              <button type="submit" className="primary-btn sm">Update Course</button>
            </form>
          </div>

          {/* Update Password Card */}
          <div className="card form-card">
            <h3>Change Password</h3>
            <form onSubmit={handlePasswordUpdate}>
              <div className="form-group">
                <label>Old Password</label>
                <input 
                  type="password" 
                  value={passwordForm.oldPassword} 
                  onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                  required 
                />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input 
                  type="password" 
                  value={passwordForm.newPassword} 
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  required 
                />
              </div>
              <button type="submit" className="primary-btn sm">Update Password</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
