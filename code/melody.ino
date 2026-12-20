// A short melody on a passive buzzer (pin 8)
const byte BUZZER = 8;

int notes[]     = {262, 294, 330, 349, 392, 392, 440, 392};  // C D E F G G A G
int durations[] = {250, 250, 250, 250, 400, 400, 250, 600};  // milliseconds

void setup() {
  for (int i = 0; i < 8; i++) {
    tone(BUZZER, notes[i]);
    delay(durations[i]);
    noTone(BUZZER);
    delay(50);                 // small gap between notes
  }
}

void loop() {
  // play once only
}
