# MCP server source code

*[Español](LEEME.md)*

This is the code that runs the ¿Cómo va España? MCP server at `https://comovaespana.es/mcp`. It is published for transparency, so that anyone can see where each answer comes from, how it is calculated and what is stored about the people who use it.

**It is an automatic copy.** The code lives in the website's repository, which is private, and every time something in the MCP changes it is copied here automatically, with the same paths. What you see is what is running. Before each copy, a check makes sure no secret, key or private data slips through, and people's names are removed from code comments. [`ficheros.json`](ficheros.json) lists what is copied and the versions of the npm packages.

The code and its comments are in Spanish, like the rest of the project.

## What's here

| Folder | What it does |
| --- | --- |
| [`web/worker/mcp/`](web/worker/mcp/) | The server: a Cloudflare Worker. [`index.js`](web/worker/mcp/index.js) registers the tools, the instructions and the usage limit; each file groups some tools (`herramientas.js` indicators and territories, `politica.js` Government, Congress, elections and laws, `actualidad.js` summary, press and in-depth sections, `directo.js` direct queries to INE, Eurostat and the Bank of Spain, `conectores.js` `search` and `fetch` for ChatGPT). |
| [`web/src/lib/mcp-data.ts`](web/src/lib/mcp-data.ts), [`mcp-apartados.ts`](web/src/lib/mcp-apartados.ts), [`mcp-grupos.ts`](web/src/lib/mcp-grupos.ts) and [`web/src/pages/mcp-datos/`](web/src/pages/mcp-datos/) | They prepare the data the server reads. The server does not calculate figures: it reads files generated when the website is built, the same ones that feed its pages, so the MCP and the website always say the same thing. |
| [`web/src/lib/`](web/src/lib/) (the rest) | Functions shared with the website (number formatting, territories, records, polls…) that the server imports. |
| [`ingest/`](ingest/) | The few pieces of the data download that the server imports: each series' reference to its original source and some auxiliary tables. |
| [`web/worker/pruebas/`](web/worker/pruebas/) | Tests: `mcp.mjs` makes hundreds of calls and checks every returned link; `cobertura.mjs` fails if the website shows something the MCP does not give, or with a different period. |

## What's not here

- The data: it is downloaded every night from the official sources and is available in the [open API](https://comovaespana.es/datos-abiertos/#api).
- The data download, the rest of the website and the account configuration, which remain in the private repository.

That is why this copy does not run on its own: it lacks the website's compiled data. You don't need anything from here to use the server; the address `https://comovaespana.es/mcp` is enough.

## What it stores about users

[`index.js`](web/worker/mcp/index.js) keeps a counter by day, tool and type of client. [`control.js`](web/worker/mcp/control.js) enforces the per-minute limit with a daily fingerprint of the connection (a SHA-256 hash with a secret key, from which the IP address cannot be recovered), deleted once the minute is over. Questions and answers are not stored. More in the [privacy policy](https://comovaespana.es/privacidad/#mcp) (in Spanish).

## Licence

The code in this folder is published under the [MIT](LICENSE) licence: you can use, copy and modify it as long as you keep the copyright notice. The project's data and texts remain under [CC BY 4.0](../LICENSE).

Found a mistake? Open an *issue* in this repository or [let us know on the website](https://comovaespana.es/erratas/#avisar).
