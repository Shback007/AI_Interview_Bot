function EmptyState({
    title,
    message,
}) {

    return (

        <div className="bg-white rounded-xl shadow-md p-10 text-center">

            <h2 className="text-2xl font-semibold mb-3">

                {title}

            </h2>

            <p className="text-gray-500">

                {message}

            </p>

        </div>

    );

}

export default EmptyState;