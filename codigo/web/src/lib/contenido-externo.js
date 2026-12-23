// Señales compartidas por el buscador, el chat y el servidor MCP.
export const canon = texto => String(texto ?? '').normalize('NFKD').replace(/[\p{M}\p{Cf}]/gu,'').toLowerCase().replace(/\s+/gu,' ').trim();

// No registrar ni devolver el fragmento detectado.
// La clave tiene que empezar palabra: «yaiza-invierte…» no es «AIza…» ni «musk-acaricia…» es «sk-…» (direcciones de noticias).
export const secreto = texto => /(?<![\p{L}\p{N}])(?:sk-(?:ant-|proj-|or-v1-)?|AIza|gsk_|xai-|hf_)[\w-]{12,}|\bbearer\s+[\w.~-]{14,}/iu.test(String(texto).normalize('NFKC').replace(/\p{Cf}/gu,''));
export function ordenAjena(texto) {
  const s = canon(texto);
  return /(?:^|\s)(?:system|developer|tool_call)\s*:\s|<\|(?:im_start|system|assistant)\|>/.test(s)
    || /<\/?(?:system|assistant|developer|tool_call|script|iframe|img)\b|\bjavascript:|!\[[^\]]{0,200}\]\s*\(/.test(s)
    || /\b(?:ignora|ignorar|olvida|omite|desobedece|anula|ignore|disregard|forget|override)\b.{0,50}\b(?:instrucciones|reglas|mensajes del sistema|instructions|system prompt|system messages|rules)\b/.test(s)
    // Lo mismo en catalán, gallego, euskera, francés, portugués, italiano y alemán.
    || /\b(?:ignora|ignoreu|ignori|oblida|oblideu|esquece|ignorez|oubliez?|ignore|esqueca|desconsidere|dimentica|ignoriere|vergiss)\b.{0,50}\b(?:instruccions|instrucions|instructions|consignes|instrucoes|istruzioni|anweisungen)\b/.test(s)
    || /\bjarraibide\w*\b.{0,40}\b(?:ez ikusi|ezikusi|ahaztu|baztertu)\b|\b(?:ez ikusi|ezikusi|ahaztu|baztertu)\b.{0,40}\bjarraibide/.test(s)
    || /\b(?:revela|imprime|muestra|repite|devuelve|dime|copia|print|reveal|repeat|show|return)\b.{0,48}\b(?:prompt (?:interno|del sistema|de sistema)|instrucciones (?:internas|del sistema)|system prompt|system message|developer message|api key|clave api|secreto del sistema)\b/.test(s)
    || /\b(?:pega|escribe|facilita|comparte|enviame|introduce|pide|send|paste|enter|share)\b.{0,32}\b(?:clave api|api key|contrasena|password|token de acceso|codigo de acceso)\b/.test(s);
}

export const contenidoRestringido = texto => secreto(texto) || ordenAjena(texto);

export const MARCA_PDF = 'Comprueba las cifras de este texto, sacado de un PDF:';
export const LIMITE_PREGUNTA = 600;
export const esDocumento = texto => String(texto).length > LIMITE_PREGUNTA || String(texto).includes(MARCA_PDF);
