document.addEventListener("DOMContentLoaded", () => {
    const bookGrid = document.getElementById("bookGrid");
    const featuredBooks = document.getElementById("featuredBooks");
    const totalBooks = document.getElementById("totalBooks");
    const searchInput = document.getElementById("bookSearch");
    const clearButton = document.getElementById("clearSearch");
    const resultCount = document.getElementById("resultCount");
    const emptyMessage = document.getElementById("emptyMessage");
    const bookForm = document.getElementById("bookForm");
    const formMessage = document.getElementById("formMessage");

    let books = [];

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    async function getBooks() {
        try {
            const response = await fetch("/api/kitaplar");

            if (!response.ok) {
                throw new Error("Kitaplar alınamadı.");
            }

            books = await response.json();

            if (totalBooks) {
                totalBooks.textContent = books.length;
            }

            showBooks(books);
            showFeaturedBooks();
        } catch (error) {
            console.error(error);

            if (bookGrid) {
                bookGrid.innerHTML =
                    "<p>Kitaplar yüklenirken bir sorun oluştu.</p>";
            }
        }
    }

    function createBookCard(book, showDelete = false) {
        return `
            <article class="book-card">
                <div class="book-cover">📖</div>

                <span class="category-tag">
                    ${escapeHTML(book.kategori)}
                </span>

                <h3>${escapeHTML(book.kitap_adi)}</h3>

                <p class="book-author">
                    ${escapeHTML(book.yazar)}
                </p>

                <p class="book-meta">
                    📄 ${escapeHTML(book.sayfa_sayisi)} sayfa
                </p>

                <p class="book-thoughts">
                    ${escapeHTML(book.dusunceler)}
                </p>

                ${
                    showDelete
                    ? `<button class="delete-button"
                        data-delete-id="${Number(book.id)}"
                        type="button">
                        🗑️ Kitabı Sil
                       </button>`
                    : ""
                }
            </article>
        `;
    }

    function showBooks(list) {
        if (!bookGrid) return;

        bookGrid.innerHTML = list
            .map(book => createBookCard(book, true))
            .join("");

        if (resultCount) {
            resultCount.textContent =
                `${list.length} kitap bulundu.`;
        }

        if (emptyMessage) {
            emptyMessage.style.display =
                list.length === 0 ? "block" : "none";
        }
    }

    function showFeaturedBooks() {
        if (!featuredBooks) return;

        featuredBooks.innerHTML = books
            .slice(0, 3)
            .map(book => createBookCard(book))
            .join("");
    }

    // Kitap arama: yalnızca kitap adına göre filtreleme.
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            const query = searchInput.value.trim().toLocaleLowerCase("tr-TR");

            const filteredBooks = books.filter(book =>
                book.kitap_adi
                    .toLocaleLowerCase("tr-TR")
                    .includes(query)
            );

            showBooks(filteredBooks);
        });
    }

    // Arama alanını temizleme.
    if (clearButton) {
        clearButton.addEventListener("click", () => {
            searchInput.value = "";
            showBooks(books);
            searchInput.focus();
        });
    }

    // Kitap silme işlemi.
    if (bookGrid) {
        bookGrid.addEventListener("click", async event => {
            const deleteButton = event.target.closest("[data-delete-id]");

            if (!deleteButton) return;

            const bookId = deleteButton.dataset.deleteId;

            const approved = window.confirm(
                "Bu kitabı silmek istediğine emin misin?"
            );

            if (!approved) return;

            try {
                const response = await fetch(`/api/kitaplar/${bookId}`, {
                    method: "DELETE"
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.error || "Kitap silinemedi.");
                }

                await getBooks();

                if (searchInput) {
                    const query = searchInput.value
                        .trim()
                        .toLocaleLowerCase("tr-TR");

                    showBooks(books.filter(book =>
                        book.kitap_adi
                            .toLocaleLowerCase("tr-TR")
                            .includes(query)
                    ));
                }

                alert("Kitap başarıyla silindi.");
            } catch (error) {
                alert(error.message);
            }
        });
    }

    // Yeni kitap ekleme işlemi.
    if (bookForm) {
        bookForm.addEventListener("submit", async event => {
            event.preventDefault();

            const newBook = {
                kitap_adi: document.getElementById("bookName").value.trim(),
                yazar: document.getElementById("authorName").value.trim(),
                sayfa_sayisi: document.getElementById("pageCount").value,
                kategori: document.getElementById("category").value,
                dusunceler: document.getElementById("thoughts").value.trim()
            };

            if (!newBook.kitap_adi) {
                formMessage.textContent = "Kitap adı boş bırakılamaz.";
                return;
            }

            try {
                const response = await fetch("/api/kitaplar", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(newBook)
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.error || "Kitap eklenemedi.");
                }

                formMessage.textContent =
                    "Kitabın başarıyla eklendi! 📚";

                formMessage.style.color = "green";

                bookForm.reset();
                await getBooks();

            } catch (error) {
                formMessage.textContent = error.message;
                formMessage.style.color = "#a33232";
            }
        });
    }

    getBooks();
});