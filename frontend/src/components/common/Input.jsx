function Input({
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    required = false,
    disabled = false,
}) {
    return (
        <div className="mb-5">
            <label className="block mb-2 text-sm font-medium text-gray-700">
                {label}
            </label>

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
        </div>
    );
}

export default Input;