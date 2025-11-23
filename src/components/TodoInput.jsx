function TodoInput({title,setTitle,addTodo}){

    return(
        <form onSubmit={addTodo} className="flex gap-2 mb-6">
            <input
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                placeholder="Shkruaj detyrën..."
            />
             <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition"
              >
                Add
            </button>
        </form>
    )

}

export default TodoInput