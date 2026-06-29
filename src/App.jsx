import { episodeList } from "./data.js";
import { useState } from "react";
import "./app.css";

export default function App() {
  const [episode, setEpisodes] = useState(episodeList);
  const [curEpisodeId, setCurEpisodeId] = useState(null);

  function Selection(episode) {
    setCurEpisodeId(episode);
  }
  return (
    <div className="bigDiv">
      <div>
        <h1>Dark Echoes</h1>
        <h2>Episodes</h2>
        {episode.map((episode) => {
          return (
            <li
              key={episode.id}
              onClick={() => {
                Selection(episode);
              }}
            >
              {episode.title}
            </li>
          );
        })}
      </div>
      <div>
        {curEpisodeId ? (
          <>
            <h2>Episode {curEpisodeId.id}</h2>
            <h3>{curEpisodeId.title}</h3>
            <h4>{curEpisodeId.description}</h4>
            <button>Watch now</button>
          </>
        ) : (
          <p>Select an episode</p>
        )}
      </div>
    </div>
  );
}
