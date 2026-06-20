import { useState } from "react";

interface Exam {
  id: number;
  subjectName: string;
  examDate: string;
}
const ExamCountdown = () => {
  const [examList, setExamList] = useState<Exam[]>([]);
  const [countDownInput, setInputCountDownInput] = useState({
    subjectName: "",
    examDate: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const { name, value } = e.target;
    setInputCountDownInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdd = () => {
    const newCountDown: Exam = {
      id: Date.now(),
      subjectName: countDownInput.subjectName,
      examDate: countDownInput.examDate,
    };
    if (!countDownInput.subjectName || !countDownInput.examDate) {
      return;
    }
    setExamList((prev) => [...prev, newCountDown]);
    setInputCountDownInput({
      subjectName: "",
      examDate: "",
    });
  };
  return (
    <>
      <div className="flex items-center h-200">
        <div className="max-w-4xl p-6 space-y-8 bg-slate-50 rounded-2xl border border-slate-100 mx-auto">
          {/* 1. HEADER SECTION */}
          <div className="text-left">
            <h2 className="text-xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
              <span>📅</span> Exam Countdown Alert
            </h2>
            <p className="text-xs text-slate-500">
              Huwag mahuli sa klase. I-track ang mga natitirang araw bago ang
              iyong mga pagsusulit.
            </p>
          </div>

          {/* 2. INPUT FORM PANEL */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            {/* Subject Name Input */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Subject Name
              </label>
              <input
                type="text"
                name="subjectName"
                onChange={handleChange}
                value={countDownInput.subjectName}
                placeholder="e.g., Advanced Mathematics"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {/* Exam Date Input */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Exam Date
              </label>
              <input
                type="date"
                name="examDate"
                onChange={handleChange}
                value={countDownInput.examDate}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors text-slate-500"
              />
            </div>

            {/* Add Button */}
            <button
              onClick={handleAdd}
              className="w-full bg-blue-600 text-white font-semibold text-sm py-2.5 px-4 rounded-lg shadow-sm shadow-indigo-100 transition-all active:scale-[0.98]"
            >
              + Add Countdown
            </button>
          </div>

          {/* 3. COUNTDOWN CARDS GRID (BLANGKO - Dito mo ilalagay ang .map() mamaya) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Pansamantalang placeholder kapag walang laman ang listahan */}
            {examList.length > 0 ? (
              examList.map((m) => {
                // 🧠 MATH LOGIC PARA SA DAYS LEFT:
                const examDataObj = new Date(m.examDate);
                const today = new Date();

                // I-set sa 00:00:00 ang oras para saktong araw ang makuha sa bawas
                examDataObj.setHours(0, 0, 0, 0);
                today.setHours(0, 0, 0, 0);

                const differentInMs = examDataObj.getTime() - today.getTime();
                const daysLeft = Math.ceil(
                  differentInMs / (1000 * 60 * 60 * 24),
                );

                let borderClass = "border-l-4 border-emerald-500 bg-white";
                let badgeClass = "bg-emerald-100 text-emerald-700";
                let statusText = "Safe ⏳";
                let numberClass = "text-emerald-600";
                let labelText = daysLeft === 1 ? "Day Left" : "Days Left";

                if (daysLeft < 0) {
                  borderClass =
                    "border-l-4 border-slate-300 bg-slate-50/70 opacity-75";
                  badgeClass = "bg-slate-200 text-slate-600";
                  statusText = "Done 🏁";
                  numberClass = "text-slate-400";
                } else if (daysLeft === 0) {
                  borderClass =
                    "border-l-4 border-red-500 bg-gradient-to-r from-red-50/30 to-transparent";
                  badgeClass = "bg-red-100 text-red-700 animate-pulse";
                  statusText = "Urgent 🚨";
                  numberClass = "text-red-600 animate-bounce";
                } else if (daysLeft <= 3) {
                  borderClass = "border-l-4 border-amber-500 bg-white";
                  badgeClass = "bg-amber-100 text-amber-700";
                  statusText = "Reviewing ⚠️";
                  numberClass = "text-amber-600";
                }

                // 📝 FORMATTING NG DATE PARA MAGANDANG TINGNAN (e.g., June 22, 2026)
                const formattedDate = new Date(m.examDate).toLocaleDateString(
                  "en-US",
                  {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  },
                );

                return (
                  <div
                    key={m.id}
                    className={`p-4 rounded-r-xl rounded-l-md shadow-sm border border-slate-100 flex justify-between items-center transition-all hover:shadow-md ${borderClass}`}
                  >
                    {/* KALIWANG BAHAGI: Detalye ng Exam */}
                    <div className="text-left space-y-1.5">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${badgeClass}`}
                      >
                        {statusText}
                      </span>
                      <h3
                        className={`text-sm font-bold tracking-tight text-slate-800 ${daysLeft < 0 ? "line-through text-slate-400" : ""}`}
                      >
                        {m.subjectName}
                      </h3>
                      <p className="text-xs text-slate-400 font-medium">
                        Schedule: {formattedDate}
                      </p>
                    </div>

                    {/* KANANG BAHAGI: Ang Malaking Countdown Number */}
                    <div className="text-right min-w-17.5">
                      {daysLeft < 0 ? (
                        <>
                          <span
                            className={`text-xl font-bold block ${numberClass}`}
                          >
                            ✓
                          </span>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                            Finished
                          </span>
                        </>
                      ) : daysLeft === 0 ? (
                        <>
                          <span
                            className={`text-2xl font-black block ${numberClass}`}
                          >
                            0
                          </span>
                          <span className="text-[9px] font-bold text-red-500 uppercase tracking-wider">
                            Exam Day!
                          </span>
                        </>
                      ) : (
                        <>
                          <span
                            className={`text-2xl font-black block tracking-tight ${numberClass}`}
                          >
                            {daysLeft}
                          </span>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                            {labelText}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ); // 🌟 Dapat may laman at nakasara ang return
              }) // 🌟 DITO KA NAGKULANG KANINA (Pansara ng .map)
            ) : (
              <div className="col-span-full bg-white border border-dashed border-slate-200 p-8 rounded-xl text-center">
                <p className="text-sm text-slate-400 italic">
                  No exam countdowns added yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ExamCountdown;
