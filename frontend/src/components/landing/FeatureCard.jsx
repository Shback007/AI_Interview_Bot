function FeatureCard({

    icon,

    title,

    description,

}) {

    return (

        <div className="bg-white rounded-xl shadow-md p-6 text-center">

            <div className="text-5xl mb-4">

                {icon}

            </div>

            <h3 className="text-xl font-semibold mb-3">

                {title}

            </h3>

            <p className="text-gray-500">

                {description}

            </p>

        </div>

    );

}

export default FeatureCard;