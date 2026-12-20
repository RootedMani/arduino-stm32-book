// Light theremin for Nucleo-F401RE
const int BUZZER = 8;                       // D8 on the Arduino header
const int SCALE[8] = {262, 294, 330, 349, 392, 440, 494, 523};

volatile bool scaleMode = false;

void onButton() {
  static unsigned long last = 0;
  if (millis() - last > 200) {              // ignore bounces
    scaleMode = !scaleMode;
  }
  last = millis();
}

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);                 // 0 ... 4095
  pinMode(USER_BTN, INPUT);
  attachInterrupt(digitalPinToInterrupt(USER_BTN), onButton, FALLING);
}

void loop() {
  int light = analogRead(A0);
  Serial.println(light);                    // watch it in Serial Plotter

  if (light < 200) {                        // fully covered: silence
    noTone(BUZZER);
  } else if (scaleMode) {
    int i = map(light, 200, 4095, 0, 7);    // pick a note of the scale
    i = constrain(i, 0, 7);
    tone(BUZZER, SCALE[i]);
  } else {
    tone(BUZZER, map(light, 200, 4095, 200, 1500));  // smooth pitch
  }
  delay(20);
}
