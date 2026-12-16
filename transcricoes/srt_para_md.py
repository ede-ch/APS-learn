"""Converte as legendas .srt (transcricoes/srt) em arquivos .md de texto limpo (transcricoes/md)."""
import re
import sys
from pathlib import Path

base = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).parent)
src, dst = base / "srt", base / "md"
dst.mkdir(exist_ok=True)

for f in sorted(src.glob("*.srt")):
    linhas, anterior = [], None
    for bloco in re.split(r"\n\s*\n", f.read_text(encoding="utf-8")):
        partes = bloco.strip().splitlines()
        texto = " ".join(l.strip() for l in partes if l.strip() and not l.strip().isdigit() and "-->" not in l)
        texto = re.sub(r"<[^>]+>", "", texto).strip()
        if texto and texto != anterior:
            linhas.append(texto)
            anterior = texto
    # remove repetições de legendas automáticas (cada linha costuma repetir o fim da anterior)
    palavras = []
    for t in linhas:
        w = t.split()
        k = min(len(w), len(palavras))
        while k > 0 and palavras[-k:] != w[:k]:
            k -= 1
        palavras.extend(w[k:])
    corpo = " ".join(palavras)
    m = re.match(r"(\d{8}) - (.*) \[([\w-]{11})\]", f.stem.replace(".pt-orig", ""))
    data, titulo, vid = m.groups() if m else ("", f.stem, "")
    cab = f"# {titulo}\n\n- Vídeo: https://www.youtube.com/watch?v={vid}\n- Publicado: {data[:4]}-{data[4:6]}-{data[6:]}\n\n"
    # quebra em parágrafos de ~120 palavras para facilitar a leitura
    pw = corpo.split()
    paras = [" ".join(pw[i:i + 120]) for i in range(0, len(pw), 120)]
    (dst / f"{f.stem.replace('.pt-orig', '')}.md").write_text(cab + "\n\n".join(paras) + "\n", encoding="utf-8")
    print("ok")
