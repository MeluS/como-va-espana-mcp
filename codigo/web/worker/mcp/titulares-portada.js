/** Una captura de portada solo se reutiliza mientras sus hechos sigan vigentes. No interpreta texto libre. */
export function portadaVigente(semana, ahora = Date.now()) {
  // Solo se admite el contrato editorial revisado; una captura de otra versión exige recompilar.
  if (semana?.method !== 'plantillas' || semana.editorial_version !== 3 || !Array.isArray(semana.headlines)) return null;
  const generado = Date.parse(semana.updated_at);
  if (!Number.isFinite(generado) || generado > ahora) return null;
  const ids = new Set();
  const titulares = semana.headlines.filter((h) => {
    if (!h || typeof h.id !== 'string' || ids.has(h.id) || !h.title || !h.summary || !h.period || !h.period_label || !h.source?.name || !/^https?:\/\//.test(h.source?.url ?? '')) return false;
    if (!Number.isFinite(Date.parse(h.valid_until)) || Date.parse(h.valid_until) <= ahora) return false;
    ids.add(h.id);
    return true;
  });
  if (!titulares.length) return null;
  return {
    titular: titulares[0].title,
    metodo: 'plantillas', version_editorial: semana.editorial_version, generado: semana.updated_at,
    titulares,
    puntos: titulares.map((h) => ({
      texto: `${h.title}. ${h.summary}`, indicador: h.id, periodo: h.period, texto_periodo: h.period_label,
      fuente: h.source, estado: h.status, publicado_fuente: h.published_at,
      observado_en_web: h.observed_at, recogido: h.retrieved_at, valido_hasta: h.valid_until,
    })),
    nota: 'Selección automática mediante reglas y plantillas; cada titular cuenta un hecho con su periodo y fuente. La recogida no acredita la fecha de publicación de la fuente.',
  };
}
