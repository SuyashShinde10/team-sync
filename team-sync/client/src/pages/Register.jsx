import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { register, reset } from '../redux/authSlice';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    orgName: '',
  });

  const { name, email, password, orgName } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isError) {
      alert(message);
    }

    if (isSuccess || user) {
      navigate('/dashboard');
    }

    dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const userData = {
      name,
      email,
      password,
      orgName,
    };
    dispatch(register(userData));
  };

  if (isLoading) {
    return (
        <div className="d-flex justify-content-center align-items-center vh-100" style={{background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'}}>
            <div className="spinner-border text-primary" role="status"></div>
        </div>
    );
  }

  // --- STYLES ---
  const styles = {
    pageContainer: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: "'Inter', sans-serif",
      padding: '20px'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(12px)',
      borderRadius: '20px',
      padding: '2.5rem',
      width: '100%',
      maxWidth: '450px', // Slightly wider than login to fit more fields comfortably
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
      border: '1px solid rgba(255, 255, 255, 0.18)',
    },
    input: {
      borderRadius: '10px',
      padding: '0.8rem',
      border: '1px solid #e2e8f0',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
    },
    button: {
      borderRadius: '10px',
      padding: '0.8rem',
      fontWeight: '600',
      letterSpacing: '0.5px',
      marginTop: '1rem',
      transition: 'transform 0.2s',
    },
    title: {
      color: '#1e293b',
      fontWeight: '800',
      marginBottom: '0.5rem',
    },
    subtitle: {
      color: '#64748b',
      marginBottom: '2rem',
      fontSize: '0.95rem',
    }
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        <div className="text-center">
          <h2 style={styles.title}>Get Started</h2>
          <p style={styles.subtitle}>Create your organization & start syncing</p>
        </div>

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold text-secondary small text-uppercase">Full Name</label>
            <input
              type="text"
              className="form-control"
              style={styles.input}
              name="name"
              value={name}
              placeholder="e.g. John Doe"
              onChange={onChange}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold text-secondary small text-uppercase">Organization Name</label>
            <input
              type="text"
              className="form-control"
              style={styles.input}
              name="orgName"
              placeholder="e.g. Acme Corp"
              value={orgName}
              onChange={onChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold text-secondary small text-uppercase">Email Address</label>
            <input
              type="email"
              className="form-control"
              style={styles.input}
              name="email"
              value={email}
              placeholder="name@company.com"
              onChange={onChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold text-secondary small text-uppercase">Password</label>
            <input
              type="password"
              className="form-control"
              style={styles.input}
              name="password"
              value={password}
              placeholder="••••••••"
              onChange={onChange}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-100 shadow-sm"
            style={styles.button}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            Create Account
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-muted small">
            Already have a team?{' '}
            <Link to="/login" className="text-primary fw-bold text-decoration-none">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;