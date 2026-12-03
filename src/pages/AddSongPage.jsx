import { useState } from "react";
import { SongForm } from "../components/SongForm";

export function AddSongPage({ onAddSong }) {
    const [savedMessage, setSavedMessage] = useState("");

    const handleCreate = (newSong) => {
        onAddSong(newSong);
        setSavedMessage(`"${newSong.title}" de ${newSong.artist} se agregó a Kodigo Music.`);
        setTimeout(() => setSavedMessage(""), 4000);
    };

    return (
        <main className="page-container form-page">
            {savedMessage && <div className="success-banner">{savedMessage}</div>}
            <SongForm onAddSong={handleCreate} />
        </main>
    );
}