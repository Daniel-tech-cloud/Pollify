
import { Button } from "./Button";

export const QuestionsList = ({ questions, addQuestion }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-6">
            <h2 className="text-xl font-semibold text-gray-600 mb-4">Questions</h2>

            {questions.length === 0 ? (
                <div className="text-center text-gray-500">
                    <p>No questions added yet</p>
                    <Button text="Add First Question" onClick={addQuestion} color="bg-blue-600" />
                </div>
            ) : (
                <ul>
                    {questions.map((q, index) => (
                        <li key={index} className="border-b text-gray-500 py-2">{q}</li>
                    ))}
                </ul>
            )}

            <Button text="Add Question" onClick={addQuestion} color="bg-gray-500 mt-4" />
        </div>
    );
};

