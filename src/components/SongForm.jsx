import { useForm } from "react-hook-form";

export function SongForm({ onAddSong }) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        const newSong = {
            id: Date.now(),
            title: data.title.trim(),
            artist: data.artist.trim(),
            album: data.album.trim() || "Single",
            duration: data.duration.trim() || "3:30",
            genre: data.genre,
            cover:
                data.cover.trim() ||
                "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80",
            favorite: false,
        };

        onAddSong(newSong);
        reset();
    };

    return (
        <form className="song-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <h2>Agregar nueva canción</h2>

            <div className="form-group">
                <label htmlFor="title">Título de la canción *</label>
                <input
                    id="title"
                    type="text"
                    placeholder="Ej. Starboy"
                    {...register("title", {
                        required: "El título es obligatorio",
                        minLength: { value: 2, message: "Mínimo 2 caracteres" },
                    })}
                />
                {errors.title && <span className="error-msg">{errors.title.message}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="artist">Artista *</label>
                <input
                    id="artist"
                    type="text"
                    placeholder="Ej. The Weeknd"
                    {...register("artist", {
                        required: "El artista es obligatorio",
                        minLength: { value: 2, message: "Mínimo 2 caracteres" },
                    })}
                />
                {errors.artist && <span className="error-msg">{errors.artist.message}</span>}
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="album">Álbum</label>
                    <input
                        id="album"
                        type="text"
                        placeholder="Ej. Starboy"
                        {...register("album")}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="duration">Duración *</label>
                    <input
                        id="duration"
                        type="text"
                        placeholder="Ej. 3:50"
                        {...register("duration", {
                            required: "La duración es obligatoria",
                            pattern: {
                                value: /^\d{1,2}:\d{2}$/,
                                message: "Formato válido: 3:45",
                            },
                        })}
                    />
                    {errors.duration && (
                        <span className="error-msg">{errors.duration.message}</span>
                    )}
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="genre">Género *</label>
                <select
                    id="genre"
                    {...register("genre", { required: "Selecciona un género" })}
                >
                    <option value="">-- Selecciona un género --</option>
                    <option value="Pop">Pop</option>
                    <option value="Synth-Pop">Synth-Pop</option>
                    <option value="Rock">Rock</option>
                    <option value="Electrónica">Electrónica</option>
                    <option value="Indie Pop">Indie Pop</option>
                    <option value="Urbano">Urbano</option>
                </select>
                {errors.genre && <span className="error-msg">{errors.genre.message}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="cover">URL de portada (opcional)</label>
                <input
                    id="cover"
                    type="url"
                    placeholder="https://..."
                    {...register("cover")}
                />
            </div>

            <button type="submit" className="submit-btn">
                Guardar Canción
            </button>
        </form>
    );
}