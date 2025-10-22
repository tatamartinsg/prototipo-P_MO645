import { Buffer } from "buffer";
import { Alert } from "react-native";

let device = null; // referência ao dispositivo real

export const connectToPico = async (manager) => {
  // Simulação no computador
  console.log("Simulação: Conectando ao PicoLamp...");
  Alert.alert("Simulação", "PicoLamp conectado (simulado)!");
  return true;
};

export const sendCommand = async (on) => {
  if (!device) {
    console.log("Simulação: enviando comando", on ? "LIGAR" : "DESLIGAR");
    Alert.alert("Simulação", `Comando ${on ? "LIGAR" : "DESLIGAR"} enviado!`);
    return;
  }

  // Aqui vai o código real para BLE
  const value = Buffer.from([on ? 1 : 0]).toString("base64");
  try {
    await device.writeCharacteristicWithoutResponseForService(
      "12345678-1234-5678-1234-56789abcdef0",
      "12345678-1234-5678-1234-56789abcdef1",
      value
    );
  } catch (err) {
    console.log(err);
  }
};
