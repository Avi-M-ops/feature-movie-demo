import { useState } from "react";

export default function PersonalityForm({ onSubmit }) {
  const [answers, setAnswers] = useState({ excitement: "", social: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trait =
      answers.excitement === "Yes" || answers.social === "Yes"
        ? "COMEDY"
        : "HORROR";
    onSubmit(trait);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-800 p-6 rounded-xl shadow-lg w-96"
    >
      <h2 className="text-xl mb-4 font-semibold text-center">
        Personality Check
      </h2>

      <label className="block mb-2">Do you enjoy surprises?</label>
      <select
        className="w-full mb-4 p-2 bg-gray-700 rounded"
        onChange={(e) => setAnswers({ ...answers, excitement: e.target.value })}
      >
        <option value="">Select</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <label className="block mb-2">Do you like social gatherings?</label>
      <select
        className="w-full mb-4 p-2 bg-gray-700 rounded"
        onChange={(e) => setAnswers({ ...answers, social: e.target.value })}
      >
        <option value="">Select</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 p-2 w-full rounded-md"
      >
        Submit
      </button>
    </form>
  );
}