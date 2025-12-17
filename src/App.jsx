import Player from './components/Player.jsx';
import Levels from './components/GameLevels.jsx';
function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <Levels title="easy" target={2}/>
        <Levels title="normal" target={5}/>
        <Levels title="hard" target={10}/>
        <Levels  title="insian" target={15}/>
      </div>
    </>
  );
}

export default App;
