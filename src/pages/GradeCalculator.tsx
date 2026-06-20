import { useState } from "react";
interface GradeInputState {
  mathematics: string;
  english: string;
  science: string;
  filipino: string;
  aralingPanlipunan: string;
  mapeh: string;
  tle: string;
}

interface SavedRecord {
  average: number;
}
const GradeCalculator = () => {
  const [gradeInput, setGradeInput] = useState<GradeInputState>({
    mathematics: "",
    english: "",
    science: "",
    filipino: "",
    aralingPanlipunan: "",
    mapeh: "",
    tle: "",
  });
  const [records, setRecords] = useState<SavedRecord[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setGradeInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      gradeInput.mathematics === "" ||
      gradeInput.english === "" ||
      gradeInput.science === "" ||
      gradeInput.filipino === "" ||
      gradeInput.aralingPanlipunan === "" ||
      gradeInput.mapeh === "" ||
      gradeInput.tle === ""
    ) {
      return; // Hihinto rito ang code at HINDI mag-a-add
    }
    const totalGrade =
      Number(gradeInput.mathematics) +
      Number(gradeInput.english) +
      Number(gradeInput.science) +
      Number(gradeInput.filipino) +
      Number(gradeInput.aralingPanlipunan) +
      Number(gradeInput.mapeh) +
      Number(gradeInput.tle);

    const currentAvg = totalGrade / 7;

    const newRecord: SavedRecord = {
      average: currentAvg,
    };

    if (currentAvg >= 98 && currentAvg <= 100) {
      alert("Highest Honor");
    } else if (currentAvg >= 95) {
      alert("With Highest Honor");
    } else if (currentAvg > 90) {
      alert("Honor");
    } else if (currentAvg >= 75) {
      alert("Passed");
    } else {
      alert("Failed");
    }

    setRecords((prev) => [...prev, newRecord]);
    setGradeInput({
      mathematics: "",
      english: "",
      science: "",
      filipino: "",
      aralingPanlipunan: "",
      mapeh: "",
      tle: "",
    });
  };

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
        {/* 1. Ginawang <form> ang container at nilagyan ng onSubmit */}
        <form
          onSubmit={handleAdd}
          className="w-full max-w-3xl p-6 border rounded-xl shadow-md bg-white "
        >
          <h2 className="text-xl font-bold text-gray-800 text-center mb-4">
            Student Grade Form
          </h2>

          {/* Scrollable Area para sa mga Inputs */}
          <div className="max-h-112.5 overflow-y-auto pr-2 mb-6 space-y-4">
            <hr className="border-gray-200 my-2" />
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Grades per Subject
            </p>

            {/* Subjects Grid (Two Columns) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mathematics:
                </label>
                <input
                  type="text" // Mas mainam kung 'number' kesa 'text' para sa grades
                  name="mathematics" // Inayos: Mula science ginawang mathematics
                  min="50"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Grade..."
                  value={gradeInput.mathematics} // Inayos: Itinugma sa math state
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  English:
                </label>
                <input
                  type="text"
                  name="english"
                  min="50"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Grade..."
                  value={gradeInput.english}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Science:
                </label>
                <input
                  type="text"
                  name="science"
                  min="50"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Eenter Grade..."
                  value={gradeInput.science}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Filipino:
                </label>
                <input
                  type="text"
                  name="filipino"
                  min="50"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Grade..."
                  value={gradeInput.filipino}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Araling Panlipunan:
                </label>
                <input
                  type="text"
                  name="aralingPanlipunan"
                  min="50"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Grade..."
                  value={gradeInput.aralingPanlipunan}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  MAPEH:
                </label>
                <input
                  type="text"
                  name="mapeh"
                  min="50"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Grade..."
                  value={gradeInput.mapeh}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  TLE:
                </label>
                <input
                  type="text"
                  name="tle"
                  min="50"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Grade..."
                  value={gradeInput.tle}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg mb-6 border border-blue-100">
            {records.length === 0 ? (
              <p className="text-center">0</p>
            ) : (
              records.map((iteam, index) => (
                <div
                  key={index}
                  className="text-sm font-bold text-blue-700 bg-white px-2.5 p-2.5 rounded-md border shadow-sm "
                >
                  <h1 className="text-center">
                    Average:{iteam.average.toFixed(2)}
                  </h1>
                </div>
              ))
            )}
          </div>
          {/* 2. Button na may type="submit" para trigger ng form submission */}
          <button
            type="submit"
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md shadow transition-colors"
          >
            Submit Grades
          </button>
        </form>
      </div>
    </>
  );
};

export default GradeCalculator;
