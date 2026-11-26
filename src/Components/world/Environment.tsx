
import { useMemo } from "react";
import { createEnvironmentLayout } from "./environmentLayout";

function Tree({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.18, 0.32, 2.5, 7]} />
        <meshStandardMaterial color="#63442c" roughness={1} />
      </mesh>

      <mesh position={[0, 2.7, 0]} castShadow>
        <coneGeometry args={[1.55, 2.7, 7]} />
        <meshStandardMaterial color="#315f35" roughness={1} />
      </mesh>

      <mesh position={[0, 3.65, 0]} castShadow>
        <coneGeometry args={[1.2, 2.5, 7]} />
        <meshStandardMaterial color="#3d7540" roughness={1} />
      </mesh>

      <mesh position={[0, 4.5, 0]} castShadow>
        <coneGeometry args={[0.8, 2, 7]} />
        <meshStandardMaterial color="#4b8046" roughness={1} />
      </mesh>
    </group>
  );
}

function Bush({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh position={[-0.35, 0.45, 0]} castShadow>
        <dodecahedronGeometry args={[0.65, 1]} />
        <meshStandardMaterial color="#416d39" roughness={1} />
      </mesh>

      <mesh position={[0.3, 0.4, 0.1]} castShadow>
        <dodecahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial color="#527d40" roughness={1} />
      </mesh>

      <mesh position={[0, 0.65, -0.3]} castShadow>
        <dodecahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#63894a" roughness={1} />
      </mesh>
    </group>
  );
}

function Rock({ scale = 1 }: { scale?: number }) {
  return (
    <mesh
      scale={scale}
      rotation={[0.2, 0.5, 0.1]}
      position={[0, 0.25, 0]}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[0.55, 0]} />
      <meshStandardMaterial color="#77786c" roughness={1} />
    </mesh>
  );
}

export default function Environment() {
  const { trees, bushes, rocks } = useMemo(
    () => createEnvironmentLayout(),
    []
  );

  return (
    <group>
      {/* Деревья */}
      {trees.map((tree) => (
        <group
          key={`tree-${tree.id}`}
          position={[tree.x, 0, tree.z]}
          rotation={[0, tree.rotation, 0]}
        >
          <Tree scale={tree.scale} />
        </group>
      ))}

      {/* Кусты */}
      {bushes.map((bush) => (
        <group
          key={`bush-${bush.id}`}
          position={[bush.x, 0, bush.z]}
          rotation={[0, bush.rotation, 0]}
        >
          <Bush scale={bush.scale} />
        </group>
      ))}

      {/* Камни */}
      {rocks.map((rock) => (
        <group
          key={`rock-${rock.id}`}
          position={[rock.x, 0, rock.z]}
          rotation={[0, rock.rotation, 0]}
        >
          <Rock scale={rock.scale} />
        </group>
      ))}
    </group>
  );
}
