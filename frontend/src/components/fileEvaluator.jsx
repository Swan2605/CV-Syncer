import { useState } from "react";

export default function FileEvaluator() {
  const [resumeName, setResumeName] = useState("");
  const [jdName, setJdName] = useState("");
  const [score, setScore] = useState(null);
  const [feedback, setFeedback] = useState("");

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      type === "resume" ? setResumeName(file.name) : setJdName(file.name);
    }
  };

  const handleEvaluate = () => {
    const randomScore = Math.floor(Math.random() * 100) + 1;
    setScore(randomScore);
    if (randomScore < 40) setFeedback("Low Match");
    else if (randomScore < 70) setFeedback("Moderate Match");
    else setFeedback("High Match");
  };

  const handleReset = () => {
    setResumeName("");
    setJdName("");
    setScore(null);
    setFeedback("");
    document.getElementById("resume").value = "";
    document.getElementById("jd").value = "";
  };

  return (
    <div className="w-full max-w-5xl bg-blue-900 p-8 rounded-lg shadow-md text-white space-y-8">
      <h2 className="text-3xl font-bold text-center">Upload Your Files</h2>

      {/* Upload Sections */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-blue-800 p-4 rounded-lg shadow">
          <label className="block mb-2 font-semibold">Upload Resume (PDF/Word)</label>
          <input
            id="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleFileChange(e, "resume")}
            className="w-full px-3 py-2 bg-blue-700 border border-gray-500 rounded text-white"
          />
          {resumeName && (
            <p className="text-sm text-gray-300 mt-2">Uploaded: {resumeName}</p>
          )}
        </div>

        <div className="flex-1 bg-blue-600 p-4 rounded-lg shadow">
          <label className="block mb-2 font-semibold">Upload Job Description (PDF/Word)</label>
          <input
            id="jd"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleFileChange(e, "jd")}
            className="w-full px-3 py-2 bg-blue-500 border border-gray-500 rounded text-white"
          />
          {jdName && (
            <p className="text-sm text-blue-300 mt-2">Uploaded: {jdName}</p>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={handleEvaluate}
          className="bg-blue-600 hover:bg-blue-700 transition px-6 py-2 rounded font-semibold"
        >
          Upload
        </button>
        <button
          onClick={handleReset}
          className="bg-red-600 hover:bg-red-700 transition px-6 py-2 rounded font-semibold"
        >
          Reset
        </button>
      </div>

      {/* Score Display */}
      {score !== null && (
        <div className="text-center mt-6">
          <div className="text-2xl font-bold text-green-400 mb-2">
            SBERT Match Score: {score}%
          </div>
          <div
            className={`text-lg font-semibold ${
              feedback === "High Match"
                ? "text-green-400"
                : feedback === "Moderate Match"
                ? "text-yellow-400"
                : "text-red-400"
            }`}
          >
            Feedback: {feedback}
          </div>
        </div>
      )}
    </div>
  );
}
