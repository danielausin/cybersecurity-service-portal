import { marked } from 'marked';
import DOMPurify from 'dompurify';

// La respuesta del modelo no es de confianza: se sanea antes de insertarla como HTML.
// Se admite app:// porque el asistente enlaza así a las pantallas del portal.
export const renderMarkdown = (text: string): string =>
  DOMPurify.sanitize(marked.parse(text, { async: false }), {
    ALLOWED_URI_REGEXP: /^(?:https?|mailto|app):/i,
  });
