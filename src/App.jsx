import React from "react";
import Routes from "./Routes";
import { TasksProvider } from "./contexts/TasksContext";

function App() {
  return (
    <TasksProvider>
      <Routes />
    </TasksProvider>
  );
}

export default App;
