// Constantes centrais do 71Burguer (HANDOFF).
// Mantém o link do WhatsApp em um único lugar (DRY) para todos os CTAs.

export const WHATSAPP_NUMBER = "5571997248727";

// Mensagem pré-preenchida do HANDOFF — encodada para um link válido.
const WHATSAPP_MESSAGE = "Olá! Quero fazer um pedido na 71Burguer 😋";

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

export const SITE = {
  name: "71Burguer",
  tagline: "Três carnes. Muito cheddar.",
  location: "Pituba, Salvador — BA",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappLink: WHATSAPP_LINK,
} as const;
