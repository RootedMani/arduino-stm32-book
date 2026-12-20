// Interrupt: the button toggles the LED, loop() is free for other work
volatile bool pressed = false;

void onPress() {               // runs by itself when the button goes LOW
  pressed = true;
}

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
  pinMode(USER_BTN, INPUT);
  attachInterrupt(digitalPinToInterrupt(USER_BTN), onPress, FALLING);
  Serial.begin(115200);
}

void loop() {
  if (pressed) {
    pressed = false;
    digitalWrite(LED_BUILTIN, !digitalRead(LED_BUILTIN));
    Serial.println("Button!");
    delay(200);                // simple debounce
    pressed = false;           // forget bounces that happened meanwhile
  }
  // ... anything else can run here
}
