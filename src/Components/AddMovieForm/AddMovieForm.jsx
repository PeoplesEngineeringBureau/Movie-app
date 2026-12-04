import { useState } from "react";
import style from "./AddMovieForm.module.css";

function AddMovieForm({ onAdd }) {
    const [title, setTitle] = useState("");
    const [year, setYear] = useState("");
    const [error, setError] = useState("");
    const [shake, setShake] = useState(false);

    function fail(message) {
        setError(message);
        setShake(true);
        setTimeout(() => setShake(false), 400);
    }

    function handleSubmit(e) {
        e.preventDefault();

        const cleanTitle = title.trim();
        const yearNum = Number(year);
        const thisYear = new Date().getFullYear();

        if (!cleanTitle) return fail("Give it a title.");
        if (!/^\d{4}$/.test(year) || yearNum < 1888 || yearNum > thisYear + 5) {
            return fail("Enter a real 4-digit year.");
        }

        onAdd({ title: cleanTitle, releaseDate: year });
        setTitle("");
        setYear("");
        setError("");
    }

    return (
        <form
            className={`${style.form} ${shake ? style.shake : ""}`}
            onSubmit={handleSubmit}
            noValidate
        >
            <div className={style.header}>
                <h2>Add a movie</h2>
                <p>Posters are fetched automatically.</p>
            </div>

            <div className={style.row}>
                <label className={style.field}>
                    <input
                        type="text"
                        placeholder=" "
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                    />
                    <span>Title</span>
                </label>

                <label className={`${style.field} ${style.year}`}>
                    <input
                        type="text"
                        inputMode="numeric"
                        placeholder=" "
                        maxLength={4}
                        value={year}
                        onChange={e => setYear(e.target.value.replace(/\D/g, ""))}
                    />
                    <span>Year</span>
                </label>

                <button className={style.add} type="submit">
                    <span className={style.plus}>+</span> Add
                </button>
            </div>

            <p className={`${style.error} ${error ? style.visible : ""}`} role="alert">
                {error || " "}
            </p>
        </form>
    );
}

export default AddMovieForm;