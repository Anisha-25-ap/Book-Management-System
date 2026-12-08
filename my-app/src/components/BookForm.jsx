import { useEffect, useState } from "react";

const emptyForm = {
    title: "",
    author: "",
    genre: "",
};

const styles = {
    form: {
        maxWidth: "460px",
        padding: "20px",
        margin: "20px 0",
        border: "1px solid #e2e8f0",
        borderRadius: "12px",
        backgroundColor: "#ffffff",
        boxShadow: "0 4px 14px rgba(15, 23, 42, 0.06)",
    },
    heading: {
        margin: "0 0 18px",
        color: "#1e293b",
        fontSize: "22px",
    },
    label: {
        display: "block",
        marginBottom: "14px",
        color: "#334155",
        fontSize: "14px",
        fontWeight: "600",
    },
    input: {
        display: "block",
        boxSizing: "border-box",
        width: "100%",
        marginTop: "6px",
        padding: "10px 12px",
        border: "1px solid #cbd5e1",
        borderRadius: "7px",
        fontSize: "15px",
        outlineColor: "#4f46e5",
    },
    buttonRow: {
        display: "flex",
        gap: "10px",
        marginTop: "18px",
    },
    saveButton: {
        padding: "10px 16px",
        border: "none",
        borderRadius: "7px",
        backgroundColor: "#4f46e5",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
    },
    cancelButton: {
        padding: "10px 16px",
        border: "1px solid #cbd5e1",
        borderRadius: "7px",
        backgroundColor: "#fff",
        color: "#334155",
        fontSize: "14px",
        cursor: "pointer",
    },
};

export default function BookForm({ selectedBook, onSave, onCancel }) {
    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        if (selectedBook) {
            setForm({
                title: selectedBook.title ?? "",
                author: selectedBook.author ?? "",
                genre: selectedBook.genre ?? "",
            });
        } else {
            setForm(emptyForm);
        }
    }, [selectedBook]);

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        await onSave(form);

        if (!selectedBook) {
            setForm(emptyForm);
        }
    }

    return (
        <form style={styles.form} onSubmit={handleSubmit}>
            <h2 style={styles.heading}>
                {selectedBook ? "Edit book" : "Add a book"}
            </h2>

            <label style={styles.label}>
                Title
                <input
                    style={styles.input}
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />
            </label>

            <label style={styles.label}>
                Author
                <input
                    style={styles.input}
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    required
                />
            </label>

            <label style={styles.label}>
                Genre
                <input
                    style={styles.input}
                    name="genre"
                    value={form.genre}
                    onChange={handleChange}
                    required
                />
            </label>

            <div style={styles.buttonRow}>
                <button style={styles.saveButton} type="submit">
                    {selectedBook ? "Save changes" : "Add book"}
                </button>

                {selectedBook && (
                    <button
                        style={styles.cancelButton}
                        type="button"
                        onClick={onCancel}
                    >
                        Cancel edit
                    </button>
                )}
            </div>
        </form>
    );
}