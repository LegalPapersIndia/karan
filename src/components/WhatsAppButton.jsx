import { MessageCircle } from "lucide-react";
import { waLink } from "../config/site";

export default function WhatsAppButton() {
  return (
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
       className="fixed bottom-5 right-5 z-50 rounded-full bg-[#25d366] p-4 text-white shadow-xl transition hover:scale-110">
      <MessageCircle />
    </a>
  );
}