import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { CatmullRomCurve3, Group, Vector3 } from "three";
import ProximityMusic from "./LiriliLarillaMusic";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/characters/bombardino-crocodilo.glb`;
const FLIGHT_ALTITUDE = 11;
const FLIGHT_SPEED = 3;
const MODEL_CENTER_Y = 6.95;
const MODEL_SCALE = 0.1;

const flightPath = new CatmullRomCurve3(
  [
    new Vector3(12, 0, 0),
    new Vector3(12, 0, 30),
    new Vector3(-12, 0, 30),
    new Vector3(-12, 0, 0),
  ],
  true,
  "centripetal"
);
const flightPathLength = flightPath.getLength();

export default function BombardiroFlight() {
  const flightGroup = useRef<Group>(null);
  const elapsed = useRef(0);
  const point = useMemo(() => new Vector3(), []);
  const tangent = useMemo(() => new Vector3(), []);
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => scene.clone(), [scene]);

  useFrame((_, delta) => {
    const group = flightGroup.current;

    if (!group) return;

    elapsed.current += delta;
    const progress =
      ((elapsed.current * FLIGHT_SPEED) % flightPathLength) /
      flightPathLength;

    flightPath.getPointAt(progress, point);
    flightPath.getTangentAt(progress, tangent);

    group.position.set(
      point.x,
      FLIGHT_ALTITUDE + Math.sin(elapsed.current * 2.2) * 0.2,
      point.z
    );
    group.rotation.y = Math.atan2(tangent.x, tangent.z);
  });

  return (
    <group ref={flightGroup}>
      <group scale={MODEL_SCALE}>
        <primitive
          object={model}
          position={[0, 0, -MODEL_CENTER_Y]}
        />
      </group>
      <ProximityMusic
        src="/bombardiro-flyby.mp3"
        targetRef={flightGroup}
        label="Bombardiro flyby"
        fullVolumeRadius={8}
        audibleRadius={15}
      />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
