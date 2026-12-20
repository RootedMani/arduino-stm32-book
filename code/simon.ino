// Light & sound memory game
const byte LEDS[3]    = {8, 9, 10};
const byte BUTTONS[3] = {2, 3, 4};
const int  TONES[3]   = {262, 330, 392};
const byte BUZZER = 12;
const byte MAX_LEN = 50;

byte seq[MAX_LEN];   // the pattern
byte len = 0;        // how many steps are in it

void setup() {
  for (byte i = 0; i < 3; i++) {
    pinMode(LEDS[i], OUTPUT);
    pinMode(BUTTONS[i], INPUT_PULLUP);
  }
  randomSeed(analogRead(A5));
}

// light one color with its sound
void flash(byte i, int ms) {
  digitalWrite(LEDS[i], HIGH);
  tone(BUZZER, TONES[i]);
  delay(ms);
  digitalWrite(LEDS[i], LOW);
  noTone(BUZZER);
  delay(120);
}

// wait for a press: returns 0..2, or -1 after 3 seconds
int waitButton() {
  unsigned long t0 = millis();
  while (millis() - t0 < 3000) {
    for (byte i = 0; i < 3; i++) {
      if (digitalRead(BUTTONS[i]) == LOW) {
        flash(i, 200);
        while (digitalRead(BUTTONS[i]) == LOW) {}  // wait for release
        delay(30);
        return i;
      }
    }
  }
  return -1;
}

void gameOver() {
  tone(BUZZER, 110, 800);
  for (byte k = 0; k < 3; k++) {
    for (byte i = 0; i < 3; i++) digitalWrite(LEDS[i], HIGH);
    delay(200);
    for (byte i = 0; i < 3; i++) digitalWrite(LEDS[i], LOW);
    delay(200);
  }
  len = 0;
  delay(1000);
}

void loop() {
  if (len == MAX_LEN) len = 0;     // you won! start again
  seq[len] = random(3);            // add one step
  len++;
  delay(600);

  for (byte i = 0; i < len; i++) { // play the pattern
    flash(seq[i], 400);
  }

  for (byte i = 0; i < len; i++) { // check the player
    int b = waitButton();
    if (b != seq[i]) {
      gameOver();
      return;
    }
  }
}
