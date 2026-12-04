import { useState, useEffect } from "react";
import style from "./MovieCard.module.css";

async function findPoster(title, year) {
    const pages = [`${title} (${year} film)`, `${title} (film)`, title];

    for (const page of pages) {
        const res = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(page.replaceAll(" ", "_"))}`
        );
        if (!res.ok) continue;

        const data = await res.json();
        if (data.type === "disambiguation") continue;

        const img = data.originalimage?.source || data.thumbnail?.source;
        if (img) return img;
    }
    return null;
}

function initials(title) {
    return title
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word[0])
        .join("")
        .toUpperCase();
}

function MovieCard({ movie, onDelete }) {
    const [poster, setPoster] = useState(null);
    const [status, setStatus] = useState("loading");
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        let cancelled = false;

        findPoster(movie.title, movie.releaseDate)
            .then(url => {
                if (cancelled) return;
                if (url) {
                    setPoster(url);
                    setStatus("found");
                } else {
                    setStatus("missing");
                }
            })
            .catch(() => {
                if (!cancelled) setStatus("missing");
            });

        return () => { cancelled = true; };
    }, [movie.title, movie.releaseDate]);

    return (
        <article className={style.card}>
            <div className={style.media}>
                {status === "loading" && <div className={style.skeleton} />}

                {status === "missing" && (
                    <div className={style.fallback}>
                        <span>{initials(movie.title)}</span>
                    </div>
                )}

                {poster && (
                    <img
                        src={poster}
                        alt={`${movie.title} poster`}
                        loading="lazy"
                        className={`${style.poster} ${loaded ? style.loaded : ""}`}
                        onLoad={() => setLoaded(true)}
                        onError={() => {
                            setPoster(null);
                            setStatus("missing");
                        }}
                    />
                )}

                <span className={style.badge}>{movie.releaseDate}</span>

                <button
                    className={style.delete}
                    onClick={() => onDelete(movie.id)}
                    aria-label={`Remove ${movie.title}`}
                >
                    ✕
                </button>
            </div>

            <div className={style.info}>
                <h3 title={movie.title}>{movie.title}</h3>
            </div>
        </article>
    );
}

export default MovieCard;