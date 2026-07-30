function DashboardCard({
    icon,
    title,
    description,
    onClick,
}){

    return (

        <div
            onClick={onClick}
            className="
                bg-white
                rounded-xl
                shadow-md
                p-6
                cursor-pointer
                hover:shadow-xl
                hover:-translate-y-1
                transition    
            "
        >
            <div className="text-4xl mb-4">

                {icon}

            </div>

            <h2 className="text-xl font-semibold mb-2">

                {title}

            </h2>

            <p className="text-gray-500">

                {description}

            </p>

        </div>

    );

}

export default DashboardCard;