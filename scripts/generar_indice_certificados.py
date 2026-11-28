#!/usr/bin/env python3
"""
Genera el índice estático de certificados (assets/js/certificados-index.js)
a partir de uno o varios archivos CSV de participantes validados.

Privacidad:
  Los correos electrónicos o documentos de identidad NUNCA se guardan en texto plano.
  Solo se almacena el hash SHA-256 de (anio|tipo|identificador_normalizado|flisolmedellin).

Formato CSV esperado (encabezados obligatorios: identificador, nombre, tipo, anio):
  identificador,nombre,tipo,anio,detalle,fecha_texto,sede
  persona@ejemplo.com,Ana María Gómez,ASISTENTE,2027,,Sábado 24 de abril de 2027,Medellín - Colombia

Uso:
  python3 scripts/generar_indice_certificados.py scripts/ejemplo-asistentes-2027.csv
"""

import csv
import hashlib
import json
import sys
from pathlib import Path

SALT = "flisolmedellin"
OUT_PATH = Path(__file__).resolve().parent.parent / "assets" / "js" / "certificados-index.js"


def normalize_id(raw: str) -> str:
    return "".join(raw.strip().lower().split())


def compute_hash(anio: str, tipo: str, identificador: str) -> str:
    payload = f"{anio.strip()}|{tipo.strip().upper()}|{normalize_id(identificador)}|{SALT}"
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def make_code(anio: str, digest: str) -> str:
    return f"FLISOL-MED-{anio}-{digest[:8].upper()}"


def main(csv_files):
    records = []
    seen_hashes = set()

    for csv_file in csv_files:
        path = Path(csv_file)
        if not path.exists():
            print(f"Error: no existe el archivo {path}", file=sys.stderr)
            sys.exit(1)

        with path.open("r", encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            for idx, row in enumerate(reader, start=2):
                ident = (row.get("identificador") or "").strip()
                nombre = (row.get("nombre") or "").strip()
                tipo = (row.get("tipo") or "").strip().upper()
                anio = (row.get("anio") or "").strip()
                detalle = (row.get("detalle") or "").strip()
                fecha_texto = (row.get("fecha_texto") or "").strip()
                sede = (row.get("sede") or "Medellín, Colombia").strip()

                if not (ident and nombre and tipo and anio):
                    print(f"Aviso: fila {idx} incompleta en {path}, omitida.", file=sys.stderr)
                    continue

                digest = compute_hash(anio, tipo, ident)
                if digest in seen_hashes:
                    continue
                seen_hashes.add(digest)

                records.append({
                    "hash": digest,
                    "nombre": nombre,
                    "tipo": tipo,
                    "anio": anio,
                    "detalle": detalle,
                    "fecha": fecha_texto or f"Edición {anio}",
                    "sede": sede,
                    "codigo": make_code(anio, digest),
                })

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    header = (
        "// Archivo generado automáticamente por scripts/generar_indice_certificados.py\n"
        "// No contiene correos ni documentos en texto plano (solo hashes SHA-256).\n"
    )
    js_body = f"{header}window.FLISOL_CERTIFICADOS = {json.dumps(records, ensure_ascii=False, indent=2)};\n"
    OUT_PATH.write_text(js_body, encoding="utf-8")
    print(f"Índice generado en {OUT_PATH} con {len(records)} registro(s).")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python3 scripts/generar_indice_certificados.py <archivo1.csv> [archivo2.csv ...]")
        sys.exit(1)
    main(sys.argv[1:])
