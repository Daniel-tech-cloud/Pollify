import React, { useState } from "react";
import { SurveyDetails } from "../components/SurveyDetails";
import { QuestionsList } from "../components/QuestionsList";
import { Button } from "../components/Button";

export const CreateSurvey = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [questions, setQuestions] = useState([]);

    const addQuestion = () => {
        setQuestions([...questions, `Question ${questions.length + 1}`]);
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-200">
            <div className="max-w-2xl w-full p-6">
                <button className="text-gray-400 mb-4">← Back</button>
                <h1 className="text-3xl font-bold mb-6">Create New Survey</h1>

                <SurveyDetails title={title} setTitle={setTitle} description={description} setDescription={setDescription} />
                <QuestionsList questions={questions} addQuestion={addQuestion} />

                <Button text="Save Survey" color="bg-blue-500 w-full" />
            </div>
        </div>
    );
};

