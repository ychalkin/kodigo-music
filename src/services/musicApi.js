export async function searchRealSongs(query) {
    const cleanQuery = query.trim();
    if (!cleanQuery) return [];

    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
        cleanQuery
    )}&media=music&entity=song&limit=16`;

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("No se pudo conectar con el servicio de música");
    }

    const data = await response.json();

    return (data.results || [])
        .filter((item) => item.trackName && item.artistName)
        .map((item) => {
            const totalSeconds = Math.floor((item.trackTimeMillis || 30000) / 1000);
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = String(totalSeconds % 60).padStart(2, "0");

            return {
                id: `itunes-${item.trackId}`,
                title: item.trackName,
                artist: item.artistName,
                album: item.collectionName || "Single",
                duration: `${minutes}:${seconds}`,
                genre: item.primaryGenreName || "Música",
                cover:
                    (item.artworkUrl100 || "").replace("100x100", "400x400") ||
                    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80",
                audio: item.previewUrl || "",
                favorite: false,
            };
        });
}