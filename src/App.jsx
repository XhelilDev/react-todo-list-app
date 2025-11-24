import { useState,useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
     },[todos])

  function addTodo(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const newTodo = {
      id: Date.now(),
      title: trimmed,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setTitle("");
  
  }

  function toggleCompleted(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function editTodo(id, newTitle) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      )
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16 px-4">
      <div className="w-full max-w-xl bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Todo App
        </h1>

        <TodoInput title={title} setTitle={setTitle} addTodo={addTodo} />
        <TodoFilters filter={filter} setFilter={setFilter} />
        <TodoList
          todos={todos}
          filter={filter}
          toggleCompleted={toggleCompleted}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />

        {todos.length === 0 && (
          <p className="text-center text-sm text-gray-400 mt-4">
            Nuk keni shtuar asnjë detyrë akoma.
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
