// Blink: the "hello world" of electronics
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);     // make the LED pin an output
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);  // LED on
  delay(1000);                      // wait 1000 ms = 1 second
  digitalWrite(LED_BUILTIN, LOW);   // LED off
  delay(1000);
}
