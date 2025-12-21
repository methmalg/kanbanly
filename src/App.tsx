import { useState } from "react";
import type { Status, Task } from "./types";

function App() {
  // Dummy data
  const [tasks] = useState<Task[]>([
    { id: "1", title: "Setup Project", status: "done" },
    { id: "2", title: "Learn Tailwind", status: "in-progress" },
    { id: "3", title: "Build Kanban Board", status: "todo" },
  ]);

  const getTasksByStatus = (status: Status) =>
    tasks.filter((task) => task.status === status);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-3xl font-bold text-center mb-10">Kanbanly 📋</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Column title="To Do" status="todo" tasks={getTasksByStatus("todo")} />
        <Column
          title="In Progress"
          status="in-progress"
          tasks={getTasksByStatus("in-progress")}
        />
        <Column title="Done" status="done" tasks={getTasksByStatus("done")} />
      </div>
    </div>
  );
}

function Column({
  title,
  tasks,
}: {
  title: string;
  status: Status;
  tasks: Task[];
}) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl font-semibold mb-4 uppercase tracking-wide border-b border-gray-700 pb-2">
        {title} ({tasks.length})
      </h2>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-gray-700 p-3 rounded shadow hover:bg-gray-600 cursor-pointer"
          >
            {task.title}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
