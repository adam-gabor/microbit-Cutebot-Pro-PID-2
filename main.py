BASE_SPEED = 80
Kp = 0.6
Kd = 0.3

lastError = 0

def on_forever():
    global lastError
    
    error = CutebotPro.get_offset()
    
    # PD szabályozó
    correction = Kp * error + Kd * (error - lastError)
    lastError = error

    # Motor sebességek
    left = BASE_SPEED + correction
    right = BASE_SPEED - correction

    # Sebesség korlátozás (egyszerű!)
    left = max(0, min(100, left))
    right = max(0, min(100, right))

    CutebotPro.pwm_cruise_control(left, right)

basic.forever(on_forever)