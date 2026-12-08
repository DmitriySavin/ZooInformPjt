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
  [0, -35],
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
  [0, 45],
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

// Безопасные подходы от главной дорожки к боковым входам северных вольеров.
createLine([
  [0, -30],
  [-3, -30],
  [-5, -30],
]);
createLine([
  [0, -30],
  [3, -30],
  [5, -30],
]);

// Подходы к южным входам крайних вольеров северного ряда.
for (const x of [-30, 30]) {
  createLine([
    [x, -15],
    [x, -18],
    [x, -21],
    [x, -23],
  ]);
}

// Расширяем SOUTH PATH до прямых подходов к новым вольерам.
createLine([
  [-30, 15],
  [-25, 15],
]);
createLine([
  [25, 15],
  [30, 15],
]);

// Подход к Tralalero Zone.
createLine([
  [0, 0],
  [3, 0],
  [5, 0],
  [7.5, 0],
  [9.5, 0],
]);

// Подход к Brr Brr Patapim.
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
]);

// Подход к вольеру Бомбардиро.
createLine([
  [0, 30],
  [3, 30],
  [5, 30],
  [7.5, 30],
  [9.5, 30],
]);

// Отдельные дорожки от SOUTH PATH к новым крайним вольерам.
createLine([
  [-30, 15],
  [-30, 20],
  [-30, 24],
  [-30, 28],
]);

createLine([
  [30, 15],
  [30, 20],
  [30, 24],
  [30, 28],
]);
createLine([[-30, 10], [-30, 15]]);
createLine([[30, 10], [30, 15]]);

// Прямые подходы к новым вольерам с поперечной дорожки.
createLine([[-30, -15], [-30, -12], [-30, -9], [-30, -6]]);
createLine([[30, -15], [30, -12], [30, -9], [30, -6]]);
createLine([[-25, -15], [-30, -15]]);
createLine([[25, -15], [30, -15]]);

export const navigationNodes = Array.from(nodes.values());

export const navigationNodeMap = Object.fromEntries(
  navigationNodes.map((node) => [node.id, node])
) as Record<string, NavigationNode>;

export const START_NODE_ID = getId(0, 45);

export interface TravelRequest {
  nodeId: string;
  yaw: number;
  pitch?: number;
}

export const QUICK_TRAVEL_DESTINATIONS = [
  {
    id: "tralelero",
    label: "Tralelero",
    nodeId: getId(0, 0),
    yaw: -Math.PI / 2,
  },
  {
    id: "patapim",
    label: "Brr Brr Patapim",
    nodeId: getId(0, 0),
    yaw: Math.PI / 2,
  },
  {
    id: "sahur",
    label: "Sahur",
    nodeId: getId(0, 30),
    yaw: Math.PI / 2,
  },
  {
    id: "trippi-troppi",
    label: "Trippi Troppi",
    nodeId: getId(-30, 15),
    yaw: Math.PI,
  },
  {
    id: "lirili-larila",
    label: "Lirili Larila",
    nodeId: getId(30, 20),
    yaw: Math.PI,
  },
  {
    id: "chimpanzini",
    label: "Chimpanzini",
    nodeId: getId(-5, -30),
    yaw: Math.PI / 2,
  },
  {
    id: "balerino",
    label: "Balerino",
    nodeId: getId(5, -30),
    yaw: -Math.PI / 2,
  },
  {
    id: "boneca-ambalabu",
    label: "Boneca Ambalabu",
    nodeId: getId(-30, -23),
    yaw: -0.3,
    pitch: -0.2,
  },
  {
    id: "frigo-camelo",
    label: "Frigo Camelo",
    nodeId: getId(30, -23),
    yaw: -0.3,
    pitch: -0.2,
  },
  {
    id: "cappuchino-assasino",
    label: "Cappuchino Assasino",
    nodeId: getId(-30, -15),
    yaw: Math.PI,
  },
  {
    id: "glorbo-fruttodrillo",
    label: "Glorbo Fruttodrillo",
    nodeId: getId(30, -9),
    yaw: Math.PI,
    pitch: -0.2,
  },
  {
    id: "bombardino",
    label: "Bombardiro",
    nodeId: getId(0, 30),
    yaw: -Math.PI / 2,
  },
];
