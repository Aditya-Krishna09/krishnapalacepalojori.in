const WHATSAPP_NUMBER = "919939140758";

export const createWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const getStayInquiryMessage = (roomName?: string) =>
  roomName
    ? `I would like to book the ${roomName}.`
    : "I would like to book a room.";

export const getBanquetInquiryMessage = () =>
  "I would like to book a banquet hall.";

export const getEventPlanningMessage = () =>
  "I would like to plan an event.";

export const getDiningInquiryMessage = () =>
  "I would like to enquire about dining.";

export const getGeneralInquiryMessage = () =>
  "I have a general inquiry.";
