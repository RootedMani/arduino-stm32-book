const CODES={
"blink": {
"name": "blink.ino",
"src": "// Blink: the \"hello world\" of electronics\nvoid setup() {\n  pinMode(LED_BUILTIN, OUTPUT);     // make the LED pin an output\n}\n\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);  // LED on\n  delay(1000);                      // wait 1000 ms = 1 second\n  digitalWrite(LED_BUILTIN, LOW);   // LED off\n  delay(1000);\n}"
},
"bug1": {
"name": "bug1.ino",
"src": "void setup() {\n  // nothing here...\n}\n\nvoid loop() {\n  digitalWrite(8, HIGH);\n  delay(500);\n  digitalWrite(8, LOW);\n  delay(500);\n}"
},
"fade": {
"name": "fade.ino",
"src": "// Breathing LED (pin 9 has PWM ~)\nconst byte LED = 9;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  for (int b = 0; b <= 255; b++) {   // brighter\n    analogWrite(LED, b);\n    delay(5);\n  }\n  for (int b = 255; b >= 0; b--) {   // dimmer\n    analogWrite(LED, b);\n    delay(5);\n  }\n}"
},
"hal": {
"name": "main.c (inside main)",
"src": "  /* USER CODE BEGIN WHILE */\n  while (1)\n  {\n    /* USER CODE END WHILE */\n\n    /* USER CODE BEGIN 3 */\n    HAL_GPIO_TogglePin(LD2_GPIO_Port, LD2_Pin);\n    HAL_Delay(500);\n  }\n  /* USER CODE END 3 */"
},
"halIrq": {
"name": "main.c (end of file)",
"src": "/* USER CODE BEGIN 4 */\nvoid HAL_GPIO_EXTI_Callback(uint16_t GPIO_Pin)\n{\n  if (GPIO_Pin == B1_Pin)          // was it the blue button?\n  {\n    HAL_GPIO_TogglePin(LD2_GPIO_Port, LD2_Pin);\n  }\n}\n/* USER CODE END 4 */"
},
"knob": {
"name": "knob.ino",
"src": "// Servo needle controlled by a potentiometer\n#include <Servo.h>\n\nServo needle;\n\nvoid setup() {\n  needle.attach(9);                         // signal wire on pin 9\n}\n\nvoid loop() {\n  int value = analogRead(A0);               // 0 ... 1023\n  int angle = map(value, 0, 1023, 0, 180);  // -> 0 ... 180 degrees\n  needle.write(angle);\n  delay(15);                                // give the servo time to move\n}"
},
"melody": {
"name": "melody.ino",
"src": "// A short melody on a passive buzzer (pin 8)\nconst byte BUZZER = 8;\n\nint notes[]     = {262, 294, 330, 349, 392, 392, 440, 392};  // C D E F G G A G\nint durations[] = {250, 250, 250, 250, 400, 400, 250, 600};  // milliseconds\n\nvoid setup() {\n  for (int i = 0; i < 8; i++) {\n    tone(BUZZER, notes[i]);\n    delay(durations[i]);\n    noTone(BUZZER);\n    delay(50);                 // small gap between notes\n  }\n}\n\nvoid loop() {\n  // play once only\n}"
},
"night": {
"name": "night.ino",
"src": "// Automatic night light\nconst byte LED = 9;\nconst int THRESHOLD = 300;   // set this from your Serial Monitor readings\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int light = analogRead(A0);   // LDR on the 5V side: more light = bigger number\n  Serial.println(light);\n\n  if (light < THRESHOLD) {\n    digitalWrite(LED, HIGH);    // dark -> light on\n  } else {\n    digitalWrite(LED, LOW);\n  }\n  delay(100);\n}"
},
"pot": {
"name": "pot.ino",
"src": "// Read a potentiometer on A0\nvoid setup() {\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int value = analogRead(A0);              // 0 ... 1023\n  float volts = value * (5.0 / 1023.0);    // convert to volts\n  Serial.print(value);\n  Serial.print(\"  ->  \");\n  Serial.print(volts);\n  Serial.println(\" V\");\n  delay(200);\n}"
},
"reaction": {
"name": "reaction.ino",
"src": "// Reaction-time game\nconst byte LED = 8;\nconst byte BUTTON = 2;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  pinMode(BUTTON, INPUT_PULLUP);\n  Serial.begin(9600);\n  randomSeed(analogRead(A0));     // noise on a free pin = new game every time\n  Serial.println(\"Get ready...\");\n}\n\nvoid loop() {\n  // 1) wait a random time between 2 and 5 seconds\n  unsigned long start = millis();\n  unsigned long wait = random(2000, 5000);\n  while (millis() - start < wait) {\n    if (digitalRead(BUTTON) == LOW) {      // pressed too early!\n      Serial.println(\"Too early! Try again.\");\n      while (digitalRead(BUTTON) == LOW) {} // wait for release\n      delay(1000);\n      return;                              // start loop() again\n    }\n  }\n\n  // 2) light on, start the stopwatch\n  digitalWrite(LED, HIGH);\n  unsigned long t0 = millis();\n  while (digitalRead(BUTTON) == HIGH) {}   // wait for the press\n  unsigned long reaction = millis() - t0;\n  digitalWrite(LED, LOW);\n\n  // 3) show the result\n  Serial.print(\"Your time: \");\n  Serial.print(reaction);\n  Serial.println(\" ms\");\n\n  while (digitalRead(BUTTON) == LOW) {}    // wait for release\n  delay(1500);\n}"
},
"reg": {
"name": "reg.ino",
"src": "// Blink LD2 (PA5) by writing registers directly - no digitalWrite!\nvoid setup() {\n  RCC->AHB1ENR |= RCC_AHB1ENR_GPIOAEN;   // 1) clock on for port A\n\n  GPIOA->MODER &= ~(3UL << (5 * 2));     // 2) clear the 2 mode bits of pin 5\n  GPIOA->MODER |=  (1UL << (5 * 2));     //    and set them to 01 = output\n}\n\nvoid loop() {\n  GPIOA->ODR ^= (1UL << 5);              // 3) flip bit 5 of the output register\n  delay(500);\n}"
},
"simon": {
"name": "simon.ino",
"src": "// Light & sound memory game\nconst byte LEDS[3]    = {8, 9, 10};\nconst byte BUTTONS[3] = {2, 3, 4};\nconst int  TONES[3]   = {262, 330, 392};\nconst byte BUZZER = 12;\nconst byte MAX_LEN = 50;\n\nbyte seq[MAX_LEN];   // the pattern\nbyte len = 0;        // how many steps are in it\n\nvoid setup() {\n  for (byte i = 0; i < 3; i++) {\n    pinMode(LEDS[i], OUTPUT);\n    pinMode(BUTTONS[i], INPUT_PULLUP);\n  }\n  randomSeed(analogRead(A5));\n}\n\n// light one color with its sound\nvoid flash(byte i, int ms) {\n  digitalWrite(LEDS[i], HIGH);\n  tone(BUZZER, TONES[i]);\n  delay(ms);\n  digitalWrite(LEDS[i], LOW);\n  noTone(BUZZER);\n  delay(120);\n}\n\n// wait for a press: returns 0..2, or -1 after 3 seconds\nint waitButton() {\n  unsigned long t0 = millis();\n  while (millis() - t0 < 3000) {\n    for (byte i = 0; i < 3; i++) {\n      if (digitalRead(BUTTONS[i]) == LOW) {\n        flash(i, 200);\n        while (digitalRead(BUTTONS[i]) == LOW) {}  // wait for release\n        delay(30);\n        return i;\n      }\n    }\n  }\n  return -1;\n}\n\nvoid gameOver() {\n  tone(BUZZER, 110, 800);\n  for (byte k = 0; k < 3; k++) {\n    for (byte i = 0; i < 3; i++) digitalWrite(LEDS[i], HIGH);\n    delay(200);\n    for (byte i = 0; i < 3; i++) digitalWrite(LEDS[i], LOW);\n    delay(200);\n  }\n  len = 0;\n  delay(1000);\n}\n\nvoid loop() {\n  if (len == MAX_LEN) len = 0;     // you won! start again\n  seq[len] = random(3);            // add one step\n  len++;\n  delay(600);\n\n  for (byte i = 0; i < len; i++) { // play the pattern\n    flash(seq[i], 400);\n  }\n\n  for (byte i = 0; i < len; i++) { // check the player\n    int b = waitButton();\n    if (b != seq[i]) {\n      gameOver();\n      return;\n    }\n  }\n}"
},
"stmAdc": {
"name": "stmAdc.ino",
"src": "// 12-bit analog reading on STM32 (power the sensor from 3V3!)\nvoid setup() {\n  Serial.begin(115200);          // goes through ST-LINK's USB port\n  analogReadResolution(12);      // 0 ... 4095\n}\n\nvoid loop() {\n  int value = analogRead(A0);\n  float volts = value * (3.3 / 4095.0);\n  Serial.print(value);\n  Serial.print(\"  ->  \");\n  Serial.print(volts, 3);\n  Serial.println(\" V\");\n  delay(200);\n}"
},
"stmBtn": {
"name": "stmBtn.ino",
"src": "// Nucleo: the blue button controls the green LED\nvoid setup() {\n  pinMode(LED_BUILTIN, OUTPUT);   // LD2 = PA5\n  pinMode(USER_BTN, INPUT);       // B1 = PC13, pull-up is on the board\n}\n\nvoid loop() {\n  if (digitalRead(USER_BTN) == LOW) {   // pressed\n    digitalWrite(LED_BUILTIN, HIGH);\n  } else {\n    digitalWrite(LED_BUILTIN, LOW);\n  }\n}"
},
"stmIrq": {
"name": "stmIrq.ino",
"src": "// Interrupt: the button toggles the LED, loop() is free for other work\nvolatile bool pressed = false;\n\nvoid onPress() {               // runs by itself when the button goes LOW\n  pressed = true;\n}\n\nvoid setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n  pinMode(USER_BTN, INPUT);\n  attachInterrupt(digitalPinToInterrupt(USER_BTN), onPress, FALLING);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  if (pressed) {\n    pressed = false;\n    digitalWrite(LED_BUILTIN, !digitalRead(LED_BUILTIN));\n    Serial.println(\"Button!\");\n    delay(200);                // simple debounce\n    pressed = false;           // forget bounces that happened meanwhile\n  }\n  // ... anything else can run here\n}"
},
"theremin": {
"name": "theremin.ino",
"src": "// Light theremin for Nucleo-F401RE\nconst int BUZZER = 8;                       // D8 on the Arduino header\nconst int SCALE[8] = {262, 294, 330, 349, 392, 440, 494, 523};\n\nvolatile bool scaleMode = false;\n\nvoid onButton() {\n  static unsigned long last = 0;\n  if (millis() - last > 200) {              // ignore bounces\n    scaleMode = !scaleMode;\n  }\n  last = millis();\n}\n\nvoid setup() {\n  Serial.begin(115200);\n  analogReadResolution(12);                 // 0 ... 4095\n  pinMode(USER_BTN, INPUT);\n  attachInterrupt(digitalPinToInterrupt(USER_BTN), onButton, FALLING);\n}\n\nvoid loop() {\n  int light = analogRead(A0);\n  Serial.println(light);                    // watch it in Serial Plotter\n\n  if (light < 200) {                        // fully covered: silence\n    noTone(BUZZER);\n  } else if (scaleMode) {\n    int i = map(light, 200, 4095, 0, 7);    // pick a note of the scale\n    i = constrain(i, 0, 7);\n    tone(BUZZER, SCALE[i]);\n  } else {\n    tone(BUZZER, map(light, 200, 4095, 200, 1500));  // smooth pitch\n  }\n  delay(20);\n}"
},
"toggle": {
"name": "toggle.ino",
"src": "// Each press of the button toggles the LED\nconst byte BUTTON = 2;\nconst byte LED = 13;\n\nbool ledOn = false;\nbool lastState = HIGH;          // released = HIGH (pull-up)\n\nvoid setup() {\n  pinMode(BUTTON, INPUT_PULLUP);\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  bool state = digitalRead(BUTTON);\n  if (state != lastState) {       // something changed\n    if (state == LOW) {           // ...and it was a press\n      ledOn = !ledOn;\n      digitalWrite(LED, ledOn);\n    }\n    delay(50);                    // ignore the bouncing for 50 ms\n  }\n  lastState = state;\n}"
},
"traffic": {
"name": "traffic.ino",
"src": "// Traffic light\nconst byte RED = 10;\nconst byte YELLOW = 9;\nconst byte GREEN = 8;\n\nvoid setup() {\n  pinMode(RED, OUTPUT);\n  pinMode(YELLOW, OUTPUT);\n  pinMode(GREEN, OUTPUT);\n}\n\n// turn on exactly one light and keep it for 'ms' milliseconds\nvoid show(byte pin, unsigned long ms) {\n  digitalWrite(RED, LOW);\n  digitalWrite(YELLOW, LOW);\n  digitalWrite(GREEN, LOW);\n  digitalWrite(pin, HIGH);\n  delay(ms);\n}\n\nvoid loop() {\n  show(GREEN, 4000);\n  show(YELLOW, 1500);\n  show(RED, 4000);\n}"
},
"url": {
"name": "Boards Manager URL",
"src": "https://github.com/stm32duino/BoardManagerFiles/raw/main/package_stmicroelectronics_index.json"
}
};
