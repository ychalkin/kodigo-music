export function SongCard({ song, onToggleFavorite, onSelectSong, isPlaying }) {
    return (
        <article className={`song-card ${isPlaying ? "playing" : ""}`}>
            <div className="song-cover-wrapper">
                <img src={song.cover} alt={song.title} className="song-cover" />
                <button
                    type="button"
                    className="play-btn"
                    onClick={() => onSelectSong(song)}
                    title="Reproducir"
                >
                    {isPlaying ? "❚❚" : "▶"}
                </button>
            </div>

            <div className="song-info">
                <span className="song-genre">{song.genre}</span>
                <h3>{song.title}</h3>
                <p className="song-artist">{song.artist}</p>
                <p className="song-album">
                    {song.album} • {song.duration}
                </p>
            </div>

            <button
                type="button"
                className={`fav-btn ${song.favorite ? "is-fav" : ""}`}
                onClick={() => onToggleFavorite(song.id)}
            >
                {song.favorite ? "♥ En Favoritos" : "♡ Agregar a Favoritos"}
            </button>
        </article>
    );
}