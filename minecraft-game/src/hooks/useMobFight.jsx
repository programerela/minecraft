import { useState, useEffect } from "react";

const mobsByDifficulty = {
    easy: {name: "Zombie", hp: 5},
    medium: {name: "Skeleton", hp: 10},
    hard: {name: "Creeper", hp: 15}
};

function useMobFight(difficulty) {
    const [mob, setMob] = useState(null);
    const [hits, setHits] = useState(0);
    const [defeated, setDefeated] = useState(false);
    
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMob(mobsByDifficulty[difficulty]);
        setHits(0);
        setDefeated(false);
    }, [difficulty]);

    const attack = () => {
        setHits (prev => {
            const next = prev + 1;

            if (next >= mob.hp) {
                setDefeated(true);
            }
            return next;
        });
    };

    return {
        mob,
        hits,
        defeated,
        attack
    };
}

export default useMobFight;