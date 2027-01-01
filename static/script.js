
document.addEventListener("DOMContentLoaded", () => {
    const bookGrid = document.getElementById("bookGrid");
    const featuredBooks = document.getElementById("featuredBooks");
    const totalBooks = document.getElementById("totalBooks");
    const searchInput = document.getElementById("bookSearch");
    const genreFilter = document.getElementById("genreFilter");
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

            if (!response.ok) throw new Error("Kitaplar alınamadı.");

            books = await response.json();

            if (totalBooks) totalBooks.textContent = books.length;

            showBooks(books);
            showFeaturedBooks();
        } catch (error) {
            console.error(error);

            if (bookGrid) {
                bookGrid.innerHTML = "<p>Kitaplar yüklenirken bir sorun oluştu.</p>";
            }
        }
    }

    function createBookCard(book, showDelete = false) {
        return `
            <article class="book-card">
                <div class="book-cover">📖</div>
                <span class="category-tag">${escapeHTML(book.kategori)}</span>
                <h3>${escapeHTML(book.kitap_adi)}</h3>
                <p class="book-author">${escapeHTML(book.yazar)}</p>
                <p class="book-meta">📄 ${escapeHTML(book.sayfa_sayisi)} sayfa</p>
                <p class="book-thoughts">${escapeHTML(book.dusunceler)}</p>
                ${
                    showDelete
                    ? `<button class="delete-button" data-delete-id="${Number(book.id)}" type="button">🗑️ Kitabı Sil</button>`
                    : ""
                }
            </article>
        `;
    }

    // Arama ve tür filtresini birlikte uygular.
    function filterBooks() {
        const query = searchInput
            ? searchInput.value.trim().toLocaleLowerCase("tr-TR")
            : "";

        const selectedGenre = genreFilter
            ? genreFilter.value.trim().toLocaleLowerCase("tr-TR")
            : "";

        const filteredBooks = books.filter(book => {
            const name = String(book.kitap_adi || "")
                .toLocaleLowerCase("tr-TR");

            const genre = String(book.kategori || "")
                .toLocaleLowerCase("tr-TR");

            const matchesName = name.includes(query);
            const matchesGenre = !selectedGenre || genre.includes(selectedGenre);

            return matchesName && matchesGenre;
        });

        showBooks(filteredBooks);
    }

    function showBooks(list) {
        if (!bookGrid) return;

        bookGrid.innerHTML = list
            .map(book => createBookCard(book, true))
            .join("");

        if (resultCount) {
            resultCount.textContent = `${list.length} kitap bulundu.`;
        }

        if (emptyMessage) {
            emptyMessage.style.display = list.length === 0 ? "block" : "none";
        }
    }

    function showFeaturedBooks() {
        if (!featuredBooks) return;

        featuredBooks.innerHTML = books
            .slice(0, 3)
            .map(book => createBookCard(book))
            .join("");
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterBooks);
    }

    if (genreFilter) {
        genreFilter.addEventListener("change", filterBooks);
    }

    if (clearButton) {
        clearButton.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            if (genreFilter) genreFilter.value = "";

            filterBooks();

            if (searchInput) searchInput.focus();
        });
    }

    // Kitap silme
    if (bookGrid) {
        bookGrid.addEventListener("click", async event => {
            const deleteButton = event.target.closest("[data-delete-id]");
            if (!deleteButton) return;

            const bookId = deleteButton.dataset.deleteId;

            if (!window.confirm("Bu kitabı silmek istediğine emin misin?")) {
                return;
            }

            try {
                const response = await fetch(`/api/kitaplar/${bookId}`, {
                    method: "DELETE"
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.error || "Kitap silinemedi.");
                }

                await getBooks();
                filterBooks();

                alert("Kitap başarıyla silindi.");
            } catch (error) {
                alert(error.message);
            }
        });
    }

    // Yeni kitap ekleme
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

                formMessage.textContent = "Kitabın başarıyla eklendi! 📚";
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
