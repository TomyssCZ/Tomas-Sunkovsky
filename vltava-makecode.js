// Vltava (Bedřich Smetana) pro MakeCode micro:bit
// Vlož do záložky JavaScript

// Tóny v Hz
// Hlavní téma Vltavy v e moll
// E Fis G A H H | C C | H | A A | G | Fis Fis | E
let moll = [330, 370, 392, 440, 494, 494, 523, 523, 494, 440, 440, 392, 370, 370, 330]
// Stejné téma v E dur (slavný konec u Vyšehradu)
let dur = [330, 370, 415, 440, 494, 494, 554, 554, 494, 440, 440, 415, 370, 370, 330]
// Délky not v osminách (takt 6/8, proto to tak houpe)
let delky = [2, 1, 2, 1, 3, 3, 3, 3, 6, 3, 3, 6, 3, 3, 6]
// Délka jedné osminy v milisekundách
let DOBA = 230
let hraje = false

function pramen(krok: number) {
    basic.clearScreen()
    led.plotBrightness(1, krok % 5, 255)
    led.plotBrightness(3, (krok + 2) % 5, 255)
}

function reka(posun: number, most: boolean) {
    for (let x = 0; x < 5; x++) {
        // Horní část je prázdná nebo most
        for (let y = 0; y < 3; y++) {
            led.plotBrightness(x, y, 0)
        }
        // Vlny
        if ((x + 300 - posun) % 3 == 0) {
            led.plotBrightness(x, 3, 255)
        } else {
            led.plotBrightness(x, 3, 40)
        }
        if ((x + 301 - posun) % 3 == 0) {
            led.plotBrightness(x, 4, 255)
        } else {
            led.plotBrightness(x, 4, 20)
        }
        // Karlův most
        if (most) {
            led.plotBrightness(x, 0, 180)
            if (x % 2 == 0) {
                led.plotBrightness(x, 1, 180)
                led.plotBrightness(x, 2, 180)
                led.plotBrightness(x, 3, 120)
            }
        }
    }
}

function zahraj(melodie: number[], most: boolean) {
    for (let i = 0; i < melodie.length; i++) {
        reka(i, most)
        // Malá mezera, aby byly slyšet dvě stejné noty za sebou
        music.playTone(melodie[i], delky[i] * DOBA - 30)
        basic.pause(30)
    }
}

function prehraj() {
    if (hraje) {
        return
    }
    hraje = true
    basic.showString("VLTAVA", 90)
    for (let k = 0; k < 15; k++) {
        pramen(k)
        basic.pause(120)
    }
    zahraj(moll, false)
    zahraj(moll, false)
    zahraj(dur, true)
    basic.showString("PRAHA", 90)
    basic.showIcon(IconNames.Heart)
    basic.pause(1500)
    basic.clearScreen()
    hraje = false
}

// Tlačítko A pustí písničku znova
input.onButtonPressed(Button.A, function () {
    prehraj()
})

prehraj()
