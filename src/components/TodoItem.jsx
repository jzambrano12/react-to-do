export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg shadow-sm
                    hover:shadow-md transition-all duration-200 group">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 text-blue-600 border-gray-300 rounded cursor-pointer
                   focus:ring-2 focus:ring-blue-500 transition-all duration-200"
      />
      <span
        className={`flex-1 text-gray-800 transition-all duration-200 ${
          todo.completed ? 'line-through text-gray-400' : ''
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="px-3 py-1 text-red-600 font-medium rounded-md
                   hover:bg-red-50 hover:text-red-700
                   focus:outline-none focus:ring-2 focus:ring-red-500
                   transition-all duration-200 opacity-0 group-hover:opacity-100"
      >
        Eliminar
      </button>
    </div>
  );
}
