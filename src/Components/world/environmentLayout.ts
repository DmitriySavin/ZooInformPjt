
export interface EnvironmentObject {
  id: number;
  x: number;
  z: number;
  rotation: number;
  scale: number;
}

function randomGenerator(initialSeed: number) {
  let seed = initialSeed;

  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function createPositions(
  count: number,
  minDistance: number,
  maxDistance: number,
  minZ: number,
  maxZ: number,
  footprint: number,
  random: () => number
): EnvironmentObject[] {
  const objects: EnvironmentObject[] = [];

  for (let index = 0; index < count; index++) {
    let object: EnvironmentObject | null = null;

    for (let attempt = 0; attempt < 500; attempt++) {
      const side = random() > 0.5 ? 1 : -1;

      const x =
        side *
        (minDistance + random() * (maxDistance - minDistance));

      const z = minZ + random() * (maxZ - minZ);
      const scale = 0.75 + random() * 0.65;

      // Учитываем реальные габариты объекта.
      const radius = footprint * scale;

      // Главная дорожка: X = 0, ширина 5.
      const onMainPath = Math.abs(x) < 2.5 + radius + 0.35;

      // Поперечные дорожки: Z = -15 и Z = 15.
      const onCrossPath =
        Math.abs(z + 15) < 2.5 + radius + 0.35 ||
        Math.abs(z - 15) < 2.5 + radius + 0.35;

      // Не размещаем декорации внутри первого вольера.
      const overlapsEnclosure =
        x + radius > 5.5 &&
        x - radius < 18.5 &&
        z + radius > -6.5 &&
        z - radius < 6.5;

      // Оставляем свободным подход ко входу.
      const blocksEntrance =
        x + radius > 3 &&
        x - radius < 8 &&
        Math.abs(z) < 4.5 + radius;

      if (
        onMainPath ||
        onCrossPath ||
        overlapsEnclosure ||
        blocksEntrance
      ) {
        continue;
      }

      object = {
        id: index,
        x,
        z,
        rotation: random() * Math.PI * 2,
        scale,
      };

      break;
    }

    if (object) {
      objects.push(object);
    }
  }

  return objects;
}

export function createEnvironmentLayout() {
  const random = randomGenerator(7821);

  return {
    trees: createPositions(
      34, 12, 34, -65, 25, 1.65, random
    ),

    bushes: createPositions(
      38, 7, 30, -65, 25, 1.1, random
    ),

    rocks: createPositions(
      28, 6, 32, -65, 25, 0.55, random
    ),
  };
}
