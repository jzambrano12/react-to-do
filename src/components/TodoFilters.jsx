export default function TodoFilters({ currentFilter, onFilterChange, taskCount }) {
  const filters = [
    { id: 'all', label: 'Todas' },
    { id: 'active', label: 'Activas' },
    { id: 'completed', label: 'Completadas' }
  ];

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => onFilterChange(filter.id)}
              className={`px-4 py-2 rounded-md font-medium transition-all duration-200
                ${currentFilter === filter.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="text-sm text-gray-600">
          <span className="font-semibold">{taskCount.active}</span> {taskCount.active === 1 ? 'tarea pendiente' : 'tareas pendientes'}
        </div>
      </div>
    </div>
  );
}
