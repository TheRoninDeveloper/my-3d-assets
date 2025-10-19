import React, { Suspense } from "react";
import { View, StyleSheet } from "react-native";
import { Canvas } from "@react-three/fiber/native";
import { OrbitControls } from "@react-three/drei/native";
import GymModel from "../components/GymModel";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Canvas>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 10, 5]} intensity={1.2} />
        <OrbitControls />
        <Suspense fallback={null}>
          <GymModel />
        </Suspense>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
});
