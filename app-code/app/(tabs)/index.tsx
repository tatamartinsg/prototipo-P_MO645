import { Buffer } from "buffer";
import React, { useEffect, useState } from "react";
import { Alert, Button, PermissionsAndroid, Platform, StyleSheet, Text, View } from "react-native";
import { BleManager } from "react-native-ble-plx";

const DEVICE_NAME = "PicoLamp";
const SERVICE_UUID = "4fafc201-1fb5-459e-8fcc-c5c9c331914b"; // mesmo do ble_simple_peripheral
const CHAR_UUID = "beb5483e-36e1-4688-b7f5-ea07361b26a9";   // mesmo do ble_simple_peripheral

async function requestPermissions() {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
      PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    ]);

    console.log('🔐 Permissões Bluetooth:', granted);
  }
}

export default function App() {
  // const [manager] = useState(new BleManager());
  // const [device, setDevice] = useState(null);

  // useEffect(() => {
  //   requestPermissions(); // pede permissão ao abrir o app
  // }, []);

  // useEffect(() => {
  //   return () => manager.destroy();
  // }, []);

  // const connectToPico = async () => {
  //   Alert.alert("🔍 Procurando PicoLamp...");
  //   manager.startDeviceScan(null, null, async (error, scannedDevice) => {
  //     if (error) {
  //       console.log(error);
  //       return;
  //     }
  //     if (scannedDevice?.name === DEVICE_NAME) {
  //       manager.stopDeviceScan();
  //       try {
  //         const d = await scannedDevice.connect();
  //         await d.discoverAllServicesAndCharacteristics();
  //         await new Promise(res => setTimeout(res, 300)); // espera 300ms
  //         setDevice(d);
  //         Alert.alert("✅ Conectado ao PicoLamp!");
  //       } catch (e) {
  //         console.log(e);
  //       }
  //     }
  //   });
  // };

  // const sendCommand = async (command) => {
  //   if (!device) {
  //     Alert.alert("Erro", "Conecte primeiro ao PicoLamp.");
  //     return;
  //   }
  //   const value = Buffer.from(command).toString("base64");
  //   try {
  //     console.log("entrou")
  //     const response = await device.writeCharacteristicWithResponseForService(
  //       SERVICE_UUID,
  //       CHAR_UUID,
  //       value
  //     );
  //     console.log("response:", response);
  //     console.log("Comando enviado:", command);
  //   } catch (e) {
  //     console.log(e);
  //   }
  // };

  const device = true;

  const connectToPico = () => {
    console.log("teste- so pra web")
  }

   const sendCommand = (param: any) => {
    console.log("teste- so pra web")
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💡 PicoLamp Controller RGB</Text>
      <Button title="Conectar ao PicoLamp" onPress={connectToPico} />
      <View style={{ height: 20 }} />
      
      {/* Botões para controle individual de cada cor */}
      <Text style={{ fontWeight: 'bold', marginTop: 10 }}>🔴 Vermelho</Text>
      <Button title="Red ON" onPress={() => sendCommand("r_on")} />
      <Button title="Red OFF" onPress={() => sendCommand("r_off")} />

      <Text style={{ fontWeight: 'bold', marginTop: 10 }}>🟢 Verde</Text>
      <Button title="Green ON" onPress={() => sendCommand("g_on")} />
      <Button title="Green OFF" onPress={() => sendCommand("g_off")} />

      <Text style={{ fontWeight: 'bold', marginTop: 10 }}>🔵 Azul</Text>
      <Button title="Blue ON" onPress={() => sendCommand("b_on")} />
      <Button title="Blue OFF" onPress={() => sendCommand("b_off")} />

      <View style={{ height: 20 }} />
      <Button title="All OFF" onPress={() => sendCommand("all_off")} />

      <View style={{ marginTop: 20 }}>
        <Text>📶 Status: {device ? "Conectado" : "Desconectado"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "white" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
});
