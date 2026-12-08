import { useState } from "react";

export default function BookSearch({ onSearch, onShowAll }) {
    const [title, setTitle] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        onSearch(title.trim());
    }

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                display: "flex",
                alignItems: "end",
                flexWrap: "wrap",
                gap: "12px",
                maxWidth: "760px",
                margin: "20px 0",
                padding: "18px",
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "10px",
                fontFamily: "Arial, sans-serif",
            }}
        >
            <label
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    color: "#334155",
                    fontSize: "14px",
                    fontWeight: "600",
                }}
            >
                Search by title
                <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Book title"
                    style={{
                        width: "240px",
                        padding: "10px 12px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "7px",
                        fontSize: "14px",
                    }}
                />
            </label>

            <button
                type="submit"
                style={{
                    padding: "10px 16px",
                    border: "none",
                    borderRadius: "7px",
                    backgroundColor: "#4f46e5",
                    color: "#ffffff",
                    fontWeight: "600",
                    cursor: "pointer",
                }}
            >
                Search
            </button>

            <button
                type="button"
                onClick={() => {
                    setTitle("");
                    onShowAll();
                }}
                style={{
                    padding: "10px 16px",
                    border: "1px solid #cbd5e1",
                    borderRadius: "7px",
                    backgroundColor: "#ffffff",
                    color: "#334155",
                    fontWeight: "600",
                    cursor: "pointer",
                }}
            >
                Show all books
            </button>
        </form>
    );
}