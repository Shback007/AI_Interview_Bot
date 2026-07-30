import { useEffect, useState } from "react";

import api from "../services/api";

function useDashboard() {

    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function fetchHistory() {

            try {

                const response = await api.get(
                    "/interview/history"
                );

                setHistory(response.data);

            }

            catch (error) {

                console.error(error);

            }

            finally {

                setLoading(false);

            }

        }

        fetchHistory();

    }, []);

    const totalInterviews = history.length;

    const averageScore =

        history.length === 0

            ? "--"

            : Math.round(

                history.reduce(

                    (sum, interview) =>

                        sum + interview.overall_score,

                    0

                ) / history.length

            );

    const bestScore =

        history.length === 0

            ? "--"

            : Math.max(

                ...history.map(

                    interview => interview.overall_score

                )

            );

    const recentInterviews =

        [...history]

            .sort(

                (a, b) =>

                    new Date(b.completed_at) -

                    new Date(a.completed_at)

            )

            .slice(0, 3);

    return {

        history,

        loading,

        totalInterviews,

        averageScore,

        bestScore,

        recentInterviews,

    };

}

export default useDashboard;