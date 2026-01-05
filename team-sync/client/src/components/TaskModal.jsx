import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addComment } from '../redux/taskSlice';

const TaskModal = ({ show, onClose, task }) => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  if (!show || !task) return null;

  const onCommentSubmit = (e) => {
    e.preventDefault();
    if (!text) return;
    
    // Dispatch the Redux Action
    dispatch(addComment({ id: task._id, text }));
    setText('');
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg"> {/* modal-lg makes it wider */}
        <div className="modal-content">
          <div className="modal-header">
            <div>
                <h5 className="modal-title">{task.title}</h5>
                <span className={`badge ${task.status === 'Done' ? 'bg-success' : 'bg-secondary'}`}>
                    {task.status}
                </span>
            </div>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          
          <div className="modal-body">
            {/* Task Details */}
            <div className="mb-4">
                <h6 className="fw-bold">Due Date</h6>
                <p className={task.dueDate && new Date(task.dueDate) < new Date() ? "text-danger" : ""}>
                    {task.dueDate ? new Date(task.dueDate).toDateString() : 'No Due Date'}
                </p>

                <h6 className="fw-bold">Description</h6>
                <p className="text-muted">
                    {task.description || "No description provided."}
                </p>
            </div>
            
            <hr />
            
            {/* Comments Section */}
            <h6 className="fw-bold">Comments ({task.comments?.length || 0})</h6>
            
            <div className="mb-3 p-2 bg-white border rounded" style={{ maxHeight: '250px', overflowY: 'auto' }}>
              {task.comments && task.comments.map((comment, index) => (
                <div key={index} className="d-flex flex-column mb-2 border-bottom pb-2">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-bold text-primary" style={{ fontSize: '0.9rem' }}>{comment.name}</span>
                    <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                        {new Date(comment.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="mb-0 mt-1" style={{ fontSize: '0.95rem' }}>{comment.text}</p>
                </div>
              ))}
              
              {(!task.comments || task.comments.length === 0) && (
                <p className="text-muted text-center my-3">No comments yet. Be the first!</p>
              )}
            </div>

            {/* Add Comment Form */}
            <form onSubmit={onCommentSubmit} className="d-flex gap-2">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Write a comment..." 
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">Post</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;