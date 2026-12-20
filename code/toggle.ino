// Each press of the button toggles the LED
const byte BUTTON = 2;
const byte LED = 13;

bool ledOn = false;
bool lastState = HIGH;          // released = HIGH (pull-up)

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  bool state = digitalRead(BUTTON);
  if (state != lastState) {       // something changed
    if (state == LOW) {           // ...and it was a press
      ledOn = !ledOn;
      digitalWrite(LED, ledOn);
    }
    delay(50);                    // ignore the bouncing for 50 ms
  }
  lastState = state;
}
