import React from 'react';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = React.useState(false);
  const [editTitle, setEditTitle] = React.useState(task.title);

  const handleDoubleClick = () => {
    setEditing(true);
    setEditTitle(task.title);
  };

  const handleSave = () => {
    if (editTitle.trim() && editTitle !== task.title) {
      onEdit(task.id, editTitle);
    }
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditing(false);
      setEditTitle(task.title);
    }
  };

  return (
    <div className="flex items-center gap-4 p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
      <button
        onClick={() => onToggle(task.id)}
        className="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors"
        style={{
          borderColor: task.completed ? '#10b981' : '#d1d5db',
          backgroundColor: task.completed ? '#10b981' : 'transparent'
        }}
      >
        {task.completed && (
          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </button>
      <div className="flex-1">
        {editing ? (
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="w-full px-2 py-1 text-lg border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            autoFocus
          />
        ) : (
          <p 
            className={`text-lg cursor-pointer hover:bg-gray-100 p-1 rounded ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}
            onDoubleClick={handleDoubleClick}
          >
            {task.title}
          </p>
        )}
        <p className="text-xs text-gray-500">
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </p>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="px-4 py-2 text-red-600 font-medium hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
      >
        Delete
      </button>
    </div>
  );
}
