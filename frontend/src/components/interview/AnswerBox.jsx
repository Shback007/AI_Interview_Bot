import {
    Mic,
    Square,
} from "lucide-react";

import useSpeechRecognition from "../../hooks/useSpeechRecognition";

function AnswerBox({

    answer = "",

    onChange = () => {},

}) {

    const {

        isRecording,

        toggleRecording,

    } = useSpeechRecognition(
        answer,
        onChange
    );

    return (

        <div className="bg-white rounded-xl shadow-md p-6">

            <label className="block text-lg font-semibold text-gray-800 mb-3">

                Your Answer

            </label>

            <textarea

                rows={8}

                value={answer}

                onChange={onChange}

                placeholder="Type your answer here or use the microphone..."

                className="
                    w-full
                    rounded-lg
                    border
                    border-gray-300
                    p-4
                    resize-none
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                "

            />

            <div className="flex justify-end mt-5">

                <button

                    type="button"

                    onClick={toggleRecording}

                    className={`
                        flex
                        items-center
                        gap-2
                        px-5
                        py-3
                        rounded-lg
                        text-white
                        transition
                        ${
                            isRecording
                                ? "bg-red-600 hover:bg-red-700"
                                : "bg-blue-600 hover:bg-blue-700"
                        }
                    `}

                >

                    {

                        isRecording

                            ?

                            <Square size={18} />

                            :

                            <Mic size={18} />

                    }

                    {

                        isRecording

                            ?

                            "Stop Recording"

                            :

                            "Start Recording"

                    }

                </button>

            </div>

        </div>

    );

}

export default AnswerBox;