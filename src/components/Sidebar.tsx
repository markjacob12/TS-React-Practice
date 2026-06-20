import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation(); // Gagamitin natin ito para malaman kung anong page ang active

  return (
    <div className="flex flex-col w-64 h-screen bg-slate-900 text-slate-100 p-4 shadow-xl border-r border-slate-800">
      {/* Sidebar Header / Logo Section */}
      <div className="mb-8 px-2 py-4 border-b border-slate-800">
        <h1 className="text-xl font-bold tracking-wider text-blue-400 uppercase text-center">
          EduSphere
        </h1>
      </div>

      {/* Navigation Links */}
      <ul className="space-y-2 flex-1">
        {/* To Do List Link */}
        <li>
          <Link
            to="/"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              location.pathname === "/"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                : "hover:bg-slate-800 text-slate-400 hover:text-slate-100"
            }`}
          >
            <span>📝</span>
            <span>To Do List</span>
          </Link>
        </li>

        {/* Grade Calculator Link */}
        <li>
          <Link
            to="/GradeCalculator" /* Magandang practice na lagyan ng slash (/) sa unahan */
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              location.pathname === "/GradeCalculator"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                : "hover:bg-slate-800 text-slate-400 hover:text-slate-100"
            }`}
          >
            <span>📊</span>
            <span>Grade Calculator</span>
          </Link>
        </li>
        <li>
          <Link
            to="/ExpenseTracker "
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              location.pathname === "/ExpenseTracker "
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                : "hover:bg-slate-800 text-slate-400 hover:text-slate-100"
            }`}
          >
            <span>💰</span>
            <span>Expense Tracker</span>
          </Link>
        </li>
        <li>
          <Link
            to="/TaskMate"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              location.pathname === "/TaskMate"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                : "hover:bg-slate-800 text-slate-400 hover:text-slate-100"
            }`}
          >
            <span>👥</span>
            <span>Task Mate</span>
          </Link>
        </li>

        <li>
          <Link
            to="/ExamCountdown"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              location.pathname === "/ExamCountdown"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                : "hover:bg-slate-800 text-slate-400 hover:text-slate-100"
            }`}
          >
            <span>⏳</span>
            <span>Exam Countdown</span>
          </Link>
        </li>
      </ul>

      {/* Footer Section (Opsyonal, pangdagdag porma) */}
      <div className="pt-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        v1.0.0 © 2026
      </div>
    </div>
  );
};

export default Sidebar;
