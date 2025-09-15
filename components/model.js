import React from "react";
import { useGLTF } from "@react-three/drei";

export default function Model(props) {
  const { scene } = useGLTF("/models/myModel.glb"); // path to your model
  return <primitive object={scene} {...props} />;
}
