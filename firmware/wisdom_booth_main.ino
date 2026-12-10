#include <Arduino.h>
#include <HardwareSerial.h>
#include <DFRobotDFPlayerMini.h>

// UART2 Pins for DFPlayer Mini (ESP32 GPIO 16 = RX2, GPIO 17 = TX2)
#define DFPLAYER_RX 16
#define DFPLAYER_TX 17

HardwareSerial dfSerial(2);
DFRobotDFPlayerMini myDFPlayer;

// System States
enum BoothState {
  STATE_IDLE,
  STATE_SELECT_EMOTION,
  STATE_SELECT_SOURCE,
  STATE_PLAY_WISDOM
};

BoothState currentState = STATE_SELECT_EMOTION;
int selectedEmotion = 0; // 1: Anxious, 2: Sad, 3: Overwhelmed, 4: Angry, 5: Lost
int selectedSource = 0;  // 1: Warrior, 2: Resilient, 3: Exile, 4: Modern Grit

void setup() {
  Serial.begin(115200);
  dfSerial.begin(9600, SERIAL_8N1, DFPLAYER_RX, DFPLAYER_TX);

  Serial.println("Initializing Wisdom Booth...");

  if (!myDFPlayer.begin(dfSerial)) {
    Serial.println("DFPlayer Mini error: Check wiring or SD card.");
    while (true);
  }

  myDFPlayer.volume(22); // Set calm volume (0 to 30)
  Serial.println("Wisdom Booth Ready.");
}

// Maps Emotion (1-5) and Source (1-4) to Track ID (e.g., 101, 204)
int getTrackID(int emotion, int source) {
  return (emotion * 100) + source;
}

void triggerWisdomSession(int emotion, int source) {
  int trackID = getTrackID(emotion, source);
  Serial.print("Playing Track ID: ");
  Serial.println(trackID);

  // Play corresponding MP3 from /mp3/0101.mp3 format
  myDFPlayer.playMp3Folder(trackID);
}

void loop() {
  // Placeholder for 7-inch TFT Touchscreen input polling
  // Example: Once user taps Emotion (1) and Source (2):
  if (currentState == STATE_PLAY_WISDOM) {
    triggerWisdomSession(selectedEmotion, selectedSource);
    currentState = STATE_IDLE;
  }
}
