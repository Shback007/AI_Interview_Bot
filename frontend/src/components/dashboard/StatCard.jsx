function StatCard({ title, value}){

    return (

        <div className="bg-white rounded-xl shadow-md p-6 text-center">

            <h3 className="text-gray-500 text-sm font-medium mb-2">

                {title}

            </h3>

            <p className="text-3xl font-bold text-blue-600">

                {value}

            </p>

        </div>

    );

}

export default StatCard;