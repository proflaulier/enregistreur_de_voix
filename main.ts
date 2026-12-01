input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . . . . .
        . . # # .
        . # # # #
        . # # # #
        . . # # .
        `)
    record.startRecording(record.BlockingState.Blocking)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . # . .
        . . # # .
        . . # # #
        . . # # .
        . . # . .
        `)
    record.playAudio(record.BlockingState.Blocking)
    basic.clearScreen()
})
record.setSampleRate(11000, record.AudioSampleRateScope.Everything)
