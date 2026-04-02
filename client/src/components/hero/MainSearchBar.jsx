import { useState } from "react";

const MainSearchBar = () => {
  const [formData, setFormData] = useState({
    role: "",
    location: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("Form data submitted", formData);
  };

  return (
    <div className="z-50 mb-2 flex-row md:mt-10 md:left-30 lg:left-[400px] lg:bottom-80 md:m-5">
      <input
        type="text"
        name="role"
        placeholder="Search by role"
        className="p-2 focus:outline-none rounded-lg m-2"
        value={formData.role}
        onChange={handleInputChange}
      />
      <input
        type="text"
        name="location"
        placeholder="City, Province, Country"
        className="p-2 focus:outline-none ml-2 rounded-lg m-2"
        value={formData.location}
        onChange={handleInputChange}
      />
      <button
        className="bg-sky-950 text-white py-2 px-4 rounded-md m-2 hover:bg-white hover:text-sky-950"
        onClick={handleSubmit}
      >
        Submit
      </button>
    </div>
  );
};

export default MainSearchBar;
