// Reaction-time game
const byte LED = 8;
const byte BUTTON = 2;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
  randomSeed(analogRead(A0));     // noise on a free pin = new game every time
  Serial.println("Get ready...");
}

void loop() {
  // 1) wait a random time between 2 and 5 seconds
  unsigned long start = millis();
  unsigned long wait = random(2000, 5000);
  while (millis() - start < wait) {
    if (digitalRead(BUTTON) == LOW) {      // pressed too early!
      Serial.println("Too early! Try again.");
      while (digitalRead(BUTTON) == LOW) {} // wait for release
      delay(1000);
      return;                              // start loop() again
    }
  }

  // 2) light on, start the stopwatch
  digitalWrite(LED, HIGH);
  unsigned long t0 = millis();
  while (digitalRead(BUTTON) == HIGH) {}   // wait for the press
  unsigned long reaction = millis() - t0;
  digitalWrite(LED, LOW);

  // 3) show the result
  Serial.print("Your time: ");
  Serial.print(reaction);
  Serial.println(" ms");

  while (digitalRead(BUTTON) == LOW) {}    // wait for release
  delay(1500);
}
