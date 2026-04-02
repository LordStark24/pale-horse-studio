// PasswordRules.js
import React from "react";

const PasswordRules = ({ password }) => {
  const rules = [
    { regex: /.{8,}/, message: "At least 8 characters" },
    { regex: /[A-Z]/, message: "At least one uppercase letter" },
    { regex: /[a-z]/, message: "At least one lowercase letter" },
    { regex: /\d/, message: "At least one number" },
    {
      regex: /[@$!%*?&]/,
      message: "One of these special characters @$!%*?&",
    },
  ];

  return (
    <div className="">
      <h3 className="">Password must have:</h3>
      <ul className="list-disc pl-5 mb-4">
        {rules.map((rule, index) => (
          <li
            key={index}
            className={`${
              rule.regex.test(password) ? "text-black" : "text-white"
            } text-md -mb-4 hover:bg-transparent hover:text-inherit`}
          >
            {rule.message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PasswordRules;
