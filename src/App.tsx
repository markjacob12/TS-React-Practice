import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ToDoList from "./pages/ToDoList";
import GradeCalculator from "./pages/GradeCalculator";
import ExpenseTracker from "./pages/ExpenseTracker";
import TaskMate from "./pages/TaskMate";
import ExamCountdown from "./pages/ExamCountdown";

function App() {
  return (
    <>
      <div className="flex h-screen">
        <Sidebar />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<ToDoList />} />
            <Route path="/GradeCalculator" element={<GradeCalculator />} />
            <Route path="/ExpenseTracker" element={<ExpenseTracker />} />
            <Route path="/TaskMate" element={<TaskMate />} />
            <Route path="/ExamCountdown" element={<ExamCountdown />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
