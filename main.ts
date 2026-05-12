serial.redirectToUSB()
let score = 0

basic.forever(function () {
    let msg = serial.readString()
    if (msg == "GREEN") {
        basic.showIcon(IconNames.Yes)
    } else if (msg == "YELLOW") {
        basic.showString("?")
    } else if (msg == "RED") {
        basic.showIcon(IconNames.No)
    }
})