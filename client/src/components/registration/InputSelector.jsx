import { useState } from "react";

const JobInput = ({ name, fieldLabel }) => {
  const [selection, setSelection] = useState("Selection"); // Default to "Selection"

  const handleSelectChange = (event) => {
    setSelection(event.target.value);
  };

  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block text-sm mb-3 uppercase tracking-wide max-h-1.5"
      >
        {fieldLabel || name}
      </label>
      <select
        value={selection}
        onChange={handleSelectChange}
        className="w-full py-1 px-3 mt-2 rounded-md bg-sky-100 border-2 border-sky-950 text-sky-950"
      >
        <option value="Selection" disabled>
          What are you looking to do:
        </option>{" "}
        {/* Made it disabled */}
        <option value="Job Searching">Find a job</option>
        <option value="Hiring">Hire people</option>
      </select>
    </div>
  );
};

export default JobInput;
