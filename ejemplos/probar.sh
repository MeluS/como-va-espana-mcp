#!/bin/sh
# Prueba el servidor sin asistente: lista las herramientas y pide la tasa de paro.
URL=https://comovaespana.es/mcp
H1='content-type: application/json'
H2='accept: application/json, text/event-stream'

curl -s "$URL" -H "$H1" -H "$H2" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
echo
curl -s "$URL" -H "$H1" -H "$H2" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"consultar_indicador","arguments":{"indicador":"tasa-paro","max_puntos":8}}}'
echo
