
import { createEnvironmentLayout } from "./environmentLayout";

export type CollisionObject =
  | {
      type: "box";
      x: number;
      z: number;
      halfWidth: number;
      halfDepth: number;
    }
  | {
      type: "circle";
      x: number;
      z: number;
      radius: number;
    };

const { trees, bushes, rocks } = createEnvironmentLayout();

export const worldCollisions: CollisionObject[] = [
  // =====================================
  // ПЕРВЫЙ ВОЛЬЕР — ОГРАЖДЕНИЯ
  // =====================================

  { type: "box", x: 18, z: 0, halfWidth: 0.35, halfDepth: 6.4 },
  { type: "box", x: 12, z: -6, halfWidth: 6.4, halfDepth: 0.35 },
  { type: "box", x: 12, z: 6, halfWidth: 6.4, halfDepth: 0.35 },

  // Передняя сторона — проход открыт.
  { type: "box", x: 6, z: -4.5, halfWidth: 0.35, halfDepth: 1.9 },
  { type: "box", x: 6, z: 4.5, halfWidth: 0.35, halfDepth: 1.9 },

  // Столбы ограждения.
  ...[
    [18, -6], [18, -3], [18, 0], [18, 3], [18, 6],
    [9, -6], [12, -6], [15, -6],
    [9, 6], [12, 6], [15, 6],
    [6, -6], [6, -3], [6, 3], [6, 6],
  ].map(([x, z]) => ({
    type: "circle" as const,
    x,
    z,
    radius: 0.32,
  })),

  // Опоры входной арки.
  { type: "circle", x: 5.7, z: -2.45, radius: 0.42 },
  { type: "circle", x: 5.7, z: 2.45, radius: 0.42 },

  // =====================================
  // ДЕКОРАЦИИ ПЕРВОГО ВОЛЬЕРА
  // =====================================

  // Деревья.
  { type: "circle", x: 3.5, z: -9, radius: 0.45 },
  { type: "circle", x: 20, z: -9, radius: 0.55 },
  { type: "circle", x: 21, z: 9, radius: 0.5 },
  { type: "circle", x: 3.5, z: 9, radius: 0.4 },

  // Кусты.
  { type: "circle", x: 8, z: -7, radius: 0.75 },
  { type: "circle", x: 14, z: -7, radius: 0.9 },
  { type: "circle", x: 19, z: -4, radius: 0.75 },
  { type: "circle", x: 19, z: 4, radius: 0.8 },
  { type: "circle", x: 14, z: 7, radius: 0.75 },
  { type: "circle", x: 8, z: 7, radius: 0.75 },

  // Камни.
  { type: "circle", x: 10, z: -4.5, radius: 0.55 },
  { type: "circle", x: 14, z: -4.8, radius: 0.45 },
  { type: "circle", x: 10, z: 4.5, radius: 0.5 },
  { type: "circle", x: 15, z: 4.7, radius: 0.65 },

  // Фонари.
  { type: "circle", x: 4.7, z: -2.6, radius: 0.3 },
  { type: "circle", x: 4.7, z: 2.6, radius: 0.3 },

  // Центральная платформа.
  { type: "circle", x: 12, z: 0, radius: 2.35 },

  // =====================================
  // ОСТАЛЬНАЯ ТЕРРИТОРИЯ ЗООПАРКА
  // =====================================

  // Стволы деревьев.
  ...trees.map((tree) => ({
    type: "circle" as const,
    x: tree.x,
    z: tree.z,
    radius: 0.75 * tree.scale,
  })),

  // Кусты.
  ...bushes.map((bush) => ({
    type: "circle" as const,
    x: bush.x,
    z: bush.z,
    radius: 0.85 * bush.scale,
  })),

  // Камни.
  ...rocks.map((rock) => ({
    type: "circle" as const,
    x: rock.x,
    z: rock.z,
    radius: 0.55 * rock.scale,
  })),
    // =====================================
  // DESERT ZONE
  // =====================================

  // Ограждения.
  { type: "box", x: -18, z: 0, halfWidth: 0.35, halfDepth: 6.4 },
  { type: "box", x: -12, z: -6, halfWidth: 6.4, halfDepth: 0.35 },
  { type: "box", x: -12, z: 6, halfWidth: 6.4, halfDepth: 0.35 },

  // Правая стена с открытым проходом.
  { type: "box", x: -6, z: -4.5, halfWidth: 0.35, halfDepth: 1.9 },
  { type: "box", x: -6, z: 4.5, halfWidth: 0.35, halfDepth: 1.9 },

  // Столбы.
  ...[
    [-18, -6], [-18, -3], [-18, 0], [-18, 3], [-18, 6],
    [-15, -6], [-12, -6], [-9, -6],
    [-15, 6], [-12, 6], [-9, 6],
    [-6, -6], [-6, -3], [-6, 3], [-6, 6],
  ].map(([x, z]) => ({
    type: "circle" as const,
    x,
    z,
    radius: 0.32,
  })),

  // Опоры входа.
  { type: "circle", x: -5.7, z: -2.45, radius: 0.42 },
  { type: "circle", x: -5.7, z: 2.45, radius: 0.42 },

  // Кактусы.
  { type: "circle", x: -16.2, z: -3.8, radius: 0.4 },
  { type: "circle", x: -8.2, z: -4.1, radius: 0.35 },
  { type: "circle", x: -16.3, z: 3.9, radius: 0.45 },

  // Камни.
  { type: "circle", x: -10, z: -4.5, radius: 0.65 },
  { type: "circle", x: -15, z: 1.7, radius: 0.5 },
  { type: "circle", x: -9, z: 4.5, radius: 0.5 },

  // Сухие кусты.
  { type: "circle", x: -13.8, z: -4.8, radius: 0.65 },
  { type: "circle", x: -8.5, z: 1.8, radius: 0.8 },
  { type: "circle", x: -13.5, z: 4.7, radius: 0.6 },
];
