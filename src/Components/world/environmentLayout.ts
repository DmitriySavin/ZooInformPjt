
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
      const radius = footprint * scale;

      // Главная дорожка.
      const onMainPath =
        Math.abs(x) < 2.5 + radius + 0.5;

      // Поперечные дорожки.
      const onCrossPath =
        Math.abs(z - 15) < 2.5 + radius + 0.5 ||
        Math.abs(z + 15) < 2.5 + radius + 0.5 ||
        Math.abs(z + 30) < 2.5 + radius + 0.5;

      // Ответвление к Sahur.
      const onSahurPath =
        x > -6.5 - radius &&
        x < 0.5 + radius &&
        Math.abs(z - 30) < 2.5 + radius;

      const onTrippiTroppiPath =
        Math.abs(x + 30) < 2.5 + radius &&
        z > 15 - radius &&
        z < 28 + radius;

      const onComingSoonPath =
        Math.abs(x - 30) < 2.5 + radius &&
        z > 15 - radius &&
        z < 28 + radius;

      const onNorthExhibitApproach =
        (Math.abs(x + 30) < 2.5 + radius || Math.abs(x - 30) < 2.5 + radius) &&
        z > -24.5 - radius && z < -14.5 + radius;

      const onMidExhibitApproach =
        (Math.abs(x + 30) < 2.5 + radius || Math.abs(x - 30) < 2.5 + radius) &&
        z > -15.5 - radius && z < -5.5 + radius;

      // Tralalero.
      const tralalero =
        x + radius > 5.5 &&
        x - radius < 18.5 &&
        z + radius > -6.5 &&
        z - radius < 6.5;

      // Desert.
      const desert =
        x + radius > -18.5 &&
        x - radius < -5.5 &&
        z + radius > -6.5 &&
        z - radius < 6.5;

      // Sahur.
      const sahur =
        x + radius > -18.5 &&
        x - radius < -5.5 &&
        z + radius > 23.5 &&
        z - radius < 36.5;

      const trippiTroppi =
        x + radius > -36.5 &&
        x - radius < -23.5 &&
        z + radius > 23.5 &&
        z - radius < 36.5;

      const comingSoon =
        x + radius > 23.5 &&
        x - radius < 36.5 &&
        z + radius > 23.5 &&
        z - radius < 36.5;

      const centralNorthwestExhibit =
        x + radius > -18 && x - radius < -6 &&
        z + radius > 39 && z - radius < 51;

      const centralNortheastExhibit =
        x + radius > 6 && x - radius < 18 &&
        z + radius > 39 && z - radius < 51;

      const westNorthExhibit =
        x + radius > -36.5 && x - radius < -23.5 &&
        z + radius > -6.5 && z - radius < 6.5;

      const eastNorthExhibit =
        x + radius > 23.5 && x - radius < 36.5 &&
        z + radius > -6.5 && z - radius < 6.5;

      // Подходы ко входам.
      const blocksTralaleroEntrance =
        x + radius > 3 &&
        x - radius < 8 &&
        Math.abs(z) < 4.5 + radius;

      const blocksDesertEntrance =
        x + radius > -8 &&
        x - radius < -3 &&
        Math.abs(z) < 4.5 + radius;

      if (
        onMainPath ||
        onCrossPath ||
        onSahurPath ||
        onTrippiTroppiPath ||
        onComingSoonPath ||
        onNorthExhibitApproach ||
        onMidExhibitApproach ||
        tralalero ||
        desert ||
        sahur ||
        trippiTroppi ||
        comingSoon ||
        centralNorthwestExhibit ||
        centralNortheastExhibit ||
        westNorthExhibit ||
        eastNorthExhibit ||
        blocksTralaleroEntrance ||
        blocksDesertEntrance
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

    if (object) objects.push(object);
  }

  return objects;
}

export function createEnvironmentLayout() {
  const random = randomGenerator(7821);

  return {
    trees: createPositions(
      42, 12, 39, -75, 55, 1.8, random
    ),

    bushes: createPositions(
      48, 7, 34, -75, 55, 1.1, random
    ),

    rocks: createPositions(
      38, 6, 36, -75, 55, 0.65, random
    ),
  };
}
