import sys
from pypdf import PdfReader, PdfWriter
src, dst, titre, auteur = sys.argv[1:5]
w = PdfWriter(clone_from=PdfReader(src))
w.add_metadata({"/Title": titre, "/Author": auteur, "/Subject": "Guide complet des Labs de la formation « Développeurs · Boostez vos performances grâce à l’IA »", "/Keywords": "IA, GitHub Copilot, agents, skills, instructions, MCP, FrigoMalin, labs", "/Creator": auteur})
w.page_mode = "/UseOutlines"
with open(dst, "wb") as f:
    w.write(f)
