
import styles from "./MiniMap.module.css";

interface MiniMapProps {
  playerPosition: {
    x: number;
    z: number;
  };
}

export default function MiniMap({ playerPosition }: MiniMapProps) {
  // Преобразуем координаты игрового мира в координаты карты.
  const mapX = (x: number) => 120 + x * 3;
  const mapY = (z: number) => 120 + z * 3;

  const playerX = mapX(playerPosition.x);
  const playerY = mapY(playerPosition.z);

  return (
    <div className={styles.minimap}>
      <div className={styles.minimapHeader}>
        <div className={styles.title}>
          <span className={styles.mapIcon}>⌖</span>
          <span>WORLD MAP</span>
        </div>

        <span className={styles.minimapLive}>
          <i />
          LIVE
        </span>
      </div>

      <div className={styles.mapContainer}>
        <svg
          className={styles.minimapMap}
          viewBox="0 0 240 240"
          role="img"
          aria-label="Brainrot Zoo minimap"
        >
          <defs>
            <pattern
              id="grassPattern"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="3"
                cy="4"
                r="0.8"
                fill="#a0b47a"
                opacity="0.3"
              />
              <circle
                cx="9"
                cy="10"
                r="0.7"
                fill="#263e2c"
                opacity="0.2"
              />
            </pattern>

            <clipPath id="mapClip">
              <rect width="240" height="240" rx="8" />
            </clipPath>
          </defs>

          <g clipPath="url(#mapClip)">
            {/* Территория зоопарка */}
            <rect
              width="240"
              height="240"
              fill="#657d50"
            />

            <rect
              width="240"
              height="240"
              fill="url(#grassPattern)"
            />

            {/* Дорожки */}
            <g>
              <rect
                x="112.5"
                y="0"
                width="15"
                height="240"
                fill="#b9a98b"
              />

              <rect
                x="0"
                y="67.5"
                width="240"
                height="15"
                fill="#b9a98b"
              />

              <rect
                x="0"
                y="157.5"
                width="240"
                height="15"
                fill="#b9a98b"
              />

              <path
                d="
                  M112.5 0 V240
                  M127.5 0 V240
                  M0 67.5 H240
                  M0 82.5 H240
                  M0 157.5 H240
                  M0 172.5 H240
                "
                stroke="#e2d1ae"
                strokeWidth="0.8"
                opacity="0.6"
                fill="none"
              />
            </g>

            {/* DESERT ZONE */}
            <g>
              <rect
                x="66"
                y="102"
                width="36"
                height="36"
                rx="2"
                fill="#c4a16b"
                stroke="#61452b"
                strokeWidth="2"
              />

              <rect
                x="68"
                y="104"
                width="32"
                height="32"
                rx="1"
                fill="none"
                stroke="#ead0a0"
                strokeWidth="1"
                strokeDasharray="2 2"
              />

              {/* Вход */}
              <path
                d="M102 117 V123"
                stroke="#f6dba7"
                strokeWidth="3"
              />

              {/* Кактусы */}
              <g fill="#477344">
                <circle cx="72" cy="108" r="1.8" />
                <circle cx="96" cy="108" r="1.8" />
                <circle cx="72" cy="132" r="1.8" />
              </g>

              <text
                x="84"
                y="117"
                textAnchor="middle"
                fontSize="5.5"
                fontWeight="bold"
                fill="#49301d"
              >
                DESERT
              </text>

              <text
                x="84"
                y="124"
                textAnchor="middle"
                fontSize="4"
                fill="#49301d"
              >
                ZONE
              </text>
            </g>

            {/* TRALALERO ZONE */}
            <g>
              <rect
                x="138"
                y="102"
                width="36"
                height="36"
                rx="2"
                fill="#8da56a"
                stroke="#344e32"
                strokeWidth="2"
              />

              <rect
                x="140"
                y="104"
                width="32"
                height="32"
                rx="1"
                fill="none"
                stroke="#c3d59a"
                strokeWidth="1"
                strokeDasharray="2 2"
              />

              {/* Вход */}
              <path
                d="M138 117 V123"
                stroke="#d6e7ae"
                strokeWidth="3"
              />

              {/* Деревья */}
              <g fill="#385d36">
                <circle cx="144" cy="108" r="2" />
                <circle cx="168" cy="108" r="2" />
                <circle cx="144" cy="132" r="2" />
                <circle cx="168" cy="132" r="2" />
              </g>

              <text
                x="156"
                y="117"
                textAnchor="middle"
                fontSize="5.2"
                fontWeight="bold"
                fill="#243b25"
              >
                TRALALERO
              </text>

              <text
                x="156"
                y="124"
                textAnchor="middle"
                fontSize="4"
                fill="#243b25"
              >
                ZONE
              </text>
            </g>

            {/* Подписи дорог */}
            <g
              fill="#fff2d5"
              fontSize="5"
              textAnchor="middle"
              opacity="0.9"
            >
              <text x="120" y="62">
                NORTH PATH
              </text>

              <text x="120" y="181">
                SOUTH PATH
              </text>
            </g>

            {/* Игрок */}
            <g>
              <circle
                cx={playerX}
                cy={playerY}
                r="7"
                fill="#38aaff"
                opacity="0.2"
              />

              <circle
                cx={playerX}
                cy={playerY}
                r="4"
                fill="#38aaff"
                stroke="#ffffff"
                strokeWidth="1.5"
              />

              <circle
                cx={playerX}
                cy={playerY}
                r="1.3"
                fill="#ffffff"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Нижняя панель */}
      <div className={styles.minimapFooter}>
        <div className={styles.playerLabel}>
          <i className={styles.mapPlayerDot} />
          <span>YOU</span>
        </div>

        <div className={styles.coordinates}>
          X: {playerPosition.x.toFixed(0)}
          {" "}
          Z: {playerPosition.z.toFixed(0)}
        </div>
      </div>
    </div>
  );
}
