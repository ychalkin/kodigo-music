import { Link } from "react-router-dom";
import { SongCard } from "../components/SongCard";

export function LibraryPage({
    songs,
    onToggleFavorite,
    onSelectSong,
    currentSongId,
    isPlaying,
}) {
    const favoriteSongs = songs.filter((song) => song.favorite);

    return (
        <main className="page-container">
            <section className="page-header">
                <h2>Mi Biblioteca ({favoriteSongs.length})</h2>
                <p>Tus canciones favoritas guardadas en tu sesión y navegador.</p>
            </section>

            {favoriteSongs.length === 0 ? (
                <div className="empty-state">
                    <p>Aún no tienes canciones en favoritos.</p>
                    <Link to="/" className="primary-link">
                        Ir a explorar canciones
                    </Link>
                </div>
            ) : (
                <section className="songs-grid">
                    {favoriteSongs.map((song) => (
                        <SongCard
                            key={song.id}
                            song={song}
                            onToggleFavorite={onToggleFavorite}
                            onSelectSong={onSelectSong}
                            isPlaying={isPlaying && currentSongId === song.id}
                        />
                    ))}
                </section>
            )}
        </main>
    );
}