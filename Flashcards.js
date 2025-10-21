import React, { useState } from "react";
import { Link } from "react-router-dom";

const flashcards = [
    { word: "kot", translate: "cat" },
    { word: "dom", translate: "house" },
    { word: "książka", translate: "book" },
];

function Flashcards() {
    const [current, setCurrent] = useState(0);
    const [show, setShow] = useState(false);

    const nextCard = () => {
        setShow(false);
        setCurrent((c) => (c + 1) % flashcards.length);
    };

    return (
        <div>
            <h2>Fiszki – nauka słówek</h2>
            <div>
                <p><b>{flashcards[current].word}</b></p>
                {show && <p>Tłumaczenie: {flashcards[current].translate}</p>}
                <button onClick={() => setShow((s) => !s)}>
                    {show ? "Ukryj tłumaczenie" : "Pokaż tłumaczenie"}
                </button>
                <button onClick={nextCard}>Następna fiszka</button>
            </div>
            <Link to="/dashboard">Powrót</Link>
        </div>
    );
}

export default Flashcards;