const API_URL = "http://localhost:8080/book/v1";

async function readResponse(response) {
    if (!response.ok) {
        const details = await response.text();
        throw new Error(details || `Request failed: ${response.status}`);
    }

    // Kuch responses mein body khaali ho sakti hai
    const text = await response.text();
    return text ? JSON.parse(text) : null;
}

export async function getAllBooks() {
    const response = await fetch(`${API_URL}/getAllBooks`);
    return readResponse(response);
}

export async function searchBook(title) {
    const encodedTitle = encodeURIComponent(title);
    const response = await fetch(`${API_URL}/getBook/${encodedTitle}`);
    return readResponse(response);
}

export async function addBook(book) {
    const response = await fetch(`${API_URL}/addBook`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
    });

    return readResponse(response);
}

export async function updateBook(book) {
    const response = await fetch(`${API_URL}/updateBook`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
    });

    return readResponse(response);
}

export async function deleteBook(id) {
    const response = await fetch(`${API_URL}/deleteBook/${id}`, {
        method: "DELETE",
    });

    return readResponse(response);
}

export async function getBooksPage(page = 0, size = 3) {
    const response = await fetch(
        `${API_URL}/page?page=${page}&size=${size}`
    );
    return readResponse(response);
}