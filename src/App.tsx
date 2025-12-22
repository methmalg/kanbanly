import { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Status, Task } from "./types";

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("kanban-tasks", []);
  const [inputValue, setInputValue] = useState("");

  const addTask = () => {
    if (!inputValue.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: inputValue,
      status: "todo",
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
  };

  const moveTask = (id: string, newStatus: Status) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  const getTasksByStatus = (status: Status) =>
    tasks.filter((task) => task.status === status);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-3xl font-bold text-center mb-10">Kanbanly 📋</h1>

      <div className="flex justify-center gap-2 mb-10">
        <input
          className="bg-gray-800 border border-gray-700 p-2 rounded w-64 focus:outline-none focus:border-blue-500"
          placeholder="New task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          onClick={addTask}
          className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded font-bold"
        >
          Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Column
          title="To Do"
          status="todo"
          tasks={getTasksByStatus("todo")}
          onMove={moveTask}
        />
        <Column
          title="In Progress"
          status="in-progress"
          tasks={getTasksByStatus("in-progress")}
          onMove={moveTask}
        />
        <Column
          title="Done"
          status="done"
          tasks={getTasksByStatus("done")}
          onMove={moveTask}
        />
      </div>
    </div>
  );
}

function Column({
  title,
  status,
  tasks,
  onMove,
}: {
  title: string;
  status: Status;
  tasks: Task[];
  onMove: (id: string, s: Status) => void;
}) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
        {title}
      </h2>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="bg-gray-700 p-3 rounded shadow group">
            <p className="mb-2">{task.title}</p>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {status !== "todo" && (
                <button
                  onClick={() => onMove(task.id, "todo")}
                  className="text-xs bg-gray-600 px-2 py-1 rounded"
                >
                  To Do
                </button>
              )}
              {status !== "in-progress" && (
                <button
                  onClick={() => onMove(task.id, "in-progress")}
                  className="text-xs bg-blue-900 px-2 py-1 rounded"
                >
                  In Progress
                </button>
              )}
              {status !== "done" && (
                <button
                  onClick={() => onMove(task.id, "done")}
                  className="text-xs bg-green-900 px-2 py-1 rounded"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
