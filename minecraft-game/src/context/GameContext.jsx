import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const GameContext = createContext();

export function GameProvider({ children }) {
    const [difficulty, setDifficulty] = useState("easy");
    const [score, setScore] = useState(0);

    return (
        <GameContext.Provider value={{ difficulty, setDifficulty, score, setScore }}>
            {children}
        </GameContext.Provider>
    );
}