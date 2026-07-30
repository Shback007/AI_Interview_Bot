import {
    CircleCheckBig,
    CircleX,
    TriangleAlert,
} from "lucide-react";

function RecommendationBadge({

    recommendation,

}) {

    let bgColor = "";

    let textColor = "";

    let Icon = TriangleAlert;

    switch (recommendation.toLowerCase()) {

        case "hire":

            bgColor = "bg-green-100";

            textColor = "text-green-700";

            Icon = CircleCheckBig;

            break;

        case "no hire":

            bgColor = "bg-red-100";

            textColor = "text-red-700";

            Icon = CircleX;

            break;

        default:

            bgColor = "bg-yellow-100";

            textColor = "text-yellow-700";

            Icon = TriangleAlert;

    }

    return (

        <div
            className={`

                inline-flex

                items-center

                gap-2

                px-5

                py-3

                rounded-full

                ${bgColor}

                ${textColor}

            `}
        >

            <Icon size={20} />

            <span className="font-semibold">

                {recommendation}

            </span>

        </div>

    );

}

export default RecommendationBadge;