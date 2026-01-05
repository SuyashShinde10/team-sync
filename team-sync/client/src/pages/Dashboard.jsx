import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../redux/authSlice';
import { getTasks, createTask, updateTask, deleteTask } from '../redux/taskSlice';

// Your custom components
import Skeleton from './Loader.jsx'; 
import InviteModal from '../components/InviteModal';
import TaskModal from '../components/TaskModal';

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { tasks, isLoading } = useSelector((state) => state.task);

  const [taskTitle, setTaskTitle] = useState('');
  const [showInvite, setShowInvite] = useState(false);
  const [taskDate, setTaskDate] = useState('');
  
  // State for the Task Details Modal
  const [selectedTask, setSelectedTask] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);

  useEffect(() => {
    if (!user) navigate('/login');
    dispatch(getTasks());
    return () => { dispatch(reset()); };
  }, [user, navigate, dispatch]);

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    navigate('/login');
  };

  const onAddTask = (e) => {
    e.preventDefault();
    if (!taskTitle) return;
    dispatch(createTask({ 
      title: taskTitle, 
      dueDate: taskDate, 
      status: 'Todo' 
    }));
    setTaskTitle('');
    setTaskDate('');
  };

  // --- DRAG AND DROP ---
  const onDragStart = (e, taskId) => {
    e.dataTransfer.setData("taskId", taskId);
  };
  const onDragOver = (e) => e.preventDefault();
  const onDrop = (e, status) => {
    const taskId = e.dataTransfer.getData("taskId");
    dispatch(updateTask({ id: taskId, taskData: { status } }));
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  if (isLoading) return <Skeleton />;

  // --- STYLES ---
  const styles = {
    pageContainer: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '2rem',
      fontFamily: "'Inter', sans-serif",
    },
    header: {
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      padding: '1.5rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      marginBottom: '2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    addColumn: {
      background: 'white',
      borderRadius: '16px',
      padding: '1.5rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
      marginBottom: '2rem',
    },
    input: {
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      padding: '0.75rem',
      outline: 'none',
      transition: 'all 0.2s',
    },
    columnTitle: {
      fontSize: '0.85rem',
      fontWeight: '700',
      letterSpacing: '0.05em',
      color: '#64748b',
      marginBottom: '1rem',
      textTransform: 'uppercase',
    },
    column: {
      background: 'rgba(255, 255, 255, 0.5)',
      borderRadius: '16px',
      padding: '1rem',
      minHeight: '500px',
      border: '1px solid rgba(255, 255, 255, 0.6)',
    },
    card: {
      background: 'white',
      borderRadius: '12px',
      padding: '1rem',
      marginBottom: '1rem',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      border: '1px solid #f1f5f9',
      cursor: 'grab',
      transition: 'transform 0.2s, box-shadow 0.2s',
    }
  };

  return (
    <div style={styles.pageContainer}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h2 className="fw-bold mb-0 text-dark">Team-Sync</h2>
          <p className="text-muted mb-0 small">Workspace: {user && user.name}</p>
        </div>
        <div className="d-flex gap-2">
          <button onClick={() => navigate('/team')} className="btn btn-light text-primary fw-bold shadow-sm">View Team</button>
          <button onClick={() => setShowInvite(true)} className="btn btn-primary shadow-sm">Invite +</button>
          <button onClick={() => navigate('/profile')} className="btn btn-light shadow-sm">Profile</button>
          <button onClick={onLogout} className="btn btn-danger shadow-sm">Logout</button>
        </div>
      </div>

      {/* Add Task Bar */}
      <div style={styles.addColumn}>
        <form onSubmit={onAddTask} className="d-flex gap-3 align-items-center">
          <input 
            type="text" 
            className="form-control form-control-lg border-0 bg-light" 
            placeholder="✨ What needs to be done?" 
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            style={{flex: 1}}
          />
          <input 
            type="date" 
            className="form-control form-control-lg border-0 bg-light" 
            style={{ width: '180px' }}
            value={taskDate}
            onChange={(e) => setTaskDate(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-lg px-4 shadow-sm">Add Task</button>
        </form>
      </div>

      {/* Kanban Columns */}
      <div className="row g-4">
        {['Todo', 'In Progress', 'Done'].map((status) => (
          <div 
            key={status} 
            className="col-md-4"
            onDragOver={(e) => onDragOver(e)}
            onDrop={(e) => onDrop(e, status)}
          >
            <div style={styles.column}>
              <div className="d-flex justify-content-between align-items-center mb-3 px-2">
                <div style={styles.columnTitle}>{status}</div>
                <span className="badge bg-white text-secondary shadow-sm rounded-pill">
                  {tasks.filter(t => t.status === status).length}
                </span>
              </div>
              
              <div style={{ minHeight: '400px' }}>
                {tasks
                  .filter((task) => task.status === status)
                  .map((task) => (
                    <div
                      key={task._id}
                      draggable
                      onDragStart={(e) => onDragStart(e, task._id)}
                      onClick={() => handleTaskClick(task)}
                      className="card-hover-effect" // Add this class in global css if you want hover lift
                      style={styles.card}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-3px)';
                        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                      }}
                    >
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 className="fw-bold mb-1 text-dark">{task.title}</h6>
                          
                          <div className="d-flex align-items-center gap-2 mt-2">
                             <small className="text-muted" style={{ fontSize: '11px' }}>
                                📅 {new Date(task.createdAt).toLocaleDateString()}
                             </small>
                             {task.dueDate && (
                                <span 
                                  className={`badge ${new Date(task.dueDate) < new Date() ? 'bg-danger-subtle text-danger' : 'bg-primary-subtle text-primary'} border-0`}
                                  style={{ fontSize: '10px' }}
                                >
                                  {new Date(task.dueDate).toLocaleDateString()}
                                </span>
                             )}
                          </div>

                          {task.comments && task.comments.length > 0 && (
                            <div className="mt-2">
                                <span className="badge bg-light text-secondary border">
                                    💬 {task.comments.length}
                                </span>
                            </div>
                          )}
                        </div>

                        <button 
                          className="btn btn-sm text-muted hover-danger"
                          onClick={(e) => {
                            e.stopPropagation();
                            dispatch(deleteTask(task._id));
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <InviteModal show={showInvite} onClose={() => setShowInvite(false)} />
      
      <TaskModal 
        show={showTaskModal} 
        task={selectedTask} 
        onClose={() => setShowTaskModal(false)} 
      />
    </div>
  );
}

export default Dashboard;