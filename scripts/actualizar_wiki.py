#!/usr/bin/env python3
"""Rehace las páginas de la wiki que salen del propio servidor MCP.

Pregunta a https://comovaespana.es/mcp qué herramientas y qué guiones tiene y escribe
`wiki/Herramientas.md`: cada herramienta con su descripción completa y sus parámetros, tal
como los ve el asistente. Las demás páginas de `wiki/` se escriben a mano.

Lo lanza cada día .github/workflows/actualizar.yml, justo después del README; también se
puede lanzar a mano:

    python3 scripts/actualizar_wiki.py

Solo usa la biblioteca estándar de Python.
"""
from pathlib import Path

from actualizar_readme import GRUPOS, celda, llamar

PAGINA = Path(__file__).resolve().parent.parent / "wiki" / "Herramientas.md"
TIPOS = {"string": "texto", "integer": "número entero", "number": "número", "boolean": "sí o no (`true`/`false`)",
         "array": "lista", "object": "objeto"}


def tipo(s):
    t = TIPOS.get(s.get("type"), s.get("type", ""))
    if s.get("enum"):
        return "uno de: " + ", ".join(f"`{v}`" for v in s["enum"])
    if s.get("type") == "array":
        dentro = s.get("items", {})
        t = "lista de " + (TIPOS.get(dentro.get("type"), "valores") if not dentro.get("enum") else
                           "valores entre " + ", ".join(f"`{v}`" for v in dentro["enum"]))
        if s.get("maxItems"):
            t += f" (hasta {s['maxItems']})"
    elif "minimum" in s and "maximum" in s:
        t += f", de {s['minimum']} a {s['maximum']}"
    elif "minimum" in s:
        t += f", desde {s['minimum']}"
    return t


def ancla(nombre):
    return nombre.lower()


def bloque(t):
    props = t.get("inputSchema", {}).get("properties", {})
    oblig = set(t.get("inputSchema", {}).get("required", []))
    out = [f"### `{t['name']}`", ""]
    if t.get("title"):
        out += [f"**{t['title']}**", ""]
    out += [t["description"].strip(), ""]
    if props:
        out += ["| Parámetro | Tipo | Obligatorio | Qué es |", "|---|---|---|---|"]
        for n, s in props.items():
            out.append(f"| `{n}` | {celda(tipo(s))} | {'sí' if n in oblig else 'no'} | {celda(s.get('description', ''))} |")
        out.append("")
    else:
        out += ["No lleva parámetros.", ""]
    return out


def main():
    tools = llamar("tools/list")["tools"]
    try:
        prompts = llamar("prompts/list").get("prompts", [])
    except Exception:  # noqa: BLE001 - los guiones son un extra: sin ellos la página sale igual
        prompts = []
    por_nombre = {t["name"]: t for t in tools}
    grupos, vistas = [], set()
    for grupo, lista in GRUPOS:
        nombres = [n for n, _ in lista if n in por_nombre]
        vistas.update(nombres)
        if nombres:
            grupos.append((grupo, nombres))
    otras = [t["name"] for t in tools if t["name"] not in vistas]
    if otras:
        grupos.append(("Otras", otras))

    out = ["# Herramientas", "",
           "> Esta página se rehace sola cada día preguntando al servidor (`scripts/actualizar_wiki.py`). "
           "Cada descripción es la misma que lee el asistente.", "",
           f"El servidor tiene **{len(tools)} herramientas**, todas de solo lectura: no cambian nada, no guardan nada y "
           "dan siempre lo mismo con los mismos datos. El asistente elige cuál usar; no hace falta saber sus nombres. "
           "Si quieres ver qué combinación de herramientas encaja con cada tipo de pregunta, mira [Recetas](Recetas.md).", ""]
    out += ["## Índice", ""]
    for grupo, nombres in grupos:
        out.append(f"- **{grupo}:** " + ", ".join(f"[`{n}`](#{ancla(n)})" for n in nombres))
    out.append("")
    for grupo, nombres in grupos:
        out += [f"## {grupo}", ""]
        for n in nombres:
            out += bloque(por_nombre[n])
    if prompts:
        out += ["## Guiones (*prompts*)", "",
                "Algunos programas (Claude, VS Code) los ofrecen como atajos: piden lo que falta y lanzan la consulta.", "",
                "| Guion | Qué hace | Pide |", "|---|---|---|"]
        for p in prompts:
            args = ", ".join(f"`{a['name']}`" + ("" if a.get("required") else " (opcional)") for a in p.get("arguments", [])) or "nada"
            out.append(f"| `{p['name']}` | {celda(p.get('description', ''))} | {args} |")
        out.append("")
    PAGINA.parent.mkdir(exist_ok=True)
    PAGINA.write_text("\n".join(out).rstrip() + "\n", encoding="utf-8")
    print(f"Wiki al día: {len(tools)} herramientas y {len(prompts)} guiones")


if __name__ == "__main__":
    main()
