function TodoFilters({ filter, setFilter }) {
    return (
      <div className="flex gap-2 mb-6 justify-center">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-lg border font-medium transition
          ${filter === "all"
            ? "bg-indigo-600 text-white border-indigo-600"
            : "bg-white text-indigo-600 border-indigo-300 hover:bg-indigo-50"}`}
        >
          All
        </button>
  
        <button
          onClick={() => setFilter("completed")}
          className={`px-4 py-2 rounded-lg border font-medium transition
          ${filter === "completed"
            ? "bg-green-600 text-white border-green-600"
            : "bg-white text-green-600 border-green-300 hover:bg-green-50"}`}
        >
          Completed
        </button>
  
        <button
          onClick={() => setFilter("incompleted")}
          className={`px-4 py-2 rounded-lg border font-medium transition
          ${filter === "incompleted"
            ? "bg-red-600 text-white border-red-600"
            : "bg-white text-red-600 border-red-300 hover:bg-red-50"}`}
        >
          Incompleted
        </button>
      </div>
    );
  }
  
  export default TodoFilters;
  