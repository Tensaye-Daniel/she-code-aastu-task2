import TaskCard from "./TaskCard";

function App() {
  return (
    <div>
      <h1>My Tasks Two</h1>

      <TaskCard title="Study React" dueDate="March 5" />
      <TaskCard title="Finish Homework" dueDate="March 6" />
      <TaskCard title="Practice Coding" dueDate="March 7" />

    </div>
  );
}

export default App;