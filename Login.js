import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem("user"));
        if (user && user.email === email && user.password === password) {
            // ZAPISZ flagę użytkownika zalogowanego
            // Możesz np. zapisać cały użytkownik (poniżej)
            localStorage.setItem("isLoggedIn", "true");
            // i przekieruj do dashboardu
            navigate("/dashboard");
        } else {
            alert("Nieprawidłowy email lub hasło");
        }
    };
    return (
        <div>
            <h2>Logowanie</h2>
            <form onSubmit={handleLogin}>
                <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required /><br />
                <input placeholder="Hasło" type="password" value={password} onChange={e => setPassword(e.target.value)} required /><br />
                <button type="submit">Zaloguj się</button>
            </form>
            <p>Nie masz konta? <Link to="/register">Zarejestruj się</Link></p>
        </div>
    );
}

export default Login;