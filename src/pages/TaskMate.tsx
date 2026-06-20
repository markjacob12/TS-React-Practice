import React, { useState } from "react";

interface Member {
  id: number;
  name: string;
  ratings: string;
}

interface GroupTask {
  id: number;
  taskTitle: string;
  assignedToId: string;
  isCompleted: boolean;
}
const TaskMate = () => {
  const [member, setMember] = useState<Member[]>([]);
  const [groupTask, setGroupTask] = useState<GroupTask[]>([]);
  const [taskInput, setTaskInput] = useState({
    name: "",
    taskTitle: "",
    taskDescirption: "",
    assignedToId: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    e.preventDefault();
    const { name, value } = e.target;

    setTaskInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdd = () => {
    const newMember: Member = {
      id: Date.now(),
      name: taskInput.name,
      ratings: "0",
    };

    if (taskInput.name === "") {
      return;
    }

    setMember((prev) => [...prev, newMember]);
    setTaskInput({
      name: "",
      taskTitle: "",
      taskDescirption: "",
      assignedToId: "",
    });
  };

  const handleAddTask = () => {
    const newTask: GroupTask = {
      id: Date.now(),
      taskTitle: taskInput.taskTitle,
      assignedToId: taskInput.assignedToId,
      isCompleted: false,
    };

    if (
      taskInput.taskTitle === "" ||
      taskInput.taskDescirption === "" ||
      taskInput.assignedToId === ""
    ) {
      return;
    }

    setGroupTask((prev) => [...prev, newTask]);
    setTaskInput({
      name: "",
      taskTitle: "",
      taskDescirption: "",
      assignedToId: "",
    });
  };

  const handleRateMember = (memberId: number, newRating: number) => {
    setMember((prev) =>
      prev.map((m) =>
        m.id === memberId
          ? { ...m, ratings: newRating.toString() } // uupdate-in lang ang napiling member
          : m,
      ),
    );
  };

  const handleToggleTask = (id: number) => {
    setGroupTask((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, isCompleted: !g.isCompleted } : g,
      ),
    );
  };

  const percentage = groupTask.filter((g) => g.isCompleted === true).length;

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 selection:bg-indigo-500/20">
      {/* Main Container */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl border border-gray-100 p-8 space-y-6">
        {/* HEADER SECTION */}
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 text-white p-3.5 rounded-2xl text-2xl shadow-md shadow-indigo-600/20">
            🤝
          </div>
          <div className="text-left">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              Group Project Member Evaluator & Task Assigner
            </h1>
            <p className="text-sm text-slate-400">
              Track your group collaboration
            </p>
          </div>
        </div>

        {/* TWO-COLUMN GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* ========================================================= */}
          {/* STEP 1: DEFINE YOUR GROUP MEMBERS & TASKS (KALIWANG PANEL) */}
          {/* ========================================================= */}
          <div className="border border-slate-100 bg-slate-50/30 rounded-2xl p-6 space-y-6 shadow-sm">
            {/* 1. Input Form para sa Miyembro */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-slate-800 text-left">
                1. Group Project setup.
              </h2>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-slate-400 text-sm">
                  👤
                </span>
                <input
                  type="text"
                  name="name"
                  onChange={handleChange}
                  value={taskInput.name}
                  placeholder="Enter member name"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder-slate-400 text-slate-700"
                />
              </div>
              <button
                onClick={handleAdd}
                className="w-full py-3 bg-blue-600 text-white font-semibold text-sm rounded-xl shadow-md shadow-indigo-600/10 transition-all cursor-pointer"
              >
                + Add Member
              </button>
            </div>

            {/* 2. Listahan at Rating ng Miyembro */}
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-800 text-left">
                2. Members & Evaluation
              </h2>

              {/* DITO MO ILALAGAY ANG .map() NG MEMBERS MO */}
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {member.map((m) => (
                    /* TAMA: Ang bawat item ay may 'key' gamit ang id */
                    <div
                      key={m.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border border-slate-100 rounded-xl shadow-sm gap-3"
                    >
                      {/* Kaliwang bahagi: Avatar at Pangalan */}
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-sm font-semibold text-slate-600">
                          {/* BONUS: Kukuha ng unang letra ng pangalan para sa avatar */}
                          {m.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="text-left">
                          <h3 className="text-sm font-bold text-slate-800">
                            {m.name}
                          </h3>
                          <p className="text-[11px] text-indigo-500 font-semibold">
                            {percentage}% Task Done
                          </p>
                        </div>
                      </div>

                      {/* Kanang bahagi: Ang Rating Section */}
                      <div className="flex gap-1 text-sm cursor-pointer">
                        {[1, 2, 3, 4, 5].map((starNumber) => {
                          // Tinitingnan natin kung active o dapat may kulay ang star na ito
                          const isActive = starNumber <= Number(m.ratings);
                          return (
                            <span
                              key={starNumber}
                              onClick={() => handleRateMember(m.id, starNumber)}
                              className={`transition-colors duration-150 text-lg ${
                                isActive ? "text-amber-400" : "text-slate-300"
                              }`}
                            >
                              {isActive ? "★" : "☆"}
                            </span>
                          );
                        })}
                        {/* HANAPIN ITONG LINYA SA TABI NG MGA STARS: */}
                        <span className="text-xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-100">
                          {m.ratings}/5
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* CONDITIONAL RENDER: Kapag walang laman ang array, ipakita ito */}
                  {member.length === 0 && (
                    <p className="text-xs text-slate-400 text-center py-4 italic">
                      No members added yet.
                    </p>
                  )}
                </div>
                <p className="text-xs text-slate-400 text-center py-4 italic">
                  No members added yet.
                </p>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* STEP 2: ASSIGN & MONITOR TASKS (KANANG PANEL)             */}
          {/* ========================================================= */}
          <div className="border border-slate-100 bg-slate-50/30 rounded-2xl p-6 space-y-6 shadow-sm">
            {/* 4. Task Creation Form */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-slate-800 text-left">
                4. Task Creation
              </h2>
              <input
                type="text"
                name="taskTitle"
                onChange={handleChange}
                value={taskInput.taskTitle}
                placeholder="Task Title"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder-slate-400 text-slate-700"
              />
              <input
                type="text"
                name="taskDescirption"
                onChange={handleChange}
                value={taskInput.taskDescirption}
                placeholder="Task Description"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder-slate-400 text-slate-700"
              />

              {/* Member Selection Dropdown */}
              <div className="relative flex items-center">
                <span className="absolute left-4 text-slate-400 text-sm ">
                  👥
                </span>
                <select
                  name="assignedToId"
                  onChange={handleChange}
                  value={taskInput.assignedToId}
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-all text-slate-700 appearance-none cursor-pointer"
                >
                  <option value="">Select Member</option>

                  {/* TAMA: Diretso sa <option> at ginamit ang m.id bilang value */}
                  {member.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
                <span className="absolute right-4 text-slate-400 text-xs pointer-events-none">
                  ▼
                </span>
              </div>

              <button
                onClick={handleAddTask}
                className="w-full py-3 bg-blue-600 text-white font-semibold text-sm rounded-xl shadow-md shadow-indigo-600/10 transition-all cursor-pointer"
              >
                + Assign Task
              </button>
            </div>

            {/* 5. Assign & Status Table / List */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-slate-800 text-left">
                5. Assign & status
              </h2>

              {/* Table Wrapper */}
              <div className="overflow-x-auto bg-white border border-slate-100 rounded-xl shadow-sm">
                <table className="w-full min-w-125 text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-semibold text-xs uppercase tracking-wider">
                      <th className="p-3.5 w-16 text-center">Status</th>
                      <th className="p-3.5">Task Title</th>
                      <th className="p-3.5">Assigned To</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {/* 1. Kung may laman ang groupTask, i-render ang mga rows */}
                    {groupTask.length > 0 ? (
                      groupTask.map((g) => {
                        const assignedMember = member.find(
                          (m) => m.id === Number(g.assignedToId),
                        );

                        return (
                          <tr
                            key={g.id}
                            className="hover:bg-slate-50/50 transition-colors"
                          >
                            {/* Ginawang text-center para tapat sa header */}
                            <td className="p-3.5 text-center">
                              <input
                                type="checkbox"
                                checked={g.isCompleted}
                                onChange={() => handleToggleTask(g.id)}
                                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                              />
                            </td>

                            <td
                              className={`p-3.5 font-medium transition-all ${
                                g.isCompleted
                                  ? "line-through text-slate-400 italic"
                                  : "text-slate-900"
                              }`}
                            >
                              {g.taskTitle}
                            </td>

                            {/* Dinagdagan ng p-3.5 para may spacing */}

                            <td className="p-3.5">
                              {assignedMember ? (
                                <span className="text-slate-700">
                                  {assignedMember.name}
                                </span>
                              ) : (
                                <span className="text-slate-400 italic">
                                  Unassigned
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      /* 2. Kung WALANG laman, tsaka lang lalabas 'to */
                      <tr>
                        <td
                          colSpan={3}
                          className="p-8 text-center text-sm text-slate-400 italic"
                        >
                          No tasks assigned yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskMate;
