import { Buffer } from "buffer";
import React, { useEffect, useState } from "react";
import { Alert, Button, PermissionsAndroid, Platform, StyleSheet, Text, View, ImageBackground, StatusBar } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import SystemNavigationBar from 'react-native-system-navigation-bar';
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
  const [manager] = useState(new BleManager());
  const [device, setDevice] = useState(null);
  const [pagina, setPagina] = React.useState<'menu' | 'game' | 'redeSocial' | 'video' | 'audio'>('menu');

  useEffect(() => {
    requestPermissions(); // pede permissão ao abrir o app
    SystemNavigationBar.navigationHide();
  }, []);

  useEffect(() => {
    return () => manager.destroy();
  }, []);

  const connectToPico = async () => {
    Alert.alert("🔍 Procurando PicoLamp...");
    manager.startDeviceScan(null, null, async (error, scannedDevice) => {
      if (error) {
        console.log(error);
        return;
      }
      if (scannedDevice?.name === DEVICE_NAME) {
        manager.stopDeviceScan();
        try {
          const d = await scannedDevice.connect();
          await d.discoverAllServicesAndCharacteristics();
          await new Promise(res => setTimeout(res, 300)); // espera 300ms
          setDevice(d);
          Alert.alert("✅ Conectado ao PicoLamp!");
        } catch (e) {
          console.log(e);
        }
      }
    });
  };

  const sendCommand = async (command) => {
    if (!device) {
      Alert.alert("Erro", "Conecte primeiro ao PicoLamp.");
      return;
    }
    const value = Buffer.from(command).toString("base64");
    try {
      console.log("entrou")
      const response = await device.writeCharacteristicWithResponseForService(
        SERVICE_UUID,
        CHAR_UUID,
        value
      );
      console.log("response:", response);
      console.log("Comando enviado:", command);
    } catch (e) {
      console.log(e);
    }
  };

  const onPressYoutube = () => {
    setPagina('video');
    sendCommand('g_on')
  }

  const onPressSpotify = () => {
    setPagina('audio');
    sendCommand('b_on')
  }

  const onPressTwitter = () => {
    setPagina('redeSocial');
    sendCommand('r_on')
  }

  const onPressGame = () => {
    setPagina('game');
    sendCommand('p_on')
  }

  const onPressMenu = () => {
    setPagina('menu');
    sendCommand('all_off')
  }

  const renderPagina = (pagina) => {
    switch (pagina) {
      case 'video':
        return (
           <ImageBackground
              source={require('../../assets/images/video.jpg')}
              style={styles.background}
              resizeMode="stretch"
            >
              <View style={styles.overlay}>                
                <Button title="Voltar" onPress={onPressMenu} />
              </View>              
            </ImageBackground>
        );
      case 'redeSocial':
        return (
            <ImageBackground
              source={require('../../assets/images/redeSocial.jpg')}
              style={styles.background}
              resizeMode="stretch"
            >
              <View style={styles.overlay}>                
                <Button title="Voltar" onPress={onPressMenu} />
              </View>             
            </ImageBackground>
        );
      case 'game':
        return (
          <ImageBackground
              source={require('../../assets/images/game.jpg')}
              style={styles.background}
              resizeMode="stretch"
            >
              <View style={styles.overlay}>                
                <Button title="Voltar" onPress={onPressMenu} />
              </View>              
            </ImageBackground>
        );
      case 'audio':
        return (
          <ImageBackground
              source={require('../../assets/images/audio.jpg')}
              style={styles.background}
              resizeMode="stretch"
            >
              <View style={styles.overlay}>                
                <Button title="Voltar" onPress={onPressMenu} />
              </View>              
            </ImageBackground>
        );
      case 'menu':
      default:
        return <ImageBackground
              source={require('../../assets/images/menu.jpg')}
              style={styles.background}
              resizeMode="stretch"
            >
              <View style={{ marginTop: 20 }}>
                <Text>📶 Status: {device ? "Conectado" : "Desconectado"}</Text>
              </View>
              <View style={{ height: 20 }} />
              <Button title="💡 Conectar ao PicoLamp" onPress={connectToPico} />
              <View style={{ height: 150 }} />

              <View style={styles.overlayMenu}>                
               <View style={styles.btnMenu}><Button title="Youtube" onPress={onPressYoutube}/></View>
               <View style={styles.btnMenu}><Button title="Spotify" onPress={onPressSpotify}/></View>
               <View style={styles.btnMenu}><Button title="Twitter" onPress={onPressTwitter}/></View>
               <View style={styles.btnMenu}><Button title="game" onPress={onPressGame}/></View>
              </View>
              
            </ImageBackground>;
    }
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['left', 'right']}>
        <StatusBar hidden={true} />
        {renderPagina(pagina)}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "white" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  fixed: {position: "fixed"},
  background: {
    position: 'fixed',
    height: "100%",
    width: "100%",    
    flexDirection: 'column',
    flex: 1,              // Faz a imagem ocupar todo o espaço
    justifyContent: 'flex-end', // Centraliza o conteúdo verticalmente
    alignItems: 'center',     // Centraliza horizontalmente
  },
  overlay: {
    opacity: 0,
    padding: 15,
    paddingRight: '20%',
    borderRadius: 5,
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 0,
    justifyContent: 'flex-end',
    //backgroundColor: '#fff',
    width: '100%'
  },
  text: {
    color: 'white',
    fontSize: 20,
    marginBottom: 10,
  },
  overlayMenu: {
    opacity: 0,
    padding: 10,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    marginBottom: '12%',
    backgroundColor: "#fff"
  }, 
  btnMenu: {
    marginTop: 15,
    marginBottom: 15,
    width: '25%',
    backgroundColor: "#000"
  }
});