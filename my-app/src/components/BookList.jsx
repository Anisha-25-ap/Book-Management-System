export default function BookList({
                                     books,
                                     onEdit,
                                     onDelete,
                                     page,
                                     totalPages,
                                     onPageChange,
                                 }) {
    return (
        <section
            style={{
                maxWidth: "760px",
                margin: "28px 0",
                fontFamily: "Arial, sans-serif",
            }}
        >
            <h2 style={{ color: "#1e293b", fontSize: "24px", marginBottom: "16px" }}>
                Books
            </h2>

            {books.length === 0 ? (
                <p
                    style={{
                        padding: "16px",
                        borderRadius: "8px",
                        backgroundColor: "#f1f5f9",
                        color: "#475569",
                    }}
                >
                    No books to show.
                </p>
            ) : (
                books.map((book) => (
                    <article
                        key={book.id}
                        style={{
                            marginBottom: "14px",
                            padding: "18px",
                            backgroundColor: "#ffffff",
                            border: "1px solid #e2e8f0",
                            borderRadius: "10px",
                            boxShadow: "0 3px 10px rgba(15, 23, 42, 0.05)",
                        }}
                    >
                        <h3 style={{ margin: "0 0 10px", color: "#334155", fontSize: "19px" }}>
                            {book.title}
                        </h3>
                        <p>Author: {book.author}</p>
                        <p>Genre: {book.genre}</p>
                        <p>ID: {book.id}</p>

                        <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
                            <button onClick={() => onEdit(book)}>Edit</button>
                            <button onClick={() => onDelete(book.id)}>Delete</button>
                        </div>
                    </article>
                ))
            )}

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    marginTop: "20px",
                }}
            >
                <button
                    style={{
                        padding: "8px 14px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "6px",
                        backgroundColor: page === 0 ? "#cbd5e1" : "#4f46e5",
                        color: "#ffffff",
                        cursor: page === 0 ? "not-allowed" : "pointer",
                        fontSize: "14px",
                    }}
                    onClick={() => onPageChange(page - 1)}
                    disabled={page === 0}
                >
                    Previous
                </button>

                <span style={{ color: "#334155", fontSize: "14px" }}>
        Page {page + 1} of {totalPages}
    </span>

                <button
                    style={{
                        padding: "8px 14px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "6px",
                        backgroundColor: page + 1 >= totalPages ? "#cbd5e1" : "#4f46e5",
                        color: "#ffffff",
                        cursor: page + 1 >= totalPages ? "not-allowed" : "pointer",
                        fontSize: "14px",
                    }}
                    onClick={() => onPageChange(page + 1)}
                    disabled={page + 1 >= totalPages}
                >
                    Next
                </button>
            </div>
        </section>
    );
}