import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      langName: "English",
      title: "Doctor Appointment Booking",
      subtitle: "Select a date and book your queue token",
      bookFor: "Who is this booking for?",
      forSelf: "Booking for Myself",
      forOther: "Booking for a Patient",
      patientFirstName: "Patient First Name",
      patientLastName: "Patient Last Name",
      patientAge: "Patient Age",
      patientPhone: "Patient Mobile Number (SMS recipient)",
      bookerPhone: "Your Mobile Number (Booker)",
      appointmentDate: "Appointment Date",
      submitBtn: "Click Here to Book Token",
      bookingSuccess: "Booking Successful!",
      tokenNumber: "Your Token Number",
      smsNotice: "A confirmation SMS has been sent to your mobile number.",
      required: "Required",
      errorMsg: "Failed to process booking. Please try again.",
    },
  },
  si: {
    translation: {
      langName: "සිංහල",
      title: "වෛද්‍ය හමුවීම් වෙන්කිරීම",
      subtitle: "දිනයක් තෝරා ඔබගේ ටෝකන් අංකය වෙන්කර ගන්න",
      bookFor: "වෙන්කිරීම කා සඳහාද?",
      forSelf: "මම සඳහාම වේ",
      forOther: "වෙනත් අයෙකු සඳහා වේ",
      patientFirstName: "රෝගියාගේ මුල් නම",
      patientLastName: "රෝගියාගේ වාසගම",
      patientAge: "රෝගියාගේ වයස",
      patientPhone: "රෝගියාගේ දුරකථන අංකය (SMS ලැබෙන අංකය)",
      bookerPhone: "ඔබගේ දුරකථන අංකය (ලියාපදිංචි කරන්නා)",
      appointmentDate: "වෙන්කරන දිනය",
      submitBtn: "ටෝකනය වෙන්කිරීමට මෙතන ක්ලික් කරන්න",
      bookingSuccess: "වෙන්කිරීම සාර්ථකයි!",
      tokenNumber: "ඔබගේ ටෝකන් අංකය",
      smsNotice: "තහවුරු කිරීමේ SMS පණිවිඩයක් ඔබගේ දුරකථනයට යවන ලදී.",
      required: "අනිවාර්යයි",
      errorMsg: "වෙන්කිරීම අසාර්ථක විය. නැවත උත්සාහ කරන්න.",
    },
  },
  ta: {
    translation: {
      langName: "தமிழ்",
      title: "மருத்துவர் முன்பதிவு",
      subtitle: "தேதியைத் தேர்ந்தெடுத்து உங்கள் டோக்கனைப் பெறுங்கள்",
      bookFor: "யாரோ முன்பதிவு செய்கிறார்கள்?",
      forSelf: "எனக்காக",
      forOther: "மற்றொருவருக்காக",
      patientFirstName: "நோயாளி முதல் பெயர்",
      patientLastName: "நோயாளி கடைசி பெயர்",
      patientAge: "நோயாளி வயது",
      patientPhone: "நோயாளி மொபைல் எண் (SMS வர)",
      bookerPhone: "உங்கள் மொபைல் எண்",
      appointmentDate: "முன்பதிவு தேதி",
      submitBtn: "டோக்கன் பெற இங்கே கிளிக் செய்யவும்",
      bookingSuccess: "முன்பதிவு வெற்றி!",
      tokenNumber: "உங்கள் டோக்கன் எண்",
      smsNotice: "உறுதிப்படுத்தல் SMS உங்கள் மொபைலுக்கு அனுப்பப்பட்டது.",
      required: "தேவை",
      errorMsg: "முன்பதிவு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
