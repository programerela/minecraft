import { useContext } from "react";
import {GameContext} from "../context/GameContext";
import useMobFight from "../hooks/useMobFight";

export default function MobGame() {
    const { difficulty } = useContext(GameContext);
    const { mob, hits, defeated, attack } = useMobFight(difficulty);

    if (!mob) return null;

    return (
        <div style={{padding: "20px", border:"1px solid black" }}>
            <h2>Mob Fight!</h2>
            <p><strong>Mob: </strong>{mob.name}</p>
            <p><strong>HP: </strong>{mob.hp-hits}</p>

            {!defeated ? (
                <button onClick={attack}>Attack</button>
            ) : (
                <p>You have defeated the {mob.name}!</p>
            )}
        </div>
    );
}