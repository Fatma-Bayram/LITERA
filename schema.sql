CREATE TABLE IF NOT EXISTS kitaplar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kitap_adi TEXT NOT NULL,
    yazar TEXT NOT NULL,
    sayfa_sayisi INTEGER NOT NULL,
    kategori TEXT NOT NULL,
    dusunceler TEXT NOT NULL,
    olusturma_tarihi TEXT DEFAULT CURRENT_TIMESTAMP
);