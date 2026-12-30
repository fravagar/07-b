radio.onReceivedString(function (receivedString) {
    if (receivedString == "Stop") {
        DFRobotMaqueenPlus.mototStop(Motors.ALL)
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == "F") {
        DFRobotMaqueenPlus.mototRun(Motors.ALL, Dir.CW, Math.map(value, 550, 1024, 10, 200))
    } else if (name == "B") {
        DFRobotMaqueenPlus.mototRun(Motors.ALL, Dir.CCW, Math.map(value, 1, 450, 200, 10))
    } else if (name == "L") {
        DFRobotMaqueenPlus.mototRun(Motors.M1, Dir.CCW, 60)
        DFRobotMaqueenPlus.mototRun(Motors.M2, Dir.CW, Math.map(value, 1, 450, 120, 40))
    } else if (name == "R") {
        DFRobotMaqueenPlus.mototRun(Motors.M1, Dir.CW, Math.map(value, 550, 1024, 40, 120))
        DFRobotMaqueenPlus.mototRun(Motors.M2, Dir.CCW, 60)
    }
})
radio.setGroup(1)
