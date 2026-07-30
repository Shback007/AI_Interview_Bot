function StepCard({

    number,

    title,

    description,

}) {

    return (

        <div className="text-center">

            <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto text-xl font-bold mb-4">

                {number}

            </div>

            <h3 className="text-xl font-semibold mb-2">

                {title}

            </h3>

            <p className="text-gray-500">

                {description}

            </p>

        </div>

    );

}

export default StepCard;