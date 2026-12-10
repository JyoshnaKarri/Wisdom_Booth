# 🏛️ Wisdom Booth
> *"Sometimes, all a broken heart needs is not an answer… but a voice that listens."*

**Wisdom Booth** is an offline, privacy-first embedded hardware kiosk designed to deliver a 3-minute spiritual and philosophical reset for students, engineers, and professionals facing acute stress, anxiety, or burnout.

---

## 💡 Core Concept & Philosophy
Modern academic and corporate environments create intense pressure. During an anxiety spike or career setback, people often need emotional grounding rather than clinical advice. Wisdom Booth acts as **philosophical first-aid**—a private physical sanctuary that delivers curated comfort without requiring internet connectivity or storing personal data.

### User Journey
1. **Emoji Check-in:** Users select their current emotional state on a 7-inch touchscreen (*Anxious, Sad, Overwhelmed, Angry,* or *Lost*).
2. **"Inner Boost" Selection:** Instead of religious labels, users choose an inspirational archetype:
   - **The Warrior** *(Bhagavad Gita — Courage & Duty)*
   - **The Resilient** *(Stoic Philosophy & Swami Vivekananda — Mental Strength)*
   - **The Exile** *(Ramayana — Enduring Hard Times)*
   - **Modern Grit** *(Dr. A.P.J. Abdul Kalam — Overcoming Failure)*
3. **Audio-Visual Reset:** The system maps the emotion + archetype pair to a curated verse, story, or quote, displaying the text on-screen while playing a calm, offline voice narration.

---

## 🛠️ Hardware & Embedded Architecture
Built around an **ESP32 microcontroller** with 100% offline local storage to guarantee user privacy:

| Component | Module / Spec | Role in System |
| :--- | :--- | :--- |
| **Microcontroller** | ESP32 DevKit | Core state-machine logic, UI handling, and file mapping |
| **Display & Input** | 7-inch TFT Touchscreen | Renders emoji UI and displays retrieved wisdom text |
| **Audio Output** | DFPlayer Mini + Speaker | Decodes and plays calm voice narrations from storage |
| **Offline Memory** | MicroSD Card Module | Stores audio tracks (`.mp3`) and quote database locally |
| **Audio Input** | MEMS / Electret Microphone | Captures optional voice vent input *(Phase 2 AI upgrade)* |
| **PCB & Enclosure** | KiCad Custom Schematic | Power regulation, signal routing, and acoustic booth housing |

---

## 🚀 Deployment Strategy (B2B Model)
Rather than open public streets (which carry vandalism and monetization hurdles), Wisdom Booth is designed for institutional deployment:
- **University Campuses:** Exam-season stress relief zones.
- **Corporate Tech Parks:** Employee mental wellness pods.
- **Hospitals:** Waiting-area emotional support for patients' families.

---

## 🔮 Future Roadmap
- [ ] **Edge AI Tone Analysis:** On-device voice emotion recognition to dynamically match verses to vocal stress levels.
- [ ] **Companion Mobile App:** Cross-platform app bringing the offline wisdom engine to remote users.
- [ ] **Multi-Language Support:** Adding regional voice narrations (Telugu, Hindi, Tamil) alongside English.

---

## ⚙️ Getting Started
1. Clone this repository:
   ```bash
   git clone https://github.com
   ```
2. Format a MicroSD card to `FAT32` and copy the folder structure from `/sd_card_assets`.
3. Open `/firmware/wisdom_booth_main.ino` in Arduino IDE or PlatformIO, install the TFT and DFPlayer libraries, and flash to your ESP32.
