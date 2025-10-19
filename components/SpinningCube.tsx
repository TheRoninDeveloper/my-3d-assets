import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber/native";

export default function SpinningCube() {
  const ref = useRef();
  useFrame(() => {
    if(ref.current) {
      ref.current.rotation.x += 0.01;
      ref.current.rotation.y += 0.02;
    }
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[1,1,1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}
