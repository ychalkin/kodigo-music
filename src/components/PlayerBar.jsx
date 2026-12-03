import { useEffect, useRef } from "react";

export function PlayerBar({ currentSong, isPlaying, onTogglePlay }) {
    const audioRef = useRef(null);

    useEffect(() => {
        const audioEl = audioRef.current;
        if (!audioEl || !currentSong) return;

        if (currentSong.audio && audioEl.src !== currentSong.audio) {
            audioEl.src = currentSong.audio;
            audioEl.load();
        }

        if (isPlaying && currentSong.audio) {
            audioEl.play().catch(() => { });
        } else {
            audioEl.pause();
        }
    }, [currentSong, isPlaying]);

    if (!currentSong) return null;

    return (
        <footer className="player-bar">
            <audio ref={audioRef} onEnded={onTogglePlay} />

            <div className="player-song">
                <img src={currentSong.cover} alt={currentSong.title} />
                <div>
                    <strong>{currentSong.title}</strong>
                    <span>
                        {currentSong.artist}{" "}
                        {!currentSong.audio ? "• Sin preview disponible" : ""}
                    </span>
                </div>
            </div>

            <button
                type="button"
                className="player-control"
                onClick={onTogglePlay}
                disabled={!currentSong.audio}
            >
                {isPlaying ? "❚❚ Pausar" : "▶ Reproducir"}
            </button>

            <span className="player-duration">{currentSong.duration}</span>
        </footer>
    );
}