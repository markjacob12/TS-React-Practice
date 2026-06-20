import { useState } from "react";

interface Expenses {
  title: string;
  amount: string;
  category: string;
  date: string;
}

const ExpenseTracker = () => {
  const [expenseList, setExpensesList] = useState<Expenses[]>([]);
  const [input, setInput] = useState<Expenses>({
    title: "",
    amount: "",
    category: "",
    date: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdd = () => {
    if (input.title === "" || input.amount === "" || input.category === "") {
      return;
    }
    setExpensesList((prev) => [...prev, input]);

    setInput({
      title: "",
      amount: "",
      category: "",
      date: "",
    });
  };

  const handleDelete = (index: number) => {
    const newArray = expenseList.filter((_iteam, i) => i !== index);
    setExpensesList(newArray);
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 selection:bg-indigo-500/20">
        {/* Main Card Container */}
        <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-gray-100 p-6 space-y-6">
          {/* Header Section */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 text-indigo-600 p-3 rounded-2xl text-xl">
                👛
              </div>
              <div className="text-left">
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                  Expense Tracker
                </h1>
                <p className="text-sm text-slate-400">
                  Track your expenses easily
                </p>
              </div>
            </div>
            <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 transition-colors">
              🌙
            </button>
          </div>

          {/* Total Expenses Card */}
          <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-5 flex justify-between items-center">
            <div className="text-left">
              <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
                Total Expenses
              </p>
              {/* Dito mo ipapasa ang computed dynamic total variable mo */}
              <h2 className="text-3xl font-extrabold text-slate-800">
                ₱{" "}
                {expenseList
                  .reduce((sum, iteam) => sum + Number(iteam.amount), 0)
                  .toFixed(2)}
              </h2>
            </div>
            <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md shadow-indigo-500/20">
              📈
            </div>
          </div>

          {/* Add New Expense Form Container */}
          <div className="border border-slate-100 rounded-2xl p-5 bg-white space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-800 mb-2 text-left">
              Add New Expense
            </h3>

            <div className="space-y-3">
              {/* Expense Name Input */}
              <div className="relative flex items-center">
                <span className="absolute left-4 text-slate-400 text-sm">
                  📋
                </span>
                <input
                  type="text"
                  name="title"
                  value={input.title}
                  onChange={handleChange}
                  placeholder="Enter expense name"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all placeholder-slate-400 text-slate-700"
                />
              </div>

              {/* Amount Input */}
              <div className="relative flex items-center">
                <span className="absolute left-4 font-semibold text-slate-400 text-sm">
                  ₱
                </span>
                <input
                  type="number"
                  placeholder="Enter amount"
                  name="amount"
                  value={input.amount}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all placeholder-slate-400 text-slate-700"
                />
              </div>

              {/* Category Select Input */}
              <div className="relative flex items-center">
                <span className="absolute left-4 text-slate-400 text-sm">
                  🏷️
                </span>
                <select
                  onChange={handleChange}
                  value={input.category}
                  name="category"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-700 appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Groceries">Groceries</option>
                  <option value="Entertainment">Entertainment</option>
                </select>
                <span className="absolute right-4 text-slate-400 text-xs pointer-events-none">
                  ▼
                </span>
              </div>
            </div>

            {/* Add Expense Button */}
            <button
              onClick={handleAdd}
              className="w-full py-3 bg-blue-600  text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex justify-center items-center gap-2 mt-2 cursor-pointer active:scale-[0.99]"
            >
              <span>+</span> Add Expense
            </button>
          </div>

          {/* Expenses List Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <h3 className="text-base font-bold text-slate-800">
                Expenses List
              </h3>
              <button className="text-slate-400 hover:text-slate-600 text-lg">
                📊
              </button>
            </div>

            {/* List Wrapper - Dito mo ipapasok ang .map() mo */}
            <div className="space-y-3 max-h-70 overflow-y-auto pr-1 custom-scrollbar">
              {expenseList.length === 0 ? (
                <p className="text-center text-slate-400 py-8 italic text-sm">
                  No expenses recorded yet.
                </p>
              ) : (
                expenseList.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3.5 bg-slate-50/60 border border-slate-100 hover:border-slate-200 rounded-2xl shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                  >
                    {/* KALIWA: Detalye ng Gastos (Kategorya, Pamagat, at Petsa) */}
                    <div className="flex items-center gap-3">
                      {/* Dynamic Indicator Icon depende sa Category */}
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-base bg-white border border-slate-100 shadow-sm">
                        {item.category === "Food" && "🍴"}
                        {item.category === "Transport" && "🚌"}
                        {item.category === "Groceries" && "🛒"}
                        {item.category === "Entertainment" && "🎮"}
                        {![
                          "Food",
                          "Transport",
                          "Groceries",
                          "Entertainment",
                        ].includes(item.category) && "💵"}
                      </div>

                      <div className="flex flex-col text-left">
                        <h3 className="text-sm font-bold text-slate-800 tracking-wide truncate max-w-35 md:max-w-50">
                          {item.title}
                        </h3>
                        <span className="text-[11px] text-slate-400 font-medium">
                          {item.date ||
                            new Date().toLocaleDateString("en-PH", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                        </span>
                      </div>
                    </div>

                    {/* KANAN: Presyo at Delete Button */}
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-sm text-slate-800">
                        ₱
                        {Number(item.amount).toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                        })}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleDelete(index)}
                        className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 p-2 rounded-xl transition-all duration-150 active:scale-90 cursor-pointer"
                        title="Delete Expense"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Footer Indicator */}
            <div className="text-center pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                No more expenses 😀
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpenseTracker;
