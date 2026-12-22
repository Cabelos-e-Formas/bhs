/** Approved website catalog sent to Eduardo on 2026-12-09.
 * All numeric prices are minimums in USD; null requires a consultation.
 * Keep amounts shared across locales to avoid inconsistent pricing.
 */
export type ServiceLocale = 'en' | 'pt' | 'es';
type LocalizedName = Record<ServiceLocale, string>;
type ServiceItem = { name: LocalizedName; price: number | null };
type ServiceGroup = { id: string; title: LocalizedName; items: ServiceItem[] };

const name = (en: string, pt: string, es: string): LocalizedName => ({ en, pt, es });
const item = (en: string, pt: string, es: string, price: number | null): ServiceItem => ({ name: name(en, pt, es), price });

export const servicePricing: Record<'hair' | 'events' | 'nails', ServiceGroup[]> = {
  hair: [
    {
      id: 'highlights', title: name('Highlights & Balayage', 'Mechas e Balayage', 'Mechas y Balayage'),
      items: [
        item('Full Highlights', 'Mechas completas', 'Mechas completas', 295),
        item('Face-Framing Highlights', 'Mechas no contorno do rosto', 'Mechas alrededor del rostro', 180),
        item('Balayage', 'Balayage', 'Balayage', null),
        item('Color Correction', 'Correção de cor', 'Corrección de color', null),
      ],
    },
    {
      id: 'smoothing', title: name('Smoothing & Keratin Treatments', 'Alisamento e tratamentos com queratina', 'Alisado y tratamientos de queratina'),
      items: [
        item('Brazilian Smoothing Treatment', 'Progressiva brasileira', 'Alisado brasileño', 180),
        item('Root Smoothing Treatment', 'Progressiva na raiz', 'Alisado de raíz', 150),
        item('Express Smoothing Treatment', 'Alisamento express', 'Alisado exprés', 120),
        item('Brazilian Blowout®', 'Brazilian Blowout®', 'Brazilian Blowout®', 250),
        item('Hair Botox', 'Botox capilar', 'Bótox capilar', 180),
      ],
    },
    {
      id: 'color', title: name('Hair Color', 'Coloração', 'Coloración'),
      items: [
        item('Root Touch-Up', 'Retoque de raiz', 'Retoque de raíz', 65),
        item('All-Over Color', 'Coloração total', 'Coloración completa', 80),
        item('Hair Toner', 'Tonalização', 'Matización', 80),
        item('Hair Gloss', 'Banho de brilho', 'Baño de brillo', 65),
        item('Personal Color Analysis', 'Análise de coloração pessoal', 'Análisis de color personal', 60),
      ],
    },
    {
      id: 'cuts', title: name('Haircuts', 'Cortes', 'Cortes de cabello'),
      items: [
        item('Maintenance Haircut', 'Corte de manutenção', 'Corte de mantenimiento', 35),
        item("Classic Women's Haircut", 'Corte feminino clássico', 'Corte clásico femenino', 50),
        item('Transformation Haircut', 'Corte de transformação', 'Corte de transformación', 65),
        item('Haircut & Blowout', 'Corte e escova', 'Corte y secado', 90),
        item('Men’s Haircut', 'Corte masculino', 'Corte masculino', 35),
        item('Kids’ Haircut (10 & Under)', 'Corte infantil (até 10 anos)', 'Corte infantil (hasta 10 años)', 35),
      ],
    },
    {
      id: 'styling', title: name('Blowouts & Styling', 'Escovas e finalização', 'Secado y peinado'),
      items: [
        item('Short Hair Blowout', 'Escova em cabelo curto', 'Secado de cabello corto', 25),
        item('Medium Hair Blowout', 'Escova em cabelo médio', 'Secado de cabello mediano', 35),
        item('Long Hair Blowout', 'Escova em cabelo longo', 'Secado de cabello largo', 45),
        item('Blowout & Curls', 'Escova com cachos', 'Secado con rizos', 55),
      ],
    },
    {
      id: 'treatments', title: name('Hair & Scalp Treatments', 'Tratamentos capilares e do couro cabeludo', 'Tratamientos capilares y del cuero cabelludo'),
      items: [
        item('Deep Conditioning Treatment', 'Hidratação profunda', 'Hidratación profunda', 45),
        item('Hair Reconstruction', 'Reconstrução capilar', 'Reconstrucción capilar', 65),
        item('Metal Detox Treatment', 'Tratamento Metal Detox', 'Tratamiento Metal Detox', 65),
        item('Scalp Detox', 'Detox do couro cabeludo', 'Detox del cuero cabelludo', 65),
        item('Ozone Hair Treatment', 'Tratamento capilar com ozônio', 'Tratamiento capilar con ozono', 45),
        item('Hair Therapy', 'Terapia capilar', 'Terapia capilar', null),
      ],
    },
    {
      id: 'extensions', title: name('Hair Extensions', 'Extensões capilares', 'Extensiones de cabello'),
      items: [
        item('Hair Extensions (Mega Hair)', 'Mega Hair (extensão capilar)', 'Extensiones de cabello (Mega Hair)', 450),
        item('Hair Extension Maintenance', 'Manutenção de Mega Hair', 'Mantenimiento de extensiones', 45),
        item('Keratin Bond Extensions', 'Extensões com queratina', 'Extensiones con queratina', null),
      ],
    },
  ],
  events: [
    {
      id: 'bridal', title: name('Bridal & Special Events', 'Noivas e eventos especiais', 'Novias y eventos especiales'),
      items: [
        item('Half-Up Hairstyle', 'Penteado semipreso', 'Peinado semirrecogido', 65),
        item('Special Event Hairstyle', 'Penteado para eventos', 'Peinado para eventos', 120),
        item('Professional Makeup', 'Maquiagem profissional', 'Maquillaje profesional', 90),
        item('Bridal Hairstyle', 'Penteado de noiva', 'Peinado de novia', 250),
        item('Bridal Beauty Package', 'Pacote de beleza para noivas', 'Paquete de belleza para novias', null),
      ],
    },
  ],
  nails: [
    {
      id: 'nail-care', title: name('Nail Care', 'Cuidados com as unhas', 'Cuidado de uñas'),
      items: [
        item('Brazilian Manicure', 'Manicure brasileira', 'Manicura brasileña', 25),
        item('Pedicure', 'Pedicure', 'Pedicura', 35),
        item('Manicure & Pedicure', 'Manicure e pedicure', 'Manicura y pedicura', 60),
        item('Acrylic Nails', 'Unhas acrílicas', 'Uñas acrílicas', 80),
      ],
    },
  ],
};
