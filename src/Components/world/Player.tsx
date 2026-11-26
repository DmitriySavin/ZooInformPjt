
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { worldCollisions } from "./collisions";

export default function Player() {
  const { camera } = useThree();

  const keys = useRef({
    w: false,
    a: false,
    s: false,
    d: false,
  });

  const forward = useRef(new Vector3());
  const right = useRef(new Vector3());
  const direction = useRef(new Vector3());

  const playerRadius = 0.4;

  const isBlocked = (x: number, z: number) => {
    for (const obstacle of worldCollisions) {
      if (obstacle.type === "circle") {
        const dx = x - obstacle.x;
        const dz = z - obstacle.z;
        const minDistance = playerRadius + obstacle.radius;

        if (dx * dx + dz * dz < minDistance * minDistance) {
          return true;
        }
      }

      if (obstacle.type === "box") {
        const closestX = Math.max(
          obstacle.x - obstacle.halfWidth,
          Math.min(x, obstacle.x + obstacle.halfWidth)
        );

        const closestZ = Math.max(
          obstacle.z - obstacle.halfDepth,
          Math.min(z, obstacle.z + obstacle.halfDepth)
        );

        const dx = x - closestX;
        const dz = z - closestZ;

        if (dx * dx + dz * dz < playerRadius * playerRadius) {
          return true;
        }
      }
    }

    return false;
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.code) {
        case "KeyW":
          keys.current.w = true;
          break;
        case "KeyA":
          keys.current.a = true;
          break;
        case "KeyS":
          keys.current.s = true;
          break;
        case "KeyD":
          keys.current.d = true;
          break;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case "KeyW":
          keys.current.w = false;
          break;
        case "KeyA":
          keys.current.a = false;
          break;
        case "KeyS":
          keys.current.s = false;
          break;
        case "KeyD":
          keys.current.d = false;
          break;
      }
    };

    const handleBlur = () => {
      keys.current = {
        w: false,
        a: false,
        s: false,
        d: false,
      };
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);

  useFrame((_, delta) => {
    camera.getWorldDirection(forward.current);
    forward.current.y = 0;
    forward.current.normalize();

    right.current.crossVectors(forward.current, camera.up).normalize();

    direction.current.set(0, 0, 0);

    if (keys.current.w) direction.current.add(forward.current);
    if (keys.current.s) direction.current.sub(forward.current);
    if (keys.current.d) direction.current.add(right.current);
    if (keys.current.a) direction.current.sub(right.current);

    if (direction.current.lengthSq() > 0) {
      direction.current.normalize();

      const distance = 8 * Math.min(delta, 0.05);

      const moveX = direction.current.x * distance;
      const moveZ = direction.current.z * distance;

      // Движение по X
      const nextX = camera.position.x + moveX;

      if (!isBlocked(nextX, camera.position.z)) {
        camera.position.x = nextX;
      }

      // Движение по Z
      const nextZ = camera.position.z + moveZ;

      if (!isBlocked(camera.position.x, nextZ)) {
        camera.position.z = nextZ;
      }
    }

    camera.position.y = 2;
  });

  return null;
}
