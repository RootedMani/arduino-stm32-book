// Automatic night light
const byte LED = 9;
const int THRESHOLD = 300;   // set this from your Serial Monitor readings

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int light = analogRead(A0);   // LDR on the 5V side: more light = bigger number
  Serial.println(light);

  if (light < THRESHOLD) {
    digitalWrite(LED, HIGH);    // dark -> light on
  } else {
    digitalWrite(LED, LOW);
  }
  delay(100);
}
