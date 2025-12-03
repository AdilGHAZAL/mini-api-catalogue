def addition(a, b):
    return a + b

def maximum(a, b, c):
    return max(a, b, c)

def format_nom(nom, prenom):
    nom_f = (nom or "").strip().upper()
    prenom_f = (prenom or "").strip().capitalize()
    return f"{nom_f} {prenom_f}".strip()
