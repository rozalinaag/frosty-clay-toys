/** WhatsApp number in international format (US +1), digits only. */
export const WHATSAPP_NUMBER = "13477308852";
export const WHATSAPP_DISPLAY = "(347) 730-8852";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
