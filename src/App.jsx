import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const App = () => {
  return (
    <TodoProvider>
      <div className="max-w-md mx-auto mt-10 p-5 bg-gray-100 rounded shadow">
        <h1 className="text-3xl font-bold mb-5 text-center">Todo List</h1>
        <TodoForm />
        <TodoList />
      </div>
    </TodoProvider>
  );
};

export default App;
