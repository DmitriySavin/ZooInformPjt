import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Shape, ShapeGeometry, Vector3 } from "three";
import { Text } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";

import {
  navigationNodeMap,
  START_NODE_ID,
  type TravelRequest,
} from "./navigationGraph";
import { MUSIC_VOLUME_SCALE } from "./musicSettings";

const CAMERA_HEIGHT = 2;
const LOOK_SENSITIVITY = 0.004;
const MAX_PITCH = Math.PI / 2.25;
const MOVE_SPEED = 4.5;
const STOOL_POSITION = new Vector3(0, 0, 47.2);
const SEATED_CAMERA_POSITION = new Vector3(0, 1.35, 47.05);
const SEAT_INTERACTION_DISTANCE = 4;
const HIDDEN_ARROW_DIRECTIONS = new Set([
  "node_-5_-30->node_-15_-30",
  "node_5_-30->node_15_-30",
]);

interface PlayerProps {
  travelRequest: TravelRequest | null;
}

const arrowShape = new Shape();

arrowShape.moveTo(0, 0.78);
arrowShape.lineTo(-0.34, 0.25);
arrowShape.lineTo(-0.13, 0.25);
arrowShape.lineTo(-0.13, -0.55);
arrowShape.lineTo(0.13, -0.55);
arrowShape.lineTo(0.13, 0.25);
arrowShape.lineTo(0.34, 0.25);
arrowShape.closePath();

const arrowGeometry = new ShapeGeometry(arrowShape);

function NavigationArrow({
  position,
  rotation,
  disabled,
  onClick,
}: {
  position: [number, number, number];
  rotation: number;
  disabled: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();

    if (!disabled) {
      onClick();
    }
  };

  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
      onPointerOver={(event) => {
        event.stopPropagation();

        if (!disabled) {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "grab";
      }}
      onClick={handleClick}
    >
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.015, 0]}
      >
        <circleGeometry args={[0.85, 40]} />
        <meshBasicMaterial
          color={hovered ? "#ffffff" : "#dcebbf"}
          transparent
          opacity={disabled ? 0.05 : hovered ? 0.3 : 0.13}
          depthWrite={false}
        />
      </mesh>

      <mesh
        geometry={arrowGeometry}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0.065, 0]}
      >
        <meshBasicMaterial
          color={hovered ? "#ffffff" : "#f4e8c9"}
          transparent
          opacity={disabled ? 0.3 : hovered ? 1 : 0.88}
          side={2}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default function Player({ travelRequest }: PlayerProps) {
  const { camera, gl } = useThree();

  const [currentNodeId, setCurrentNodeId] = useState(
    START_NODE_ID
  );

  const currentNode = navigationNodeMap[currentNodeId];

  const targetPosition = useRef(
    new Vector3(
      currentNode.x,
      CAMERA_HEIGHT,
      currentNode.z
    )
  );

  // Узел, к которому сейчас движется камера.
  const pendingNodeId = useRef<string | null>(null);

  const yaw = useRef(0);
  const pitch = useRef(0);
  const seated = useRef(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const [nearSeat, setNearSeat] = useState(false);
  const [isSeated, setIsSeated] = useState(false);

  const dragging = useRef(false);
  const previousMouse = useRef({ x: 0, y: 0 });

  const moveTo = (nodeId: string) => {
    // Не запускаем новый переход, пока предыдущий не завершён.
    if (pendingNodeId.current !== null) return;

    const node = navigationNodeMap[nodeId];

    if (!node) return;

    // Разрешаем движение только к соседним точкам.
    if (!currentNode.neighbors.includes(nodeId)) return;

    pendingNodeId.current = nodeId;

    targetPosition.current.set(
      node.x,
      CAMERA_HEIGHT,
      node.z
    );
  };

  useEffect(() => {
    if (travelRequest === null) return;

    const node = navigationNodeMap[travelRequest.nodeId];

    if (!node) {
      console.error(
        `Unknown quick-travel destination: ${travelRequest.nodeId}`
      );
      return;
    }

    pendingNodeId.current = node.id;
    targetPosition.current.set(node.x, CAMERA_HEIGHT, node.z);
    yaw.current = travelRequest.yaw;
    pitch.current = travelRequest.pitch ?? 0.18;
  }, [travelRequest]);

  useEffect(() => {
    const canvas = gl.domElement;

    canvas.style.cursor = "grab";
    canvas.style.touchAction = "none";

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;

      dragging.current = true;

      previousMouse.current = {
        x: event.clientX,
        y: event.clientY,
      };

      canvas.style.cursor = "grabbing";
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!dragging.current) return;

      const deltaX =
        event.clientX - previousMouse.current.x;

      const deltaY =
        event.clientY - previousMouse.current.y;

      previousMouse.current = {
        x: event.clientX,
        y: event.clientY,
      };

      yaw.current -= deltaX * LOOK_SENSITIVITY;
      pitch.current -= deltaY * LOOK_SENSITIVITY;

      pitch.current = Math.max(
        -MAX_PITCH,
        Math.min(MAX_PITCH, pitch.current)
      );
    };

    const handlePointerUp = () => {
      dragging.current = false;
      canvas.style.cursor = "grab";
    };

    const handleBlur = () => {
      dragging.current = false;
      canvas.style.cursor = "grab";
    };

    canvas.addEventListener("pointerdown", handlePointerDown);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("blur", handleBlur);

    return () => {
      canvas.removeEventListener("pointerdown", handlePointerDown);

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handleBlur);

      canvas.style.cursor = "";
      canvas.style.touchAction = "";
      document.body.style.cursor = "";
    };
  }, [gl]);

  useEffect(() => {
    const music = new Audio(`${import.meta.env.BASE_URL}bleach-sad-song.mp3`);
    music.loop = true;
    music.preload = "auto";
    const targetVolume = 0.65 * MUSIC_VOLUME_SCALE;
    const fadeInStartVolume = 0.08 * MUSIC_VOLUME_SCALE;
    music.volume = targetVolume;
    music.load();
    let fadeFrame: number | null = null;
    let fadeOutPosition: number | null = null;
    audio.current = music;

    const handleSeatKey = (event: KeyboardEvent) => {
      if (event.code !== "KeyE" || event.repeat) return;
      if (event.target instanceof HTMLElement && event.target.isContentEditable) return;
      if (!seated.current && camera.position.distanceTo(STOOL_POSITION) > SEAT_INTERACTION_DISTANCE) return;

      event.preventDefault();
      seated.current = !seated.current;
      setIsSeated(seated.current);

      if (seated.current) {
        if (fadeFrame !== null) cancelAnimationFrame(fadeFrame);
        fadeFrame = null;
        if (fadeOutPosition !== null) {
          music.pause();
          music.currentTime = fadeOutPosition;
          fadeOutPosition = null;
        }
        pendingNodeId.current = null;
        targetPosition.current.copy(SEATED_CAMERA_POSITION);
        yaw.current = Math.PI;
        pitch.current = 0;
        // Keep the initial level above zero so browsers start the media
        // immediately, then fade smoothly up to the normal volume.
        music.volume = fadeInStartVolume;
        void music.play().catch((error: unknown) => {
          console.error("Could not play the Bleach piano music:", error);
          music.volume = targetVolume;
        });
        const fadeStartedAt = performance.now();
        const fadeIn = (now: number) => {
          if (!seated.current) {
            fadeFrame = null;
            return;
          }
          const progress = Math.min((now - fadeStartedAt) / 1800, 1);
          music.volume =
            fadeInStartVolume + (targetVolume - fadeInStartVolume) * progress;
          if (progress < 1) fadeFrame = requestAnimationFrame(fadeIn);
          else fadeFrame = null;
        };
        fadeFrame = requestAnimationFrame(fadeIn);
      } else {
        targetPosition.current.set(currentNode.x, CAMERA_HEIGHT, currentNode.z);
        yaw.current = 0;
        pitch.current = 0;
        if (fadeFrame !== null) cancelAnimationFrame(fadeFrame);
        fadeOutPosition = music.currentTime;
        const fadeOutStartedAt = performance.now();
        const fadeOutStartingVolume = music.volume;
        const fadeOut = (now: number) => {
          const progress = Math.min((now - fadeOutStartedAt) / 900, 1);
          music.volume = fadeOutStartingVolume * (1 - progress);
          if (progress < 1) {
            fadeFrame = requestAnimationFrame(fadeOut);
            return;
          }

          music.pause();
          if (fadeOutPosition !== null) music.currentTime = fadeOutPosition;
          fadeOutPosition = null;
          music.volume = targetVolume;
          fadeFrame = null;
        };
        fadeFrame = requestAnimationFrame(fadeOut);
      }
    };

    window.addEventListener("keydown", handleSeatKey);
    return () => {
      window.removeEventListener("keydown", handleSeatKey);
      if (fadeFrame !== null) cancelAnimationFrame(fadeFrame);
      music.pause();
      audio.current = null;
    };
  }, [camera, currentNode]);

  useFrame((_, delta) => {
    const isNearSeat = camera.position.distanceTo(STOOL_POSITION) <= SEAT_INTERACTION_DISTANCE;
    setNearSeat((wasNear) => wasNear === isNearSeat ? wasNear : isNearSeat);

    if (seated.current) {
      camera.position.copy(SEATED_CAMERA_POSITION);
      camera.rotation.order = "YXZ";
      camera.rotation.set(pitch.current, yaw.current, 0);
      return;
    }

    const smoothness =
      1 - Math.exp(-MOVE_SPEED * Math.min(delta, 0.05));

    camera.position.lerp(
      targetPosition.current,
      smoothness
    );

    // Завершаем переход только после прибытия камеры.
    if (
      camera.position.distanceToSquared(
        targetPosition.current
      ) < 0.0004
    ) {
      camera.position.copy(targetPosition.current);

      if (pendingNodeId.current !== null) {
        setCurrentNodeId(pendingNodeId.current);
        pendingNodeId.current = null;
      }
    }

    camera.rotation.order = "YXZ";

    camera.rotation.set(
      pitch.current,
      yaw.current,
      0
    );
  });

  if (!currentNode) return null;

  const isMoving = pendingNodeId.current !== null;

  return (
    <group>
      <group>
        {/* Stool faces Cavallo Virtuoso, which is the piano brainrot. */}
        <mesh position={[0, 0.48, 47.2]} castShadow>
          <boxGeometry args={[1.4, 0.2, 1.05]} />
          <meshStandardMaterial color="#51352b" roughness={0.8} />
        </mesh>
        {[[-0.53, -0.4], [0.53, -0.4], [-0.53, 0.4], [0.53, 0.4]].map(([x, z], index) => (
          <mesh key={index} position={[x, 0.23, 47.2 + z]} castShadow>
            <cylinderGeometry args={[0.055, 0.065, 0.46, 8]} />
            <meshStandardMaterial color="#38241d" />
          </mesh>
        ))}
        {nearSeat && (
          <Text position={[0, 2.05, 48.3]} rotation={[0, Math.PI, 0]} fontSize={0.1} color="#ffffff" anchorX="center" anchorY="middle" outlineWidth={0.008} outlineColor="#211c25">
            {seated.current ? "E — встать" : "E — сесть и слушать"}
          </Text>
        )}
      </group>
      {!isSeated && currentNode.neighbors
        .filter(
          (neighborId) =>
            !HIDDEN_ARROW_DIRECTIONS.has(
              `${currentNodeId}->${neighborId}`
            )
        )
        .map((neighborId) => {
          const neighbor = navigationNodeMap[neighborId];

          if (!neighbor) return null;

          const dx = neighbor.x - currentNode.x;
          const dz = neighbor.z - currentNode.z;

          const distance = Math.hypot(dx, dz);

          if (distance === 0) return null;

          const offset = Math.min(1.5, distance * 0.3);

          const x =
            currentNode.x + (dx / distance) * offset;

          const z =
            currentNode.z + (dz / distance) * offset;

          const rotation = Math.atan2(dx, dz);

          return (
            <NavigationArrow
              key={neighborId}
              position={[x, 0.075, z]}
              rotation={rotation}
              disabled={isMoving}
              onClick={() => moveTo(neighborId)}
            />
          );
        })}
    </group>
  );
}
