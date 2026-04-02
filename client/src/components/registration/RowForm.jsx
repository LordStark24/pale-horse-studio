const RowForm = ({
  type,
  name,
  fieldLabel,
  placeHolderText,
  value,
  onChange,
  onKeyDown,
  className,
}) => {
  return (
    <div className={`mb-4 w-full ${className}`}>
      <label
        htmlFor={name} // Use `name` to match the input's `id`
        className="block text-sm mb-3 uppercase max-h-1.5"
      >
        {fieldLabel || name}{" "}
        {/* Display the fieldLabel if provided, else fallback to name */}
      </label>
      <input
        type={type}
        id={name} // Ensure the `id` matches the label's `htmlFor`
        name={name}
        className="w-full py-1 px-2 mt-1 rounded-md bg-sky-100 border-2 border-sky-950 text-sky-950"
        placeholder={placeHolderText}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        required
      />
    </div>
  );
};

export default RowForm;
