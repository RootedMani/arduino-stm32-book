// Breathing LED (pin 9 has PWM ~)
const byte LED = 9;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  for (int b = 0; b <= 255; b++) {   // brighter
    analogWrite(LED, b);
    delay(5);
  }
  for (int b = 255; b >= 0; b--) {   // dimmer
    analogWrite(LED, b);
    delay(5);
  }
}
