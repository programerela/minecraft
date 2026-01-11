import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import { UserContext } from "../context/UserContext";

export default function Header() {
    const { user } = useContext(UserContext);
    const { score, difficulty } = useContext(GameContext);

    return (
        <div style={{padding: "20px", background:"#2c2c2c", color:"white"}}>
            <h2>Minecraft Challenge</h2>
            <p>Player: {user}</p>
            <p>Score: {score}</p>
            <p>Difficulty: {difficulty}</p>
        </div>
    );
}