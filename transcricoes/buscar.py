"""Busca um termo (regex) nas transcrições e devolve vídeo + minuto + link direto.

Uso: python buscar.py "include.{0,80}mais de um caso" [--max 5] [--filtro "Casos de Uso"]
"""
import argparse
import re
from pathlib import Path

SRT = Path(__file__).parent / "srt"
TEMPO = re.compile(r"(\d\d):(\d\d):(\d\d)[,.]\d+ -->")


def blocos(arquivo):
    """Lista de (segundos, texto) de um .srt."""
    saida = []
    for b in re.split(r"\n\s*\n", arquivo.read_text(encoding="utf-8")):
        m = TEMPO.search(b)
        if not m:
            continue
        h, mi, s = map(int, m.groups())
        txt = " ".join(l for l in b.splitlines()[1:] if "-->" not in l).strip()
        if txt and (not saida or saida[-1][1] != txt):
            saida.append((h * 3600 + mi * 60 + s, txt))
    return saida


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("padrao")
    ap.add_argument("--max", type=int, default=5, help="ocorrências por vídeo")
    ap.add_argument("--filtro", default="", help="só vídeos cujo título contém isso")
    ap.add_argument("--janela", type=int, default=4, help="blocos de legenda unidos")
    a = ap.parse_args()
    rx = re.compile(a.padrao, re.I)
    for f in sorted(SRT.glob("*.srt")):
        nome = f.name.replace(".pt-orig.srt", "")
        m = re.match(r"\d{8} - (.*) \[([\w-]{11})\]$", nome)
        if not m or a.filtro.lower() not in m.group(1).lower():
            continue
        titulo, vid = m.groups()
        bs, achou, ultimo = blocos(f), 0, -999
        for i in range(len(bs)):
            trecho = " ".join(t for _, t in bs[i:i + a.janela])
            if rx.search(trecho) and bs[i][0] - ultimo > 30:
                seg = bs[i][0]
                print(f"{titulo} @ {seg // 60:02d}:{seg % 60:02d}  https://youtu.be/{vid}?t={seg}")
                print(f"    …{trecho[:260]}…")
                ultimo, achou = seg, achou + 1
                if achou >= a.max:
                    break


if __name__ == "__main__":
    main()
