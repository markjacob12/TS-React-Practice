import { useState } from "react";
interface Todo {
  id: number;
  text: string;
  isDone: boolean;
}
const ToDoList = () => {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [textInput, setTextInput] = useState("");

  const handleForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: textInput.trim(),
      isDone: false,
    };

    setTodoList([...todoList, newTodo]);

    setTextInput("");
  };

  const handleDelete = (id: number) => {
    setTodoList(todoList.filter((todo) => todo.id !== id));
  };

  const completedTasks = todoList.filter((todo) => todo.isDone).length;

  const handleToggle = (id: number) => {
    setTodoList(
      todoList.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo,
      ),
    );
  };
  return (
    <>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-6">
          {/* Header */}
          <h1 className="text-2xl font-bold text-center mb-4">Todo List</h1>

          {/* Form */}
          <form onSubmit={handleForm} className="flex gap-2 mb-4">
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Add a task..."
              className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Add
            </button>
          </form>

          {/* Stats */}
          <div className="flex justify-between text-sm mb-4 text-gray-600">
            <span>Total: {todoList.length}</span>
            <span>Completed: {completedTasks}</span>
          </div>

          {/* List */}
          <ul className="space-y-2">
            {todoList.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg shadow-sm"
              >
                <label className="flex items-center gap-2 flex-1">
                  <input
                    type="checkbox"
                    checked={todo.isDone}
                    onChange={() => handleToggle(todo.id)}
                    className="w-4 h-4"
                  />

                  <span
                    className={`${
                      todo.isDone
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {todo.text}
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => handleDelete(todo.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default ToDoList;
