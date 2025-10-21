import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Quiz from "./Quiz";
import Flashcards from "./Flashcards";

function App() {
    const isLoggedIn = !!localStorage.getItem("user");

    return (
        <Router>
            <Routes>
                <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />} />
                <Route path="/quiz" element={isLoggedIn ? <Quiz /> : <Navigate to="/login" />} />
                <Route path="/flashcards" element={isLoggedIn ? <Flashcards /> : <Navigate to="/login" />} />
            </Routes>
        </Router>
    );
}

export default App;