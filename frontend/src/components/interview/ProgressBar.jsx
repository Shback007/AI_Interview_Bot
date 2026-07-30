function ProgressBar({
    current,
    total,
}) {

    const percentage = (current / total) * 100;

    return (

        <div className="mb-8">

            <div className="flex justify-between mb-2 text-sm text-gray-500">

                <span>Progress</span>

                <span>{Math.round(percentage)}%</span>

            </div>

            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">

                <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{
                        width: `${percentage}%`,
                    }}
                />

            </div>

        </div>

    );

}

export default ProgressBar;