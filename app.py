from flask import Flask, render_template, request, jsonify
import sqlite3
import os

app = Flask(__name__)

DATABASE = "data/site.db"


def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/kitaplar")
def kitaplar():
    return render_template("kitaplar.html")


@app.route("/ekle")
def ekle():
    return render_template("ekle.html")


@app.route("/hakkinda")
def hakkinda():
    return render_template("hakkinda.html")


@app.route("/api/kitaplar", methods=["GET"])
def kitaplari_getir():
    conn = get_db()
    kitaplar = conn.execute(
        "SELECT * FROM kitaplar ORDER BY id DESC"
    ).fetchall()
    conn.close()

    return jsonify([dict(kitap) for kitap in kitaplar])


@app.route("/api/kitaplar", methods=["POST"])
def kitap_ekle():
    data = request.get_json(silent=True) or {}

    kitap_adi = str(data.get("kitap_adi", "")).strip()
    yazar = str(data.get("yazar", "")).strip()
    dusunceler = str(data.get("dusunceler", "")).strip()
    kategori = str(data.get("kategori", "")).strip()

    try:
        sayfa_sayisi = int(data.get("sayfa_sayisi", 0))
    except (ValueError, TypeError):
        return jsonify({"error": "Geçerli bir sayfa sayısı girin."}), 400

    if not all([kitap_adi, yazar, dusunceler, kategori]):
        return jsonify({"error": "Lütfen bütün alanları doldurun."}), 400

    if sayfa_sayisi <= 0:
        return jsonify({"error": "Sayfa sayısı pozitif olmalıdır."}), 400

    conn = get_db()
    cursor = conn.execute("""
        INSERT INTO kitaplar
        (kitap_adi, yazar, sayfa_sayisi, kategori, dusunceler)
        VALUES (?, ?, ?, ?, ?)
    """, (kitap_adi, yazar, sayfa_sayisi, kategori, dusunceler))

    yeni_id = cursor.lastrowid
    conn.commit()

    yeni_kitap = conn.execute(
        "SELECT * FROM kitaplar WHERE id = ?", (yeni_id,)
    ).fetchone()

    conn.close()

    return jsonify(dict(yeni_kitap)), 201


@app.route("/api/kitaplar/<int:kitap_id>", methods=["DELETE"])
def kitap_sil(kitap_id):
    conn = get_db()

    cursor = conn.execute(
        "DELETE FROM kitaplar WHERE id = ?", (kitap_id,)
    )

    conn.commit()
    silinen = cursor.rowcount
    conn.close()

    if silinen == 0:
        return jsonify({"error": "Kitap bulunamadı."}), 404

    return jsonify({"message": "Kitap başarıyla silindi."})


if __name__ == "__main__":
    os.makedirs("data", exist_ok=True)

    if not os.path.exists(DATABASE):
        import sqlite3
        conn = sqlite3.connect(DATABASE)
        with open("schema.sql", encoding="utf-8") as file:
            conn.executescript(file.read())
        conn.close()

    app.run(host="0.0.0.0", port=5000, debug=True)