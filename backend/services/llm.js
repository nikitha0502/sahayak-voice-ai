async function generateResponse(userQuery, context, userMemory, language = "en") {
  const q = userQuery.toLowerCase();

  if (language === "hi") {
    if (q.includes("इलाज") || q.includes("अस्पताल")) return "आयुष्मान भारत योजना में आपको 5 लाख रुपये तक का मुफ्त इलाज मिलता है। बस आधार कार्ड लेकर नजदीकी सरकारी अस्पताल जाएं। क्या आप और जानना चाहते हैं?";
    if (q.includes("किसान")) return "पीएम किसान योजना के तहत आपको हर साल 6000 रुपये मिलेंगे। क्या मैं आवेदन में मदद करूं?";
    if (q.includes("गैस")) return "उज्ज्वला योजना गरीब परिवारों को मुफ्त एलपीजी गैस कनेक्शन प्रदान करती है। अपने बीपीएल राशन कार्ड और आधार कार्ड के साथ निकटतम गैस एजेंसी पर जाएं।";
    if (q.includes("लोन") || q.includes("व्यापार")) return "मुद्रा योजना के तहत छोटे व्यवसायों के लिए लोन उपलब्ध है।";
    return "माफ़ करें, मैं अभी केवल कुछ ही योजनाओं को समझ सकता हूँ। क्या आप किसान योजना के बारे में जानना चाहते हैं?";
  }

  if (language === "ta") {
    if (q.includes("சிகிச்சை") || q.includes("மருத்துவமனை")) return "ஆயுஷ்மான் பாரத் 5 லட்சம் ரூபாய் வரை இலவச மருத்துவ சிகிச்சையை வழங்குகிறது. விண்ணப்பிக்க உங்கள் ஆதார் அட்டையுடன் எந்த அரசு மருத்துவமனைக்கும் செல்லலாம்.";
    if (q.includes("விவசாயி") || q.includes("விவசாயம்")) return "பிஎம் கிசான் விவசாயிகளுக்கு ஆண்டுக்கு 6000 ரூபாயை நேரடியாக அவர்கள் வங்கிக் கணக்கில் வழங்குகிறது.";
    if (q.includes("கேஸ்")) return "உஜ்வலா யோஜனா ஏழை குடும்பங்களுக்கு இலவச எல்பிஜி எரிவாயு இணைப்புகளை வழங்குகிறது.";
    if (q.includes("கடன்") || q.includes("தொழில்")) return "சிறு தொழில் கடன்கள் முத்ரா யோஜனாவில் கிடைக்கின்றன.";
    return "என்னிடம் இப்போது சில திட்டங்கள் மட்டுமே உள்ளன. பிஎம் கிசான் பற்றி தெரிந்து கொள்ள வேண்டுமா?";
  }

  // default English
  if (q.includes("farmer") || q.includes("kisan") || q.includes("agriculture")) {
    return "PM-KISAN gives farmers 6000 rupees every year directly to their bank account. You just need an Aadhaar card and land documents. Want me to tell you how to apply?";
  }
  if (q.includes("hospital") || q.includes("treatment") || q.includes("health")) {
    return "Ayushman Bharat provides up to 5 lakh rupees of free medical treatment. You can visit any government hospital with your Aadhaar card to apply.";
  }
  if (q.includes("gas") || q.includes("cylinder")) {
    return "Ujjwala Yojana provides free LPG gas connections to poor families. Go to the nearest gas agency with your BPL ration card and Aadhaar card.";
  }
  if (q.includes("home loan") || q.includes("subsidy") || q.includes("house")) {
    return "PM Awas Yojana helps you get a subsidy for building or buying a home. Make sure you apply through visit your local block office.";
  }
  if (q.includes("business") || q.includes("loan") || q.includes("mudra")) {
    return "MUDRA Yojana provides small business loans up to 10 Lakh rupees without collateral. You can apply at any commercial bank.";
  }
  
  return "I can help you with PM Kisan, Ayushman Bharat, Ujjwala Yojana, MUDRA loan, and more. Which one would you like to know about?";
}

module.exports = { generateResponse };
