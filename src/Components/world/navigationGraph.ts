export interface NavigationNode {
  id: string;
  x: number;
  z: number;
  neighbors: string[];
}

const nodes = new Map<string, NavigationNode>();

function getId(x: number, z: number) {
  return `node_${x}_${z}`;
}

function getNode(x: number, z: number) {
  const id = getId(x, z);

  if (!nodes.has(id)) {
    nodes.set(id, {
      id,
      x,
      z,
      neighbors: [],
    });
  }

  return nodes.get(id)!;
}

function connect(a: NavigationNode, b: NavigationNode) {
  if (!a.neighbors.includes(b.id)) {
    a.neighbors.push(b.id);
  }

  if (!b.neighbors.includes(a.id)) {
    b.neighbors.push(a.id);
  }
}

function createLine(points: [number, number][]) {
  for (let i = 0; i < points.length; i++) {
    const [x, z] = points[i];
    const current = getNode(x, z);

    if (i === 0) continue;

    const [previousX, previousZ] = points[i - 1];
    const previous = getNode(previousX, previousZ);

    connect(previous, current);
  }
}

// Главная дорожка.
// Большой шаг — 10 единиц, дополнительные точки — на пересечениях.
const mainPath: [number, number][] = [
  [0, -50],
  [0, -40],
  [0, -30],
  [0, -20],
  [0, -15],
  [0, -10],
  [0, 0],
  [0, 10],
  [0, 15],
  [0, 20],
  [0, 30],
  [0, 40],
  [0, 50],
];

createLine(mainPath);

// Поперечные дорожки.
// Точки x=0 соединяют их с главной дорожкой.
for (const z of [-15, 15]) {
  createLine([
    [-25, z],
    [-15, z],
    [-5, z],
    [0, z],
    [5, z],
    [15, z],
    [25, z],
  ]);
}

// Подход к Tralalero Zone.
createLine([
  [0, 0],
  [3, 0],
  [5, 0],
  [7.5, 0],
  [9.5, 0],
]);

// Подход к Desert Zone.
createLine([
  [0, 0],
  [-3, 0],
  [-5, 0],
  [-7.5, 0],
  [-9.5, 0],
]);

// Вход в вольер и подход к постаменту
createLine([
  [0, 30],
  [-3, 30],
  [-5, 30],
  [-7.5, 30],
  [-9.5, 30],
  [-12, 27],
]);

export const navigationNodes = Array.from(nodes.values());

export const navigationNodeMap = Object.fromEntries(
  navigationNodes.map((node) => [node.id, node])
) as Record<string, NavigationNode>;

export const START_NODE_ID = getId(0, 10);