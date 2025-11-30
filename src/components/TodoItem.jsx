import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";

const TodoItem = ({ todo }) => {
  const { dispatch } = useContext(TodoContext);
  const [editText, setEditText] = useState(todo.text);
  const [editMode, setEditMode] = useState(false);

  const saveEdit = () => {
    dispatch({
      type: "EDIT_TODO",
      payload: { id: todo.id, text: editText },
    });
    setEditMode(false);
  };

  return (
    <div className="flex items-center justify-between p-3 bg-white rounded shadow">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
        />

        {editMode ? (
          <input
            className="border p-1 rounded"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
        ) : (
          <p className={todo.completed ? "line-through text-gray-500" : ""}>
            {todo.text}
          </p>
        )}
      </div>

      <div className="flex gap-2">
        {editMode ? (
          <button className="text-green-600" onClick={saveEdit}>
            Save
          </button>
        ) : (
          <button className="text-blue-600" onClick={() => setEditMode(true)}>
            Edit
          </button>
        )}

        <button
          className="text-red-600"
          onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
