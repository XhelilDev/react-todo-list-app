import TodoItem from "./TodoItem";

function TodoList({ todos, filter, toggleCompleted, deleteTodo,editTodo }) {
  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed === true;
    if (filter === "incompleted") return todo.completed === false;
    return true;
  });

  return (
    <ul className="space-y-2">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleCompleted={toggleCompleted}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
