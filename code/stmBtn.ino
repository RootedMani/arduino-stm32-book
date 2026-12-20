// Nucleo: the blue button controls the green LED
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);   // LD2 = PA5
  pinMode(USER_BTN, INPUT);       // B1 = PC13, pull-up is on the board
}

void loop() {
  if (digitalRead(USER_BTN) == LOW) {   // pressed
    digitalWrite(LED_BUILTIN, HIGH);
  } else {
    digitalWrite(LED_BUILTIN, LOW);
  }
}
