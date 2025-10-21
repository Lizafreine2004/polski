import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        navigate("/login");
    };

    return (
        <div>
            <h2>Panel użytkownika</h2>
            <nav>
                <ul>
                    <li><Link to="/quiz">Test/Quiz</Link></li>
                    <li><Link to="/flashcards">Fiszki/Słówka</Link></li>
                </ul>
            </nav>
            <button onClick={handleLogout}>Wyloguj się</button>
        </div>
    );
}

export default Dashboard;