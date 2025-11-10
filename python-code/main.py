import machine
import neopixel
import time
from ble_simple_peripheral import BLESimplePeripheral

pin = 15 # Pin where the LED is connected
num_leds = 3
np = neopixel.NeoPixel(machine.Pin(pin), num_leds)

# Turns off all LEDs
def apagar():
    for i in range(num_leds):
        np[i] = (0,0,0)
    np.write() # writes on NeoPixel

# Turns all LEDs with the passed color
def acender(r, g, b):
    for i in range(num_leds):
        np[i] = (r, g, b)
    np.write() # writes on NeoPixel

ble = BLESimplePeripheral("PicoLamp")

def on_rx(v):
    command = v.decode('utf-8').strip().lower()
    print("Comando:", command)

    if command == 'r_on': # red = social networks
        acender(255,0,0)
    elif command == 'g_on': # green = video
        acender(0,255,0)
    elif command == 'b_on': # blue = audio
        acender(0,0,255)
    elif command == 'p_on': # purple = games
        acender(115,0,255)
    else: # any other command turns off the lamp
        apagar()

ble.on_write(on_rx)

while True:
    time.sleep(1)

