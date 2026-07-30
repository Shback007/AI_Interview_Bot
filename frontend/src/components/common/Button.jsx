function Button({
    text,
    onClick,
    type = "button",
    disabled = false,
    fullWidth = true,

    variant = "primary",

    icon = null,

    iconPosition = "left",
}) {

    const variants = {

        primary:
            "bg-blue-600 hover:bg-blue-700 text-white",

        outline:
            "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100",

        danger:
            "bg-red-600 hover:bg-red-700 text-white",

        success:
            "bg-green-600 hover:bg-green-700 text-white",

    };

    return (

        <button

            type={type}

            onClick={onClick}

            disabled={disabled}

            className={`
                ${fullWidth ? "w-full" : ""}

                flex
                items-center
                justify-center
                gap-2

                py-3
                px-6

                rounded-lg

                font-semibold

                transition
                duration-300

                disabled:bg-gray-400
                disabled:text-white
                disabled:cursor-not-allowed

                ${variants[variant]}
            `}

        >

            {icon && iconPosition === "left" && icon}

            <span>{text}</span>

            {icon && iconPosition === "right" && icon}

        </button>

    );

}

export default Button;