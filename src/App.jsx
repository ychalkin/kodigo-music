import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { initialSongs } from "./data/initialSongs";
import { Navbar } from "./components/Navbar";
import { PlayerBar } from "./components/PlayerBar";
import { HomePage } from "./pages/HomePage";
import { LibraryPage } from "./pages/LibraryPage";
import { AddSongPage } from "./pages/AddSongPage";

const STORAGE_KEY = "kodigo_music_songs_v1";

export function App() {
  const [songs, setSongs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialSongs;
    } catch {
      return initialSongs;
    }
  });

  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
    } catch {
      // Ignora errores de cuota de almacenamiento
    }
  }, [songs]);

  const handleAddSong = (newSong) => {
    setSongs((prev) => [newSong, ...prev]);
  };

  const handleToggleFavorite = (songOrId) => {
    const targetSong =
      typeof songOrId === "object"
        ? songOrId
        : songs.find((s) => s.id === songOrId);

    if (!targetSong) return;

    setSongs((prev) => {
      const exists = prev.some((s) => s.id === targetSong.id);
      if (exists) {
        return prev.map((s) =>
          s.id === targetSong.id ? { ...s, favorite: !s.favorite } : s
        );
      }
      return [{ ...targetSong, favorite: true }, ...prev];
    });
  };

  const handleSelectSong = (song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying((prev) => !prev);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  const handleTogglePlay = () => {
    if (currentSong) {
      setIsPlaying((prev) => !prev);
    }
  };

  const totalFavorites = songs.filter((song) => song.favorite).length;

  return (
    <div className="app-shell">
      <Navbar totalFavorites={totalFavorites} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              songs={songs}
              onToggleFavorite={handleToggleFavorite}
              onSelectSong={handleSelectSong}
              currentSongId={currentSong?.id}
              isPlaying={isPlaying}
            />
          }
        />
        <Route
          path="/biblioteca"
          element={
            <LibraryPage
              songs={songs}
              onToggleFavorite={handleToggleFavorite}
              onSelectSong={handleSelectSong}
              currentSongId={currentSong?.id}
              isPlaying={isPlaying}
            />
          }
        />
        <Route
          path="/agregar"
          element={<AddSongPage onAddSong={handleAddSong} />}
        />
      </Routes>

      <PlayerBar
        currentSong={currentSong}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
      />
    </div>
  );
}

export default App;