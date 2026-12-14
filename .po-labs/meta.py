import sys
from pypdf import PdfReader, PdfWriter
src, dst, titre, auteur = sys.argv[1:5]
w = PdfWriter(clone_from=PdfReader(src))
w.add_metadata({"/Title": titre + " · " + auteur, "/Author": auteur, "/Subject": "Guide offert aux participants de la formation « IA pour Product Owner »", "/Keywords": "IA, Product Owner, user story, priorisation, RGPD, AI Act", "/Creator": auteur})
w.page_mode = "/UseOutlines"
with open(dst, "wb") as f:
    w.write(f)
