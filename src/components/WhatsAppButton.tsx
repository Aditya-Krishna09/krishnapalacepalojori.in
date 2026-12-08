import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import {
  createWhatsAppUrl,
  getBanquetInquiryMessage,
  getDiningInquiryMessage,
  getGeneralInquiryMessage,
  getStayInquiryMessage,
} from "@/lib/whatsapp";

const WhatsAppButton = () => {
  const { pathname } = useLocation();
  const message =
    pathname === "/rooms"
      ? getStayInquiryMessage()
      : pathname === "/banquets"
        ? getBanquetInquiryMessage()
        : pathname === "/dining"
          ? getDiningInquiryMessage()
          : getGeneralInquiryMessage();

  return (
    <a
      href={createWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
};

export default WhatsAppButton;
