import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const { state } = useContext(TodoContext);

  return (
    <div className="space-y-3">
      {state.todos.length === 0 && (
        <p className="text-gray-500">Hali todo yo‘q...</p>
      )}

      {state.todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
