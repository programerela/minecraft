import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import { UserContext } from "../context/UserContext";

export default function Controls() {
  const { setUser } = useContext(UserContext);
  const { difficulty, setDifficulty } = useContext(GameContext);

  return (
    <div style={{ padding: "20px" }}>
      <div>
        <label>Username: </label>
        <input
          onChange={(e) => setUser(e.target.value)}
          placeholder='"Enter name'
        />
      </div>
      <div style={{ marginTop: "10px" }}>
        <label>Difficulty: </label>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>
    </div>
  );
}
