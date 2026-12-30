import { SITE } from '../../data/site';
import type { Messages } from '../en';

export const ui: Messages['ui'] = {
  hours: 'सोम–शनि, सुबह 10 से शाम 7 बजे',

  nav: {
    services: 'सेवाएँ',
    pricing: 'कीमतें',
    how: 'काम का तरीका',
    team: 'टीम',
    faq: 'सवाल-जवाब',
    contact: 'संपर्क',
  },

  header: {
    homeLabel: 'The 1 Stop Solution का होम पेज',
    cta: 'मुफ़्त सलाह लें',
    ctaMenu: 'मुफ़्त सलाह लें',
    openMenu: 'मेन्यू खोलें',
  },

  callNumber: `कॉल करें: ${SITE.phone.display}`,

  whatsapp: {
    chat: 'WhatsApp पर बात करें',
    text: 'नमस्ते, मुझे the1stopsolution.in से आपके बारे में पता चला। मुझे एक प्रोजेक्ट के बारे में बात करनी है।',
  },

  quickContact: {
    chatLabel: 'हमसे WhatsApp पर बात करें',
    barLabel: 'हमसे संपर्क करें',
    call: 'कॉल करें',
    whatsapp: 'WhatsApp',
  },

  hero: {
    cta: 'मुफ़्त सलाह लें',
  },

  breadcrumb: {
    label: 'आप यहाँ हैं',
    home: 'होम',
    services: 'सेवाएँ',
  },

  footer: {
    about: 'वेबसाइट, मोबाइल ऐप, SEO और डिजिटल मार्केटिंग, सब एक ही जगह। हम आपकी वेबसाइट बनाते हैं, उसे Google पर लाते हैं और देखने वालों से आपके लिए पूछताछ लाते हैं।',
    services: 'सेवाएँ',
    explore: 'और देखें',
    demos: 'डेमो वेबसाइट',
    international: 'भारत के बाहर की कीमतें (अंग्रेज़ी में)',
    legal: 'नियम और नीतियाँ',
    contact: 'संपर्क',
    rights: 'सभी अधिकार सुरक्षित।',
    cookieSettings: 'कुकी सेटिंग',
  },

  legal: {
    privacy: 'प्राइवेसी पॉलिसी (अंग्रेज़ी में)',
    terms: 'नियम और शर्तें (अंग्रेज़ी में)',
    refund: 'रिफ़ंड और कैंसिलेशन (अंग्रेज़ी में)',
    disclaimer: 'डिस्क्लेमर और कुकी (अंग्रेज़ी में)',
  },

  socialLabel: (network) => `${network} पर ${SITE.name}`,

  cookies: {
    title: 'इस वेबसाइट पर कुकी',
    textHtml:
      'हम एनालिटिक्स और विज्ञापन वाली कुकी इस्तेमाल करते हैं, ताकि पता चले कि लोग हम तक कैसे पहुँचते हैं और हमारे कौन से विज्ञापन काम कर रहे हैं। आपकी मंज़ूरी के बिना ये बंद रहती हैं। वेबसाइट दोनों तरह से एक जैसी चलती है। <a href="/disclaimer">कुकी पॉलिसी (अंग्रेज़ी में)</a>',
    reject: 'मना करें',
    accept: 'मंज़ूर है',
  },

  needs: {
    'New website': 'नई वेबसाइट',
    'Mobile app': 'मोबाइल ऐप',
    'Online store': 'ऑनलाइन स्टोर',
    'SEO / Google ranking': 'SEO / Google पर ऊपर आना',
    'Google or Meta ads / more leads': 'Google या Meta विज्ञापन / ज़्यादा लीड',
    'Not sure yet': 'अभी तय नहीं है',
  },

  form: {
    eyebrow: 'मुफ़्त सलाह',
    heading: 'बताइए, आपको क्या चाहिए। हम 24 घंटे में जवाब देंगे।',
    lead: 'थोड़ी जानकारी दीजिए। हम आपको सुझाव और अनुमानित कीमत बताएँगे। कोई दबाव नहीं, कोई फ़ालतू मैसेज नहीं।',
    ways: { call: 'कॉल', whatsapp: 'WhatsApp', email: 'ईमेल', office: 'ऑफ़िस', hours: 'समय' },
    optional: '(ज़रूरी नहीं)',
    name: 'आपका नाम',
    phone: 'WhatsApp / फ़ोन नंबर',
    phoneIntl: '(देश के कोड के साथ)',
    email: 'ईमेल',
    business: 'बिज़नेस का नाम',
    need: 'आपको क्या चाहिए?',
    plan: 'पैकेज',
    planNone: 'अभी तय नहीं किया',
    message: 'और कुछ बताना चाहेंगे?',
    messagePlaceholder: 'आपकी वेबसाइट का लिंक, आपका लक्ष्य, कब तक चाहिए...',
    honeypot: 'इसे खाली छोड़ दें',
    sendWhatsapp: 'WhatsApp पर भेजें',
    sendForm: 'पूछताछ भेजें',
    hint: 'WhatsApp खुलेगा और आपका मैसेज लिखा हुआ मिलेगा, बस भेज दीजिए। या यहीं से पूछताछ भेजिए, हम 24 घंटे में जवाब देंगे।',
    noteHtml: 'आपकी जानकारी का इस्तेमाल हम सिर्फ़ आपको जवाब देने के लिए करते हैं। हमारी <a href="/privacy">प्राइवेसी पॉलिसी (अंग्रेज़ी में)</a> देखें।',

    script: {
      nameRequired: 'कृपया अपना नाम लिखें',
      phoneRequired: 'कृपया अपना WhatsApp या फ़ोन नंबर लिखें',
      phoneInvalid: 'कृपया सही मोबाइल नंबर लिखें, जैसे 98765 43210',
      phoneInvalidIntl: 'कृपया देश के कोड के साथ नंबर लिखें, जैसे +44 7700 900123',
      emailInvalid: 'कृपया अपना ईमेल पता जाँच लें',
      sending: 'भेज रहे हैं…',
      failed: `माफ़ कीजिए, आपकी पूछताछ नहीं भेजी जा सकी। कृपया WhatsApp करें या ${SITE.phone.display} पर कॉल करें।`,
      message: {
        from: 'नई पूछताछ:',
        name: 'नाम',
        phone: 'फ़ोन',
        email: 'ईमेल',
        business: 'बिज़नेस',
        needs: 'क्या चाहिए',
        package: 'पैकेज',
        details: 'जानकारी',
      },
    },
  },
};
