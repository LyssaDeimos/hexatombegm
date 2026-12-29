import json
import os
import pymupdf
from PIL import Image

BOOKS = [
    {
        "id": "op",
        "titulo": "Ordem Paranormal RPG",
        "sub": "Livro de Regras v1.3",
        "arquivo": "ordem-paranormal-rpg-v1-3-lyfxjj.pdf",
    },
    {
        "id": "as2",
        "titulo": "Arquivos Secretos 2",
        "sub": "O Hexatombe & Os Mascarados",
        "arquivo": "Arquivos Secretos 2.pdf",
    },
    {
        "id": "as3",
        "titulo": "Arquivos Secretos 3",
        "sub": "PSIKOLERA & Tabela de VD",
        "arquivo": "Arquivos Secretos 3.pdf",
    },
]

SCALE = 1.6
WEBP_QUALITY = 76
COVER_WIDTH = 320
COVER_QUALITY = 78


def render_all():
    os.makedirs("books", exist_ok=True)
    manifest = []
    matrix = pymupdf.Matrix(SCALE, SCALE)

    for book in BOOKS:
        pdf_path = os.path.join("pdf", book["arquivo"])
        if not os.path.exists(pdf_path):
            raise FileNotFoundError(f"PDF não encontrado: {pdf_path}")

        out_dir = os.path.join("books", book["id"])
        os.makedirs(out_dir, exist_ok=True)

        doc = pymupdf.open(pdf_path)
        total_pages = len(doc)
        wide_pages = []

        print(f"Renderizando {book['id']} ({book['titulo']}) - {total_pages} páginas...")

        for i in range(total_pages):
            page_num = i + 1
            page = doc[i]
            pix = page.get_pixmap(matrix=matrix, clip=page.cropbox, alpha=False)
            img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)

            if img.width > img.height:
                wide_pages.append(page_num)

            page_path = os.path.join(out_dir, f"p{page_num:04d}.webp")
            img.save(page_path, format="WEBP", quality=WEBP_QUALITY, method=4)

            if page_num == 1:
                ratio = COVER_WIDTH / img.width
                cover_h = max(1, round(img.height * ratio))
                cover = img.resize((COVER_WIDTH, cover_h), Image.Resampling.LANCZOS)
                cover.save(
                    os.path.join(out_dir, "cover.webp"),
                    format="WEBP",
                    quality=COVER_QUALITY,
                    method=4,
                )

            if page_num % 50 == 0 or page_num == total_pages:
                print(f"  [{book['id']}] {page_num}/{total_pages}")

        toc = []
        for entry in doc.get_toc():
            if len(entry) >= 3:
                lvl, title, pg = entry[0], entry[1], entry[2]
                if isinstance(pg, int) and pg >= 1:
                    toc.append(
                        {
                            "level": int(lvl),
                            "title": str(title).strip(),
                            "page": pg,
                        }
                    )

        doc.close()

        manifest.append(
            {
                "id": book["id"],
                "titulo": book["titulo"],
                "sub": book["sub"],
                "pages": total_pages,
                "widePages": wide_pages,
                "toc": toc,
            }
        )

    with open("books-manifest.js", "w", encoding="utf-8") as f:
        f.write("window.HEXATOMBE_BOOKS = ")
        json.dump(manifest, f, ensure_ascii=False, indent=2)
        f.write(";\n")

    print("Concluído! Manifesto salvo em books-manifest.js.")


if __name__ == "__main__":
    render_all()
