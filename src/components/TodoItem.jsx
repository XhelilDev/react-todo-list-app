import { useState } from "react";

function TodoItem({ todo, toggleCompleted, deleteTodo,editTodo }) {
     const [isEditing,setIsEditing]=useState(false);
     const [editedText,setEditText]=useState(todo.title);

     function handleSave() {
        editTodo(todo.id, editedText);
        setIsEditing(false);
      }


    return (
      <li
        className={`px-4 py-3 border rounded-lg font-medium flex justify-between items-center transition
        ${todo.completed
          ? "bg-green-100 border-green-200 text-green-800"
          : "bg-indigo-50 border-indigo-100 text-indigo-900"
        }`}
      >
        {isEditing ?(
        <input value={editedText}
        onChange={(e)=>setEditText(e.target.value)}
        className="border rounded px-2 py-1 mr-2"
        />
        ):   
        <span
        className={todo.completed ? "line-through opacity-60" : ""}
        >
        {todo.title}
        </span>}
  
        <div className="flex gap-2">
        {isEditing ? (
          <button onClick={handleSave} className="  bg-green-600 text-white px-4 py-2 rounded-md  hover:bg-green-700 active:scale-95 transition-all duration-200shadow-md">Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="  bg-blue-600  text-white px-4 py-2 rounded-md  hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-md">Edit</button>
        )}
        <button
                  onClick={() => toggleCompleted(todo.id)}
                  className={`px-2 py-1 rounded-md text-sm font-semibold ${
                    todo.completed
                      ? "bg-yellow-600 hover:bg-yellow-700 text-white"
                      : "bg-green-600 hover:bg-green-700 text-white"
                  }`}
                >
                  {todo.completed ? "Undo" : "Done"}
                </button>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded"
          >
            Delete
          </button>
        </div>
      </li>
    );
  }
  
  export default TodoItem;
  