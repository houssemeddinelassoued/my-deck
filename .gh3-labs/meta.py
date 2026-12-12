import sys
from pypdf import PdfReader, PdfWriter
src, dst, titre, auteur = sys.argv[1:5]
w = PdfWriter(clone_from=PdfReader(src))
w.add_metadata({"/Title": titre, "/Author": auteur, "/Subject": sys.argv[5] if len(sys.argv) > 5 else "", "/Keywords": "GitHub Copilot, GH-300, certification, ib Cegos, labs", "/Creator": auteur})
w.page_mode = "/UseOutlines"
with open(dst, "wb") as f:
    w.write(f)
