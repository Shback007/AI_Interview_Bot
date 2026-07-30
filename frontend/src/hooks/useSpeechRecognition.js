import { useEffect, useRef, useState } from "react";

function useSpeechRecognition(
    answer,
    onChange
) {

    const [isRecording, setIsRecording] =
        useState(false);

    const recognitionRef = useRef(null);

    const finalTranscriptRef =
        useRef("");

    useEffect(() => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            console.warn(
                "Speech Recognition not supported."
            );

            return;

        }

        const recognition =
            new SpeechRecognition();

        recognition.continuous = true;

        recognition.interimResults = true;

        recognition.lang = "en-US";

        recognition.onstart = () => {

            setIsRecording(true);

            finalTranscriptRef.current =
                answer;

        };

        recognition.onend = () => {

            setIsRecording(false);

        };

        recognition.onerror = (event) => {

            console.error(
                "Speech Recognition Error:",
                event.error
            );

            setIsRecording(false);

        };

        recognition.onresult = (event) => {

            let finalTranscript =
                finalTranscriptRef.current;

            let interimTranscript = "";

            for (
                let i = event.resultIndex;
                i < event.results.length;
                i++
            ) {

                const transcript =
                    event.results[i][0]
                        .transcript;

                if (
                    event.results[i].isFinal
                ) {

                    finalTranscript +=
                        transcript + " ";

                }

                else {

                    interimTranscript +=
                        transcript;

                }

            }

            finalTranscriptRef.current =
                finalTranscript;

            onChange({

                target: {

                    value:
                        finalTranscript +
                        interimTranscript,

                },

            });

        };

        recognitionRef.current =
            recognition;

        return () => {

            recognition.stop();

        };

    }, []);

    function toggleRecording() {

        if (!recognitionRef.current) {

            alert(
                "Speech Recognition is not supported in this browser."
            );

            return;

        }

        if (isRecording) {

            recognitionRef.current.stop();

        }

        else {

            finalTranscriptRef.current =
                answer;

            recognitionRef.current.start();

        }

    }

    return {

        isRecording,

        toggleRecording,

    };

}

export default useSpeechRecognition;