import { UserProvider } from "./context/UserContext";
import Header from "./components/Header.jsx";
import { GameProvider } from "./context/GameContext.jsx";
import Controls from "./components/Controls.jsx";

function App() {
  return (
    <UserProvider>
      <GameProvider>
        <Header />
        <Controls />
      </GameProvider>
    </UserProvider>
  );
}

export default App;
