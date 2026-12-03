export const studioAddress = "Guwahati, Assam";
export const mapQuery = encodeURIComponent("Guwahati, Assam, India");

const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919954655661").trim();
export const instagramUrl = "https://www.instagram.com/rishika.interior/";
export const instagramHandle = "@rishika.interior";
export const phoneDisplay = "+91 99546 55661";
export const whatsappDisplay = whatsappNumber.startsWith("+") ? whatsappNumber : `+${whatsappNumber}`;

export function whatsappLink(message) {
  if (!/^\+?[1-9]\d{9,14}$/.test(whatsappNumber)) return null;
  return `https://wa.me/${whatsappNumber.replace(/^\+/, "")}?text=${encodeURIComponent(message)}`;
}
