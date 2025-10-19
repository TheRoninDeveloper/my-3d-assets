import React, { Suspense } from "react";
import { useGLTF } from "@react-three/drei/native";

export default function GymModel() {
  const { scene } = useGLTF("https://drive.google.com/file/d/1DzcTjSnoxAxS5MjLdwDEIJjk-CQelqZm/view?usp=drive_link"); // Use your hosted GLB
  return <primitive object={scene} />;
}
