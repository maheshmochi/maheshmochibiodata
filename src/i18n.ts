import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: { about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Timeline', contact: 'Contact' },
      hero: { greeting: 'Hi, I am', role: 'Frontend Developer & B.Sc. IT Student', cta: 'View My Work' },
      about: { title: 'About Me', p1: "I'm Mahesh Mochi, a B.Sc. IT student at HNGU focused on Frontend Development using React.js, JavaScript, HTML5, and CSS3." },
      skills: { title: 'Technical Skills' },
      projects: { title: 'Featured Projects', live: 'Live Demo', github: 'GitHub' },
      experience: { title: 'Experience & Education' },
      terminal: { title: 'Developer Terminal', instruction: "Type 'help' to see available commands." },
      contact: { title: 'Get in Touch' },
    },
  },
  hi: {
    translation: {
      nav: { about: 'मेरे बारे में', skills: 'कौशल', projects: 'प्रोजेक्ट्स', experience: 'अनुभव', contact: 'संपर्क करें' },
      hero: { greeting: 'नमस्ते, मैं हूँ', role: 'फ्रंटएंड डेवलपर और B.Sc. IT छात्र', cta: 'मेरा काम देखें' },
      about: { title: 'मेरे बारे में', p1: 'मैं महेश मोची, HNGU से B.Sc. IT का छात्र हूं और React.js, JavaScript, HTML5 व CSS3 के साथ रिस्पॉन्सिव वेब एप्लिकेशन बनाता हूं।' },
      skills: { title: 'तकनीकी कौशल' },
      projects: { title: 'प्रमुख प्रोजेक्ट्स', live: 'लाइव डेमो', github: 'गिटहब' },
      experience: { title: 'अनुभव और शिक्षा' },
      terminal: { title: 'डेवलपर टर्मिनल', instruction: "उपलब्ध कमांड देखने के लिए 'help' टाइप करें।" },
      contact: { title: 'संपर्क करें' },
    },
  },
  mr: {
    translation: {
      nav: { about: 'माझ्याबद्दल', skills: 'कौशल्ये', projects: 'प्रकल्प', experience: 'अनुभव', contact: 'संपर्क' },
      hero: { greeting: 'नमस्कार, मी आहे', role: 'फ्रंटएंड डेव्हलपर आणि B.Sc. IT विद्यार्थी', cta: 'माझे काम पहा' },
      about: { title: 'माझ्याबद्दल', p1: 'मी महेश मोची, HNGU मधून B.Sc. IT शिकत असलेला फ्रंटएंड डेव्हलपर आहे जो React.js आणि JavaScript वापरून वेब अॅप्स तयार करतो.' },
      skills: { title: 'तांत्रिक कौशल्ये' },
      projects: { title: 'वैशिष्ट्यीकृत प्रकल्प', live: 'लाइव्ह डेमो', github: 'गिटहब' },
      experience: { title: 'अनुभव आणि शिक्षण' },
      terminal: { title: 'डेव्हलपर टर्मिनल', instruction: "उपलब्ध कमांड पाहण्यासाठी 'help' टाइप करा." },
      contact: { title: 'संपर्क साधा' },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
