// Traffic light
const byte RED = 10;
const byte YELLOW = 9;
const byte GREEN = 8;

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
}

// turn on exactly one light and keep it for 'ms' milliseconds
void show(byte pin, unsigned long ms) {
  digitalWrite(RED, LOW);
  digitalWrite(YELLOW, LOW);
  digitalWrite(GREEN, LOW);
  digitalWrite(pin, HIGH);
  delay(ms);
}

void loop() {
  show(GREEN, 4000);
  show(YELLOW, 1500);
  show(RED, 4000);
}
