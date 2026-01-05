import React, { useReducer } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';

// 1. Initial State
const initialState = {
  email: '',
  role: 'Member',
  status: 'idle', // idle | loading | success | error
  error: null
};

// 2. Reducer Function
function inviteReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'SENDING':
      return { ...state, status: 'loading', error: null };
    case 'SENT':
      return { ...state, status: 'success', email: '' }; // Clear email on success
    case 'ERROR':
      return { ...state, status: 'error', error: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const InviteModal = ({ show, onClose }) => {
  const [state, dispatch] = useReducer(inviteReducer, initialState);
  const { user } = useSelector((state) => state.auth);

  if (!show) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch({ type: 'SENDING' });

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      // Call the endpoint we just created
      await axios.post(
        'http://localhost:8000/api/auth/invite', 
        { email: state.email, role: state.role }, 
        config
      );

      dispatch({ type: 'SENT' });
      
      // Auto-close modal after 2 seconds of success
      setTimeout(() => {
        onClose();
        dispatch({ type: 'RESET' }); // Reset form for next time
      }, 2000);

    } catch (error) {
      const message = error.response?.data?.message || 'Something went wrong';
      dispatch({ type: 'ERROR', payload: message });
    }
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Invite Team Member</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          
          <div className="modal-body">
            {state.status === 'success' && (
              <div className="alert alert-success">Invitation sent successfully!</div>
            )}
            {state.status === 'error' && (
              <div className="alert alert-danger">{state.error}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  value={state.email}
                  onChange={(e) => dispatch({ type: 'SET_FIELD', field: 'email', value: e.target.value })}
                  placeholder="colleague@example.com"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Role</label>
                <select 
                  className="form-select"
                  value={state.role}
                  onChange={(e) => dispatch({ type: 'SET_FIELD', field: 'role', value: e.target.value })}
                >
                  <option value="Member">Member (Can edit tasks)</option>
                  <option value="Admin">Admin (Full access)</option>
                  <option value="Viewer">Viewer (Read only)</option>
                </select>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={state.status === 'loading'}
                >
                  {state.status === 'loading' ? 'Sending...' : 'Send Invite'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InviteModal;