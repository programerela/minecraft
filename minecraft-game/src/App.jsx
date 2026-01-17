import { UserProvider } from "./context/UserContext";
import Header from "./components/Header.jsx";
import { GameProvider } from "./context/GameContext.jsx";
import Controls from "./components/Controls.jsx";
import MobGame from "./components/MobGame.jsx";

function App() {
  return (
    <UserProvider>
      <GameProvider>
        <Header />
        <Controls />
        <MobGame />
      </GameProvider>
    </UserProvider>
  );
}

export default App;
