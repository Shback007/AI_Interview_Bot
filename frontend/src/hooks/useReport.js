import { useEffect, useState } from "react";

import api from "../services/api";

function useReport(sessionId) {

    const [report, setReport] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        async function fetchReport() {

            try {

                setLoading(true);

                const response = await api.get(
                    `/interview/${sessionId}/report`
                );

                setReport(response.data);

                setError("");
            }

            catch (err) {

                console.error(err);

                setError(

                    err.response?.data?.detail ||
                    "Unable to load interview report."
                );
            }

            finally {

                setLoading(false);
            }
        }

        fetchReport();
    }, [sessionId]);

    return {
        report,
        loading,
        error,
    };
}

export default useReport