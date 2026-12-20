// Servo needle controlled by a potentiometer
#include <Servo.h>

Servo needle;

void setup() {
  needle.attach(9);                         // signal wire on pin 9
}

void loop() {
  int value = analogRead(A0);               // 0 ... 1023
  int angle = map(value, 0, 1023, 0, 180);  // -> 0 ... 180 degrees
  needle.write(angle);
  delay(15);                                // give the servo time to move
}
