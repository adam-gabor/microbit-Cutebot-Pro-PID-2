let right = 0
let left = 0
let lastError = 0
let correction = 0
let error = 0
let BASE_SPEED = 80
let Kp = 0.6
let Kd = 0.3
basic.forever(function () {
    error = CutebotPro.getOffset()
    // PD szabályozó
    correction = Kp * error + Kd * (error - lastError)
    lastError = error
    // Motor sebességek
    left = BASE_SPEED + correction
    right = BASE_SPEED - correction
    // Sebesség korlátozás (egyszerű!)
    left = Math.max(0, Math.min(100, left))
    right = Math.max(0, Math.min(100, right))
    CutebotPro.pwmCruiseControl(left, right)
})
