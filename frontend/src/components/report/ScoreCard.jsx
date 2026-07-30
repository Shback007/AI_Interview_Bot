function ScoreCard({

    title,

    score,

}) {

    return (

        <div className="bg-white rounded-xl shadow-md p-5">

            <h3 className="text-gray-500 text-sm font-medium">

                {title}

            </h3>

            <p className="mt-2 text-3xl font-bold text-blue-600">

                {score}

            </p>

            <div className="mt-4 w-full h-3 bg-gray-200 rounded-full">

                <div
                    className="h-3 rounded-full bg-blue-600 transition-all duration-500"
                    style={{
                        width: `${score}%`,
                    }}
                />

            </div>

        </div>

    );

}

export default ScoreCard;