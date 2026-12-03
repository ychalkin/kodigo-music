import { useEffect, useState } from "react";
import { SongCard } from "../components/SongCard";
import { searchRealSongs } from "../services/musicApi";

export function HomePage({
    songs,
    onToggleFavorite,
    onSelectSong,
    currentSongId,
    isPlaying,
}) {
    const [searchInput, setSearchInput] = useState("");
    const [activeQuery, setActiveQuery] = useState("");
    const [remoteSongs, setRemoteSongs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("Todos");

    useEffect(() => {
        if (!activeQuery.trim()) {
            setRemoteSongs([]);
            setErrorMsg("");
            return;
        }

        let cancelled = false;
        setLoading(true);
        setErrorMsg("");

        searchRealSongs(activeQuery)
            .then((results) => {
                if (!cancelled) {
                    setRemoteSongs(results);
                    setSelectedGenre("Todos");
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    setErrorMsg(err.message || "Error al buscar canciones");
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [activeQuery]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setActiveQuery(searchInput);
    };

    const handleClearSearch = () => {
        setSearchInput("");
        setActiveQuery("");
        setRemoteSongs([]);
        setErrorMsg("");
        setSelectedGenre("Todos");
    };

    const displayedBaseSongs = activeQuery.trim()
        ? remoteSongs.map((remote) => {
            const savedMatch = songs.find((s) => s.id === remote.id);
            return savedMatch ? { ...remote, favorite: savedMatch.favorite } : remote;
        })
        : songs;

    const genres = ["Todos", ...new Set(displayedBaseSongs.map((s) => s.genre))];

    const filteredSongs = displayedBaseSongs.filter(
        (song) => selectedGenre === "Todos" || song.genre === selectedGenre
    );

    return (
        <main className="page-container">
            <section className="hero-banner">
                <h2>Busca música real de cualquier cantante</h2>
                <p>
                    Escribe un artista, banda o canción y escucha su preview real al instante.
                </p>

                <form className="filters-bar" onSubmit={handleSearchSubmit}>
                    <div className="search-row">
                        <input
                            type="search"
                            placeholder="Ej. Bad Bunny, Coldplay, Karol G, Adele..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            className="search-input"
                        />
                        <button type="submit" className="submit-btn">
                            Buscar
                        </button>
                        {activeQuery && (
                            <button
                                type="button"
                                className="fav-btn clear-btn"
                                onClick={handleClearSearch}
                            >
                                Limpiar
                            </button>
                        )}
                    </div>

                    <div className="genre-pills">
                        {genres.map((genre) => (
                            <button
                                key={genre}
                                type="button"
                                className={`genre-pill ${selectedGenre === genre ? "active" : ""}`}
                                onClick={() => setSelectedGenre(genre)}
                            >
                                {genre}
                            </button>
                        ))}
                    </div>
                </form>
            </section>

            {loading && <p className="empty-state">Buscando canciones...</p>}
            {errorMsg && <p className="empty-state error-msg">{errorMsg}</p>}

            {!loading && !errorMsg && filteredSongs.length === 0 ? (
                <p className="empty-state">
                    No se encontraron canciones para mostrar. Prueba buscando otro cantante.
                </p>
            ) : (
                !loading && (
                    <section className="songs-grid">
                        {filteredSongs.map((song) => (
                            <SongCard
                                key={song.id}
                                song={song}
                                onToggleFavorite={() => onToggleFavorite(song)}
                                onSelectSong={onSelectSong}
                                isPlaying={isPlaying && currentSongId === song.id}
                            />
                        ))}
                    </section>
                )
            )}
        </main>
    );
}