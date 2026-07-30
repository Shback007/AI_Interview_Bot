
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import Navbar from "../components/common/Navbar";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import HistoryCard from "../components/history/HistoryCard";

    import useHistory from "../hooks/useHistory";


function History() {

    const navigate = useNavigate();

    const {
        history,
        loading,
        error,
    } = useHistory();

    if (loading) {

        return (

            <>
                <Navbar />

                <div className="min-h-screen flex justify-center items-center">

                    <p className="text-lg text-gray-500">

                        Loading Interview History...

                    </p>

                </div>

            </>

        );

    }

    if (error) {

        return (

            <>
                <Navbar />

                <div className="min-h-screen flex justify-center items-center">

                    <div className="bg-red-100 border border-red-300 rounded-lg p-5 text-red-700">

                        {error}

                    </div>

                </div>

            </>

        );

    }

    return (

        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 py-10">

                <div className="max-w-6xl mx-auto px-4">

                    <Button
                        text="Back to Dashboard"
                        icon={<ArrowLeft size={18} />}
                        iconPosition="left"
                        variant="outline"
                        fullWidth={false}
                        onClick={() => navigate("/dashboard")}
                    />

                    <h1 className="text-4xl font-bold mt-6 mb-8">

                        Interview History

                    </h1>

                    {

                        history.length === 0 ?

                            <EmptyState
                                title="No Interviews Yet"
                                message="Start your first interview to see your completed interviews here."
                            />

                        :

                            <div className="space-y-6">

                                {

                                    history.map((interview) => (

                                        <HistoryCard
                                            key={interview.session_id}
                                            interview={interview}
                                        />

                                    ))

                                }

                            </div>

                    }

                </div>

            </div>

        </>

    );

}

export default History;