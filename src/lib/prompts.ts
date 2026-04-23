/**
 * Prompts for Elementor Pro generation
 * Build prompts para generación de templates de Elementor Pro
 */

export function buildElementorPrompt(params: {
  sections: { type: string; index: number }[];
  url: string;
  colors: string;
  fonts: string;
  notes: string;
  responsive: boolean;
  animations: boolean;
  motion: boolean;
  globalColors: boolean;
  totalHeight: number;
}): string {
  const secList = params.sections.map((s) => `Sección ${s.index + 1}: ${s.type}`).join('\n');

  return `Sos un experto en Elementor Pro para WordPress. Analizá estas ${params.sections.length} imágenes (secciones de una página web en orden de arriba a abajo) y generá un JSON de template de Elementor Pro válido que replique el diseño pixel-perfect.

CONTEXTO:
- URL original: ${params.url || 'no especificada'}
- Colores: ${params.colors || 'detectar de las imágenes'}
- Fuentes: ${params.fonts || 'detectar de las imágenes'}
- Responsive: ${params.responsive}
- Animaciones Pro: ${params.animations}
- Motion effects: ${params.motion}
- Variables globales: ${params.globalColors}
${params.notes ? '- Notas adicionales: ' + params.notes : ''}

SECCIONES (en orden de aparición):
${secList}

INSTRUCCIONES:
1. Usá widgets de Elementor Pro cuando corresponda:
   slides, testimonial-carousel, price-table, portfolio, gallery,
   flip-box, call-to-action, animated-headline, nav-menu, form,
   counter, posts, team-member, image-carousel.
   Widgets free disponibles también: heading, text-editor, button,
   image, icon, icon-box, icon-list, spacer, divider, video.

2. Estructura JSON: cada sección es elType="section" con settings y
   elements (array de columns → cada column tiene elements de widgets).
   IDs únicos de 7 chars hex para cada nodo.

3. En settings de cada widget incluí:
   - typography: typography_font_family, typography_font_size (objeto
     {size, unit}), typography_font_weight, color
   - spacing: padding y margin como objeto
     {top, right, bottom, left, unit: "px", isLinked: false}
   - background: background_background ("classic" o "gradient"),
     background_color (hex)

4. Si globalColors=true, usá __globals__:
   {"color": "globals/colors?id=primary"} en lugar de hex hardcodeado.

5. Para animaciones: _animation (ej: "fadeInUp") y _animation_delay
   (número en ms) en settings del widget.

6. Para responsive: propiedades sufijadas _tablet y _mobile,
   ej: typography_font_size_tablet, padding_tablet.

7. Para motion effects (parallax): añadí motion_fx_motion_fx_scrolling: "yes"
   y motion_fx_translateY_effect_enabled: "yes" en settings de la sección.

8. Para hero con video de fondo: background_background: "video",
   background_video_link: "URL_DEL_VIDEO".

9. Replicá exactamente: colores hex, tamaños px, pesos tipográficos,
   padding/margin, border-radius, box-shadow, z-index donde aplique.

10. Para el widget nav-menu en header, usá settings:
    menu: "primary", layout: "horizontal", pointer: "underline".

Respondé SOLO con el JSON puro válido. Sin markdown, sin backticks,
sin texto previo, sin explicaciones. El primer caracter de tu respuesta
debe ser { y el último }.

ESTRUCTURA BASE:
{
  "version": "0.4",
  "title": "Template Lovable to Elementor Pro",
  "type": "page",
  "content": []
}`;
}

export function buildRefinePrompt(params: {
  sectionIndex: number;
  sectionType: string;
  feedback: string;
  currentTemplate: string;
}): string {
  return `Tenés el template completo de Elementor Pro de una página web.
El usuario quiere cambios específicos en la sección ${params.sectionIndex + 1}
("${params.sectionType}").

FEEDBACK DEL USUARIO:
"${params.feedback}"

TEMPLATE COMPLETO ACTUAL:
${params.currentTemplate}

Generá el JSON completo actualizado incorporando ÚNICAMENTE los cambios
pedidos en la sección ${params.sectionIndex + 1}. No modifiques ninguna otra
sección. Mantené todos los IDs existentes.

Respondé SOLO con el JSON puro. Sin markdown, sin backticks, sin texto extra.`;
}
