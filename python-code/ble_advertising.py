# ble_advertising.py
import struct

_ADV_TYPE_FLAGS = 0x01
_ADV_TYPE_NAME = 0x09
_ADV_TYPE_UUID16_COMPLETE = 0x03
def advertising_payload(limited_disc=False, br_edr=False, name=None, services=None):
    payload = bytearray()

    def _append(adv_type, value):
        nonlocal payload
        payload += struct.pack("BB", len(value) + 1, adv_type) + value

    # Flags
    flags = (0x02 if limited_disc else 0x06) + (0x00 if br_edr else 0x00)
    _append(_ADV_TYPE_FLAGS, struct.pack("B", flags))

    # Name
    if name:
        _append(_ADV_TYPE_NAME, name.encode())

    # Remova o bloco de services 16-bit
    # 128-bit não é suportado aqui, e não é necessário

    return payload

