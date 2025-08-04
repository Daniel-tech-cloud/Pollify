import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "../pages/Home";
import { CreateSurvey } from "../pages/CreateSurvey";

export const AppRouter = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/create-survey" element={<CreateSurvey />} />
            </Routes>
        </Router>
    );
}


