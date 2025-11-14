input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    y = -1
    a1 += y
    a2 += y
    a3 += y
})
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    y = 1
    a1 += y
    a2 += y
    a3 += y
})
let y = 0
basic.showNumber(517)
let a1 = 2
let a2 = 2
let a3 = 2
let x = 0
basic.forever(function () {
    led.plot(3, a1)
    led.plot(2, a2)
    led.plot(1, a3)
    basic.pause(500)
})
