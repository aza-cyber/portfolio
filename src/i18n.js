import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

i18next
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          "navbar": {
            "logo": "Azigard",
            "navItems": {
              "home": "Home",
              "about": "About",
              "services": "Services",
              "skills": "Skills",
              "tools": "Tools",
              "projects": "Projects",
              "contact": "Contact"
            },
            "lang": {
              "en": "EN",
              "sw": "SW"
            }
          },
          "hero": {
            "name": "Chaula, Azigard Raphael",
            "title": "Full Stack Developer",
            "subtitle": "I build robust web applications and mobile apps that solve real world problems. Passionate about clean code, performance, and user experience.",
            "cta": "View My Projects"
          },
          "about": {
            "title": "About Me",
            "bio": "Motivated Full Stack Developer experienced in building secure and scalable web applications using Laravel (PHP), Node.js, Express, React, and MySQL. Skilled in backend development, API integration, database design, and application security. Passionate about fintech systems and efficient digital solutions. Mzumbe University BSc ICT with Business (2021-2024).",
            "stats": {
              "projects": "Projects",
              "years": "Years Exp",
              "roles": "Roles"
            }
          },
          "services": {
            "title": "Services",
            "webDev": "Web Development",
            "apiDev": "API Development",
            "dbOpt": "Database Optimization",
            "webDesc": "Full stack web applications using Laravel, Node.js, React, and modern frameworks.",
            "apiDesc": "RESTful APIs, authentication systems, secure data handling, and database integration.",
            "dbDesc": "MySQL optimization, query performance tuning, and scalable database design."
          },
          "skills": {
            "title": "Skills"
          },
          "tools": {
            "title": "Tools & Technologies",
            "hover": "Hover to pause • Cycles automatically"
          },
          "projects": {
            "title": "Projects",
            "viewAll": "View All Projects"
          },
          "contact": {
            "title": "Get In Touch",
            "name": "Name",
            "email": "Email",
            "message": "Message",
            "send": "Send Message",
            "success": "Message sent successfully!",
            "error": "Failed to send message. Please try again.",
            "phone": "Phone",
            "location": "Location"
          },
          "footer": "© 2024 Azigard. All rights reserved."
        }
      },
      sw: {
        translation: {
          "navbar": {
            "logo": "Azigard",
            "navItems": {
              "home": "Nyumbani",
              "about": "Kuhusu",
              "services": "Huduma",
              "skills": "Ustadi",
              "tools": "Zana",
              "projects": "Miradi",
              "contact": "Mawasiliano"
            },
            "lang": {
              "en": "EN",
              "sw": "SW"
            }
          },
          "hero": {
            "name": "Chaula, Azigard Raphael",
            "title": "Mtaalamu wa Full Stack Developer",
            "subtitle": "Ninajenga programu zenye nguvu za wavuti na programu za simu zinazotatua matatizo ya ulimwengu wa kweli. Nimevutiwa na msimbo safi, utendaji, na uzoefu wa mtumiaji.",
            "cta": "Tazama Miradi Yangu"
          },
          "about": {
            "title": "Kuhusu Mimi",
            "bio": "Mtaalamu wa Full Stack Developer mwenye uzoefu wa kujenga programu za wavuti salama na zenye uwezo wa kukua kwa kutumia Laravel (PHP), Node.js, Express, React, na MySQL. Ustadi katika maendeleo ya backend, uunganishaji wa API, muundo wa hifadhidata, na usalama wa programu. Nimevutiwa na mifumo ya fintech na suluhu bora za kidijitali. Chuo Kikuu cha Mzumbe BSc ICT with Business (2021-2024).",
            "stats": {
              "projects": "Miradi",
              "years": "Miaka ya Uzoefu",
              "roles": "Jukumu"
            }
          },
          "services": {
            "title": "Huduma",
            "webDev": "Maendeleo ya Wavuti",
            "apiDev": "Maendeleo ya API",
            "dbOpt": "Ubora wa Hifadhidata",
            "webDesc": "Programu kamili za wavuti kwa kutumia Laravel, Node.js, React, na frameworks za kisasa.",
            "apiDesc": "RESTful APIs, mifumo ya uthibitisho, udhibiti salama wa data, na uunganishaji wa hifadhidata.",
            "dbDesc": "Ubora wa MySQL, uboreshaji wa utendaji wa swali, na muundo wa hifadhidata inayoweza kukua."
          },
          "skills": {
            "title": "Ustadi"
          },
          "tools": {
            "title": "Zana & Teknolojia",
            "hover": "Simama ili kusimamisha • Inazunguka kiotomatiki"
          },
          "projects": {
            "title": "Miradi",
            "viewAll": "Tazama Miradi Yote"
          },
          "contact": {
            "title": "Pata Kuwasiliana",
            "name": "Jina",
            "email": "Barua Pepe",
            "message": "Ujumbe",
            "send": "Tuma Ujumbe",
            "success": "Ujumbe umetumwa kwa mafanikio!",
            "error": "Imeshindwa kutuma ujumbe. Jaribu tena.",
            "phone": "Simu",
            "location": "Mahali"
          },
          "footer": "© 2024 Azigard. Haki zote zimahifadhiwa."
        }
      }
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18next;

