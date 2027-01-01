import sqlite3
import os

os.makedirs("data", exist_ok=True)

conn = sqlite3.connect("data/site.db")

with open("schema.sql", "r", encoding="utf-8") as file:
    conn.executescript(file.read())

cursor = conn.cursor()

cursor.execute("SELECT COUNT(*) FROM kitaplar")

if cursor.fetchone()[0] == 0:
    kitaplar = [
        ("Küçük Prens", "Antoine de Saint-Exupéry", 96, "Klasik",
         "Dostluk, sevgi ve hayat üzerine düşündüren harika bir kitap."),
        ("1984", "George Orwell", 328, "Distopya",
         "Özgürlük ve toplum üzerine etkileyici bir eser."),
        ("Suç ve Ceza", "Fyodor Dostoyevski", 672, "Roman",
         "İnsan psikolojisini derinlemesine inceleyen bir başyapıt."),
        ("Dune", "Frank Herbert", 412, "Bilim Kurgu",
         "Büyüleyici bir evrende geçen sürükleyici bir macera."),
        ("Sefiller", "Victor Hugo", 544, "Klasik",
         "Adalet, merhamet ve insanlık üzerine unutulmaz bir eser.")
    ]

    cursor.executemany("""
        INSERT INTO kitaplar
        (kitap_adi, yazar, sayfa_sayisi, kategori, dusunceler)
        VALUES (?, ?, ?, ?, ?)
    """, kitaplar)

conn.commit()
conn.close()

print("LITERA kitap veritabanı hazır!")