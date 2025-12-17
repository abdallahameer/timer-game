import { useState, useRef } from "react";
export default function Player() {
  const playerName = useRef();
  const [playerNameinput, setPlayerName] = useState(null);

  function SubmittedHandler() {
    setPlayerName(playerName.current.value);
  }

  return (
    <section id="player">
      <h2>Welcome {playerNameinput ?? "unknown entity"}</h2>
      <p>
        <input ref={playerName} type="text" />
        <button onClick={SubmittedHandler}>Set Name</button>
      </p>
    </section>
  );
}
