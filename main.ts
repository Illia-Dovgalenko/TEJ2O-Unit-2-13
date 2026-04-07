/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Illia
 * Created on: Apr 2026
 * This program While loop Counter
*/

// variables
let neopixelStrip: neopixel.Strip = null
let Counter = 4

// setup
basic.clearScreen()
neopixelStrip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)
neopixelStrip.setPixelColor(0, neopixel.colors(NeoPixelColors.Black))
neopixelStrip.setPixelColor(1, neopixel.colors(NeoPixelColors.Black))
neopixelStrip.setPixelColor(2, neopixel.colors(NeoPixelColors.Black))
neopixelStrip.setPixelColor(3, neopixel.colors(NeoPixelColors.Black))
neopixelStrip.show()
basic.showIcon(IconNames.Happy)

// turning on and off neopixels
input.onButtonPressed(Button.A, function () {
    
    // turning white on all neopixels
    neopixelStrip.setPixelColor(0, neopixel.colors(NeoPixelColors.White))
    neopixelStrip.setPixelColor(1, neopixel.colors(NeoPixelColors.White))
    neopixelStrip.setPixelColor(2, neopixel.colors(NeoPixelColors.White))
    neopixelStrip.setPixelColor(3, neopixel.colors(NeoPixelColors.White))
    neopixelStrip.show()
    while (Counter >= 0) {
        basic.clearScreen()
        
        // turn off neopixels
        neopixelStrip.setPixelColor(Counter, neopixel.colors(NeoPixelColors.Black))
        neopixelStrip.show()
        basic.showNumber(Counter)
        Counter = Counter - 1
    }
})
