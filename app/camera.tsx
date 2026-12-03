/*
==========================================
TABLE OF CONTENTS
1.1 IMPORTS SECTION
1.2 EXPORT DEFAULT FUNCTION
    2.1 STATE SECTION
    2.2 FUNCTION SECTION
    2.3 CONDITIONAL RENDERING
    2.4 MAIN RENDERING
        3.1 CAMERA VIEW
        3.2 BUTTON CONTAINER
            4.1 FLIP CAMERA BUTTON
1.3 STYLESHEET SECTION
==========================================
*/

// 1.1 IMPORTS SECTION
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";

// 1.2 EXPORT DEFAULT FUNCTION
export default function CameraScreen() {
  // 2.1 STATE SECTION
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();

  // 2.2 FUNCTION SECTION
  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  // 2.3 CONDITIONAL RENDERING
  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Memeriksa permission kamera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Aplikasi membutuhkan akses kamera</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Izinkan Kamera</Text>
        </Pressable>
      </View>
    );
  }

  // 2.4 MAIN RENDERING
  return (
    <View style={styles.container}>
      {/* 3.1 CAMERA VIEW */}
      <CameraView style={styles.camera} facing={facing} />

      {/* 3.2 BUTTON CONTAINER */}
      <View style={styles.buttonContainer}>
        {/* 4.1 FLIP CAMERA BUTTON */}
        <Pressable style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.buttonText}>Ganti Kamera</Text>
        </Pressable>
      </View>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  message: {
    marginBottom: 16,
    textAlign: "center",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#222",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
});