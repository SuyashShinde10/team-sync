import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Profile() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      setName(user.name);
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setSuccess(false);

    if (password && password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = { name };
      if (password) payload.password = password;

      const response = await axios.put('http://localhost:8000/api/auth/profile', payload, config);

      setSuccess(true);
      setMessage('Profile Updated Successfully!');
      
    } catch (error) {
      setMessage(error.response?.data?.message || 'Update failed');
    }
  };

  // --- STYLES ---
  const styles = {
    pageContainer: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center', // Center vertically
      fontFamily: "'Inter', sans-serif",
      padding: '2rem',
    },
    card: {
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(12px)',
      borderRadius: '20px',
      padding: '2.5rem',
      width: '100%',
      maxWidth: '600px', // Slightly wider for profile
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
      border: '1px solid rgba(255, 255, 255, 0.18)',
    },
    header: {
        marginBottom: '2rem',
        textAlign: 'center'
    },
    input: {
      borderRadius: '10px',
      padding: '0.8rem',
      border: '1px solid #e2e8f0',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
    },
    primaryButton: {
      borderRadius: '10px',
      padding: '0.8rem 1.5rem',
      fontWeight: '600',
      letterSpacing: '0.5px',
      transition: 'transform 0.2s',
    },
    secondaryButton: {
      borderRadius: '10px',
      padding: '0.8rem 1.5rem',
      fontWeight: '600',
      color: '#64748b',
      background: 'transparent',
      border: '1px solid #cbd5e1',
      transition: 'all 0.2s',
    },
    sectionTitle: {
        fontSize: '0.9rem',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: '#94a3b8',
        marginTop: '1.5rem',
        marginBottom: '1rem',
        display: 'block'
    }
  };

  return (
    <div style={styles.pageContainer}>
        <div style={styles.card}>
            
            {/* Header Area */}
            <div style={styles.header}>
                <h2 className="fw-bold text-dark mb-1">User Profile</h2>
                <p className="text-muted small">Manage your account settings</p>
            </div>

            {/* Alert Message */}
            {message && (
                <div className={`alert ${success ? 'alert-success' : 'alert-danger'} text-center shadow-sm rounded-3 mb-4`}>
                    {success ? '✅ ' : '⚠️ '} {message}
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
                {/* Personal Info Section */}
                <div className="mb-3">
                    <label className="form-label fw-bold text-secondary small">Full Name</label>
                    <input
                        type="text"
                        className="form-control"
                        style={styles.input}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="mb-4">
                    <label className="form-label fw-bold text-secondary small">Email Address</label>
                    <input
                        type="email"
                        className="form-control bg-light"
                        style={{...styles.input, opacity: 0.7}}
                        value={user?.email}
                        disabled
                    />
                    <small className="text-muted ms-1" style={{fontSize: '0.75rem'}}>Email cannot be changed.</small>
                </div>

                <hr style={{opacity: 0.1, margin: '2rem 0'}} />

                {/* Password Section */}
                <span style={styles.sectionTitle}>Security Settings</span>
                
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold text-secondary small">New Password</label>
                        <input
                            type="password"
                            className="form-control"
                            style={styles.input}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="col-md-6 mb-4">
                        <label className="form-label fw-bold text-secondary small">Confirm Password</label>
                        <input
                            type="password"
                            className="form-control"
                            style={styles.input}
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex justify-content-between align-items-center mt-4">
                    <button 
                        type="button" 
                        className="btn btn-outline-secondary" 
                        style={styles.secondaryButton} 
                        onClick={() => navigate('/dashboard')}
                    >
                        ← Back
                    </button>
                    
                    <button 
                        type="submit" 
                        className="btn btn-primary shadow-sm"
                        style={styles.primaryButton}
                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    </div>
  );
}

export default Profile;