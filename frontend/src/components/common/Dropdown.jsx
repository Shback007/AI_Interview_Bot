function Dropdown({
    label,
    value,
    onChange,
    options,
    disabled = false,
}) {
    return (
        <div className="mb-5">
            <label className="block mb-2 font-medium text-gray-700">
                {label}
            </label>

            <select
                value={value}
                onChange={onChange}
                disabled={disabled}
                className="w-full rounded-lg border border-gray-300 p-3 disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}
export default Dropdown;