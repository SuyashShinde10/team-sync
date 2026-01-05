import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Loader from './Loader.jsx';

function Team() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchTeam = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const response = await axios.get('http://localhost:8000/api/auth/team', config);
        setTeam(response.data);
      } catch (error) {
        console.error("Error fetching team:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, [user, navigate]);

  // --- STYLES ---
  const styles = {
    pageContainer: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '2rem',
      fontFamily: "'Inter', sans-serif",
    },
    card: {
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(12px)',
      borderRadius: '20px',
      padding: '2rem',
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
      border: '1px solid rgba(255, 255, 255, 0.18)',
    },
    backButton: {
      background: 'rgba(255, 255, 255, 0.5)',
      border: '1px solid rgba(255, 255, 255, 0.8)',
      borderRadius: '10px',
      padding: '0.5rem 1rem',
      color: '#64748b',
      fontWeight: '600',
      marginBottom: '1.5rem',
      transition: 'all 0.2s',
      backdropFilter: 'blur(4px)',
    },
    tableHeader: {
        background: 'rgba(0,0,0,0.02)',
        color: '#64748b',
        textTransform: 'uppercase',
        fontSize: '0.85rem',
        letterSpacing: '0.05em',
        borderBottom: '2px solid rgba(0,0,0,0.05)'
    },
    row: {
        transition: 'background 0.2s',
        borderBottom: '1px solid rgba(0,0,0,0.05)'
    },
    badge: {
        fontSize: '0.75rem',
        padding: '0.35em 0.8em',
        borderRadius: '20px',
        fontWeight: '600'
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={styles.pageContainer}>
      <div className="container">
        
        {/* Back Button */}
        <button 
            className="btn btn-light shadow-sm" 
            style={styles.backButton} 
            onClick={() => navigate('/')}
            onMouseEnter={(e) => e.target.style.background = 'white'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.5)'}
        >
          &larr; Back to Dashboard
        </button>
        
        <div style={styles.card}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h2 className="fw-bold text-dark mb-1">Team Members</h2>
                <p className="text-muted small mb-0">People with access to this workspace</p>
            </div>
            <span className="badge bg-light text-secondary border shadow-sm px-3 py-2">
                Total: {team.length}
            </span>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0" style={{background: 'transparent'}}>
              <thead style={styles.tableHeader}>
                <tr>
                  <th className="py-3 ps-3">Name</th>
                  <th className="py-3">Email</th>
                  <th className="py-3">Role</th>
                  <th className="py-3 pe-3 text-end">Joined</th>
                </tr>
              </thead>
              <tbody>
                {team.map((member) => (
                  <tr key={member._id} style={styles.row}>
                    <td className="ps-3 py-3">
                        <div className="d-flex align-items-center gap-3">
                            {/* Initials Avatar */}
                            <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" 
                                 style={{width: '35px', height: '35px', fontSize: '0.9rem', fontWeight: 'bold', opacity: 0.8}}>
                                {member.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="fw-bold text-dark">{member.name}</span>
                        </div>
                    </td>
                    <td className="text-muted">{member.email}</td>
                    <td>
                      <span 
                        className={`badge ${member.role === 'Admin' ? 'bg-danger-subtle text-danger' : 'bg-primary-subtle text-primary'}`}
                        style={styles.badge}
                      >
                        {member.role}
                      </span>
                    </td>
                    <td className="text-end pe-3 text-muted">
                        <small>{new Date(member.createdAt).toLocaleDateString()}</small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;