from bluetooth import BLE, UUID
import time
from micropython import const
from ble_advertising import advertising_payload

_IRQ_CENTRAL_CONNECT = const(1)
_IRQ_CENTRAL_DISCONNECT = const(2)
_IRQ_GATTS_WRITE = const(3)

class BLESimplePeripheral:
    def __init__(self, name="PicoLamp"):
        self.name = name
        self.ble = BLE()
        self.ble.active(True)
        self.ble.irq(self._irq)

        # Criando UUIDs corretamente com a classe UUID
        UART_SERVICE_UUID = UUID("4fafc201-1fb5-459e-8fcc-c5c9c331914b")
        UART_TX_CHAR_UUID = UUID("beb5483e-36e1-4688-b7f5-ea07361b26a8")
        UART_RX_CHAR_UUID = UUID("beb5483e-36e1-4688-b7f5-ea07361b26a9")

        # Serviço e características
        self._tx = (UART_TX_CHAR_UUID, 0x10)  # notificável
        self._rx = (UART_RX_CHAR_UUID, 0x08)  # write
        self._service = (UART_SERVICE_UUID, (self._tx, self._rx))

        # Registrar serviço
        ((self.tx_handle, self.rx_handle),) = self.ble.gatts_register_services((self._service,))

        self._connections = set()
        self._write_callback = None

        self._advertise()

    def _irq(self, event, data):
        if event == _IRQ_CENTRAL_CONNECT:
            conn_handle, _, _ = data
            self._connections.add(conn_handle)
            print("Conectado:", conn_handle)
        elif event == _IRQ_CENTRAL_DISCONNECT:
            conn_handle, _, _ = data
            self._connections.remove(conn_handle)
            print("Desconectado:", conn_handle)
            self._advertise()
        elif event == _IRQ_GATTS_WRITE:
            conn_handle, value_handle = data
            if value_handle == self.rx_handle:
                msg = self.ble.gatts_read(self.rx_handle)
                if self._write_callback:
                    self._write_callback(msg)

    def on_write(self, callback):
        self._write_callback = callback

    def send(self, data):
        for conn_handle in self._connections:
            self.ble.gatts_notify(conn_handle, self.tx_handle, data)

    def _advertise(self, interval_us=500000):
        payload = advertising_payload(name=self.name)
        self.ble.gap_advertise(interval_us, adv_data=payload)
        print("Anunciando como", self.name)

