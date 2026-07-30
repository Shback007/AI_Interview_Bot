import { useEffect, useState } from "react";

import api from "../services/api";

function useHistory() {

    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        async function fetchHistory() {

            try {

                setLoading(true);

                const response = await api.get("/interview/history");

                setHistory(response.data);

                setError("");

            }

            catch (err) {

                console.error(err);

                setError(
                    err.response?.data?.detail ||
                    "Unable to load interview history."
                );

            }

            finally {

                setLoading(false);

            }

        }

        fetchHistory();

    }, []);

    return {
        history,
        loading,
        error,
    };
}

export default useHistory;