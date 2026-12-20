// 12-bit analog reading on STM32 (power the sensor from 3V3!)
void setup() {
  Serial.begin(115200);          // goes through ST-LINK's USB port
  analogReadResolution(12);      // 0 ... 4095
}

void loop() {
  int value = analogRead(A0);
  float volts = value * (3.3 / 4095.0);
  Serial.print(value);
  Serial.print("  ->  ");
  Serial.print(volts, 3);
  Serial.println(" V");
  delay(200);
}
