import machine
import neopixel
import time
from ble_simple_peripheral import BLESimplePeripheral

pin = 15
num_leds = 3
np = neopixel.NeoPixel(machine.Pin(pin), num_leds)

def apagar():
    for i in range(num_leds):
        np[i] = (0,0,0)
    np.write()

ble = BLESimplePeripheral("PicoLamp")

def on_rx(v):
    command = v.decode('utf-8').strip().lower()
    print("Comando:", command)

    if command == 'r_on':
        np[0] = (255,0,0)
    elif command == 'r_off':
        np[0] = (0,0,0)

    elif command == 'g_on':
        np[1] = (0,255,0)
    elif command == 'g_off':
        np[1] = (0,0,0)

    elif command == 'b_on':
        np[2] = (0,0,255)
    elif command == 'b_off':
        np[2] = (0,0,0)

    elif command == 'all_off':
        apagar()

    np.write()  # escreve no NeoPixel

ble.on_write(on_rx)

while True:
    time.sleep(1)

