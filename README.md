# ⬢ CyberAware – Cybersecurity Awareness Platform

### Stay Aware. Stay Secure.

CyberAware is a browser-based cybersecurity awareness and education platform designed to help individuals understand cybersecurity concepts, recognise common online threats and develop safer digital habits.

The platform provides structured learning modules, interactive quizzes, practical cybersecurity challenges and progress tracking through a simple and accessible interface.

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Project Objectives](#-project-objectives)
- [Features](#-features)
- [Learning Modules](#-learning-modules)
- [Practical Challenges](#-practical-challenges)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Design and User Interface](#-design-and-user-interface)
- [Getting Started](#-getting-started)
- [How Progress Tracking Works](#-how-progress-tracking-works)
- [Security and Privacy Considerations](#-security-and-privacy-considerations)
- [Future Improvements](#-future-improvements)
- [Learning Resources](#-learning-resources)
- [Project Status](#-project-status)
- [Author](#-author)
- [Disclaimer](#-disclaimer)

---

## 🔐 About the Project

CyberAware was developed to make cybersecurity awareness more accessible through an interactive learning experience.

The platform introduces users to important cybersecurity principles and provides practical opportunities to test their understanding. It focuses on everyday digital security practices, including password protection, phishing awareness, malware prevention, network security and personal information protection.

The website is designed around a dark cybersecurity-inspired interface, using black, white and yellow as its primary colours, with geometric graphics and shield-inspired visual elements.

## 🎯 Project Objectives

The main objectives of CyberAware are to:

- Educate users about fundamental cybersecurity concepts.
- Improve awareness of common cyber threats and vulnerabilities.
- Encourage responsible password and account management.
- Help users identify phishing attempts and social engineering techniques.
- Promote safer internet, network and device usage.
- Introduce basic data protection and privacy principles.
- Provide interactive assessments to reinforce learning.

## ✨ Features

### 1. Learning Modules

- Eight structured cybersecurity learning modules.
- Four lessons within each module.
- Learning objectives for every module.
- Practical examples and key takeaways.
- Navigation between lessons.

### 2. Interactive Quizzes

- Eight module-based quizzes.
- Five multiple-choice questions per quiz.
- Immediate answer feedback.
- Explanations for correct answers.
- Automatic quiz scoring.
- Highest quiz score saved for each module.
- Option to retake quizzes.

### 3. Cybersecurity Challenges

The platform includes three practical learning activities:

- **Spot the Phishing Email:** Identify warning signs associated with suspicious messages.
- **Password Strength Test:** Evaluate a password against length, uppercase and lowercase, number and special-character requirements.
- **Safe or Unsafe?:** Apply cybersecurity knowledge to an everyday online security scenario.

### 4. Learning Progress Tracking

- Mark learning modules as completed.
- View overall module completion percentage.
- View the highest quiz score for each module.
- Retain progress in the browser using local storage.

### 5. Cybersecurity Topics

- Searchable cybersecurity topic library.
- Search topics using relevant keywords.
- Filter topic results as the user types.

### 6. Security Resources

Includes a basic security checklist and links to recognised cybersecurity and information protection organisations.

### 7. Responsive Visual Design

- Dark-themed cybersecurity interface.
- Black, white and yellow colour palette.
- Geometric network and shield graphics.
- Animated visual elements.
- Responsive grid-based layouts.
- Reduced-motion support for users who prefer less animation.

---

## 📚 Learning Modules

CyberAware currently contains eight learning modules, covering 32 lessons.

| Module | Learning Topics |
|---|---|
| 1. Introduction to Cybersecurity | Cybersecurity fundamentals, importance of cybersecurity, CIA triad, digital assets, threats and controls. |
| 2. Password and Account Security | Strong passwords, password managers, MFA, authentication, authorisation and SSO. |
| 3. Phishing and Social Engineering | Understanding phishing, phishing techniques, suspicious message identification, safe responses and reporting. |
| 4. Malware and Cyber Threats | Malware fundamentals, malware types, warning signs, prevention and response. |
| 5. Network and Internet Security | Network security, firewalls, public Wi-Fi, VPNs, HTTPS and safe browsing. |
| 6. Data Protection and Privacy | Personal information, data breaches, encryption, backups and POPIA awareness. |
| 7. Social Media and Digital Safety | Digital footprints, privacy settings, scams, impersonation and safe online behaviour. |
| 8. Device and Application Security | Software updates, patching, device protection, application permissions and safe installation. |

Each module contains four lessons with explanations, practical examples and key takeaways.

---

## 🧪 Practical Challenges

CyberAware includes interactive activities that allow users to apply cybersecurity knowledge.

| Challenge | Purpose |
|---|---|
| Spot the Phishing Email | Recognise suspicious message characteristics. |
| Password Strength Test | Understand common password-strength requirements. |
| Safe or Unsafe? | Evaluate potentially unsafe online activities. |

These activities are designed for cybersecurity awareness and basic educational practice.

---

## 💻 Technology Stack

The project currently uses the following technologies:

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content. |
| CSS3 | Styling, layouts, responsive design and animations. |
| JavaScript | Navigation, interactive quizzes, scoring, search and progress tracking. |
| Browser Local Storage | Saving learning progress and quiz scores locally. |
| Google Fonts | Inter and Space Grotesk typography. |

**Architecture:** Front-end static web application. The current project does not require a backend server or database.

---

## 📁 Project Structure

The current repository contains the following files:

```text
CyberAware/
│
├── index.html       # Main website structure and learning content
├── styles.css       # Website styling and responsive design
├── script.js        # Interactive functionality and progress tracking
│
└── README.md        # Project documentation
```

---

## 🎨 Design and User Interface

CyberAware uses a professional cybersecurity-inspired visual identity.

### Colour Palette

| Colour | Hex Code | Usage |
|---|---|---|
| Black | `#080808` | Main background |
| Charcoal | `#141414` | Cards and content sections |
| White | `#FFFFFF` | Primary text |
| Light Grey | `#BDBDBD` | Secondary text |
| Yellow | `#FFD600` | Buttons, highlights and security graphics |

### Visual Elements

- Shield-inspired cybersecurity graphics.
- Geometric network nodes and connecting lines.
- Animated network-flow elements.
- Dark cards with subtle borders.
- Yellow interactive buttons and highlights.

The interface uses Inter and Space Grotesk typography to maintain a clean and modern appearance.

---

## 🚀 Getting Started

Follow these instructions to run CyberAware locally.

### Prerequisites

You will need:

- A modern web browser such as Google Chrome, Microsoft Edge or Firefox.
- A code editor such as Visual Studio Code (optional).
- Git (optional, for cloning the repository).

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-GITHUB-USERNAME/cyberaware.git
```

**2. Open the project folder**

```bash
cd cyberaware
```

**3. Open the website**

Open `index.html` directly in your browser.

Alternatively, open the project in Visual Studio Code and use the Live Server extension.

No package installation or build process is currently required.

---

## 📊 How Progress Tracking Works

CyberAware uses the browser's `localStorage` API to save learning progress.

The application stores:

- Completed learning modules.
- Highest quiz scores for each module.

The saved progress is associated with the browser and device being used. It is not synchronised between devices or stored in an online user account.

If browser storage is cleared, the saved progress may be lost.

---

## 🛡️ Security and Privacy Considerations

CyberAware is an educational front-end project. Its current implementation has the following characteristics:

- No user registration or login system.
- No backend authentication service.
- No centralised database.
- No server-side user progress storage.
- Progress is stored locally in the browser.
- The password strength test evaluates input in the browser and does not implement password storage or account authentication.

The platform should not be treated as a production authentication system or as a substitute for professional cybersecurity training.

---

## 🔮 Future Improvements

Possible future development areas include:

- User registration and secure authentication.
- Individual user dashboards.
- Backend integration and database storage.
- Synchronised learning progress across devices.
- Additional cybersecurity modules and assessments.
- More practical cybersecurity scenarios.
- Expanded administrator functionality for managing educational content.
- Improved accessibility and usability testing.
- Additional security awareness resources.

These are potential enhancements and are not currently implemented in the supplied version.

---

## 🌐 Learning Resources

The following organisations provide additional cybersecurity and information protection guidance:

- [CISA – Cybersecurity and Infrastructure Security Agency](https://www.cisa.gov/)
- [Microsoft Security](https://www.microsoft.com/security)
- [OWASP – Open Worldwide Application Security Project](https://owasp.org/)
- [NIST – National Institute of Standards and Technology](https://www.nist.gov/cybersecurity)
- [Information Regulator South Africa](https://inforegulator.org.za/)

---

## 📌 Project Status

**Status: In Development**

CyberAware currently includes its core front-end learning experience, eight educational modules, interactive quizzes, practical challenges, searchable topics and browser-based progress tracking.

Further development may introduce additional functionality and improvements.

---

## 👩‍💻 Author

**AngelSyntaxx**

Cybersecurity Analyst Student | Web Development

This project forms part of my ongoing development and practical learning in cybersecurity and web technologies.

---

## ⚠️ Disclaimer

CyberAware is an educational project developed to promote cybersecurity awareness and safer digital practices.

The information provided is intended for general educational purposes and should not be considered professional cybersecurity, legal or incident-response advice.

---

### ⬢ CyberAware

**Stay Aware. Stay Secure.**
