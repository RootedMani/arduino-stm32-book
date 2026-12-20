// Blink LD2 (PA5) by writing registers directly - no digitalWrite!
void setup() {
  RCC->AHB1ENR |= RCC_AHB1ENR_GPIOAEN;   // 1) clock on for port A

  GPIOA->MODER &= ~(3UL << (5 * 2));     // 2) clear the 2 mode bits of pin 5
  GPIOA->MODER |=  (1UL << (5 * 2));     //    and set them to 01 = output
}

void loop() {
  GPIOA->ODR ^= (1UL << 5);              // 3) flip bit 5 of the output register
  delay(500);
}
