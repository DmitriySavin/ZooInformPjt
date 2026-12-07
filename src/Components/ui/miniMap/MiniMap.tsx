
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

            <g transform="translate(24 24) scale(0.8)">
            {/* Дорожки */}
            <g>
              <rect
                x="112.5"
                y="15"
                width="15"
                height="255"
                fill="#b9a98b"
              />

              <rect x="0" y="67.5" width="240" height="15" fill="#b9a98b" />
              <rect x="22.5" y="48" width="15" height="45" fill="#b9a98b" />
              <rect x="202.5" y="48" width="15" height="45" fill="#b9a98b" />

              <rect
                x="0"
                y="157.5"
                width="240"
                height="15"
                fill="#b9a98b"
              />

              <rect x="22.5" y="172.5" width="15" height="31.5" fill="#b9a98b" />
              <rect x="202.5" y="172.5" width="15" height="31.5" fill="#b9a98b" />

              <rect
                x="102"
                y="202.5"
                width="36"
                height="15"
                fill="#b9a98b"
              />

              <rect x="102" y="22.5" width="10.5" height="15" fill="#b9a98b" />
              <rect x="127.5" y="22.5" width="10.5" height="15" fill="#b9a98b" />

              <path
                d="
                  M112.5 15 V270
                  M127.5 15 V270
                  M30 48 V93
                  M210 48 V93
                  M102 22.5 H112.5
                  M127.5 22.5 H138
                  M0 67.5 H240
                  M0 82.5 H240
                  M0 157.5 H240
                  M0 172.5 H240
                  M30 172.5 V204
                  M210 172.5 V204
                  M102 210 H138
                "
                stroke="#e2d1ae"
                strokeWidth="0.8"
                opacity="0.6"
                fill="none"
              />
            </g>

            {/* BONECA AMBALABU ZONE */}
            <g>
              <rect x="12" y="12" width="36" height="36" rx="2" fill="#80945a" stroke="#493d25" strokeWidth="2" />
              <text x="30" y="27" textAnchor="middle" fontSize="3.3" fontWeight="bold" fill="#f4e8c9">BONECA</text>
              <text x="30" y="34" textAnchor="middle" fontSize="3" fontWeight="bold" fill="#f4e8c9">AMBALABU</text>
            </g>

            {/* FRIGO CAMELO ZONE */}
            <g>
              <rect x="192" y="12" width="36" height="36" rx="2" fill="#b58c54" stroke="#493d25" strokeWidth="2" />
              <text x="210" y="27" textAnchor="middle" fontSize="3.7" fontWeight="bold" fill="#f4e8c9">FRIGO</text>
              <text x="210" y="34" textAnchor="middle" fontSize="3.7" fontWeight="bold" fill="#f4e8c9">CAMELO</text>
            </g>

            <path
              d="M21 48 H39 M201 48 H219"
              stroke="#b9a98b"
              strokeWidth="4"
            />

            {/* WEST CAPPUCHINO ASSASINO EXHIBIT */}
            <g>
              <rect x="12" y="102" width="36" height="36" rx="2" fill="#8a6c58" stroke="#49301d" strokeWidth="2" />
              <rect x="14" y="104" width="32" height="32" rx="1" fill="none" stroke="#d7b58a" strokeWidth="1" strokeDasharray="2 2" />
              <path d="M21 102 H39" stroke="#b9a98b" strokeWidth="3" />
              <text x="30" y="117" textAnchor="middle" fontSize="3.6" fontWeight="bold" fill="#f4e8c9">CAPPUCHINO</text>
              <text x="30" y="124" textAnchor="middle" fontSize="4" fontWeight="bold" fill="#f4e8c9">ASSASINO</text>
            </g>

            {/* GLORBO FRUTTODRILLO ZONE */}
            <g>
              <rect x="192" y="102" width="36" height="36" rx="2" fill="#537b81" stroke="#344e32" strokeWidth="2" />
              <rect x="194" y="104" width="32" height="32" rx="1" fill="none" stroke="#9bc7ca" strokeWidth="1" strokeDasharray="2 2" />
              <path d="M201 102 H219" stroke="#b9a98b" strokeWidth="3" />
              <text x="210" y="117" textAnchor="middle" fontSize="3.2" fontWeight="bold" fill="#f4e8c9">GLORBO</text>
              <text x="210" y="124" textAnchor="middle" fontSize="2.8" fontWeight="bold" fill="#f4e8c9">FRUTTODRILLO</text>
            </g>

            {/* CHIMPANZINI BANANINI ZONE */}
            <g>
              <rect
                x="66"
                y="12"
                width="36"
                height="36"
                rx="2"
                fill="#a5a05c"
                stroke="#493d25"
                strokeWidth="2"
              />

              <text
                x="84"
                y="30"
                textAnchor="middle"
                fontSize="4.1"
                fontWeight="bold"
                fill="#f4e8c9"
              >
                CHIMPANZINI
              </text>
            </g>

            {/* BALERINO CAPPUCINO ZONE */}
            <g>
              <rect
                x="138"
                y="12"
                width="36"
                height="36"
                rx="2"
                fill="#8a6c58"
                stroke="#49301d"
                strokeWidth="2"
              />

              <text
                x="156"
                y="30"
                textAnchor="middle"
                fontSize="4.3"
                fontWeight="bold"
                fill="#f4e8c9"
              >
                BALERINO
              </text>
            </g>

            {/* BRR BRR PATAPIM ZONE */}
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
                fontSize="4.3"
                fontWeight="bold"
                fill="#49301d"
              >
                BRR BRR
              </text>

              <text
                x="84"
                y="124"
                textAnchor="middle"
                fontSize="4"
                fill="#49301d"
              >
                PATAPIM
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

            {/* SAHUR ZONE */}
            <g>
              <rect
                x="66"
                y="192"
                width="36"
                height="36"
                rx="2"
                fill="#657b49"
                stroke="#344e32"
                strokeWidth="2"
              />

              <text
                x="84"
                y="212"
                textAnchor="middle"
                fontSize="5.2"
                fontWeight="bold"
                fill="#f2e5c7"
              >
                SAHUR
              </text>
            </g>

            {/* TRIPPI TROPPI ZONE */}
            <g>
              <rect
                x="12"
                y="192"
                width="36"
                height="36"
                rx="2"
                fill="#8a6c58"
                stroke="#49301d"
                strokeWidth="2"
              />

              <text
                x="30"
                y="208"
                textAnchor="middle"
                fontSize="3.8"
                fontWeight="bold"
                fill="#f4e8c9"
              >
                TRIPPI
              </text>

              <text
                x="30"
                y="215"
                textAnchor="middle"
                fontSize="3.8"
                fontWeight="bold"
                fill="#f4e8c9"
              >
                TROPPI
              </text>
            </g>

            {/* BOMBARDIRO ZONE */}
            <g>
              <rect
                x="138"
                y="192"
                width="36"
                height="36"
                rx="2"
                fill="#7a8053"
                stroke="#49301d"
                strokeWidth="2"
              />

              <text
                x="156"
                y="212"
                textAnchor="middle"
                fontSize="4.3"
                fontWeight="bold"
                fill="#f4e8c9"
              >
                BOMBARDIRO
              </text>
            </g>

            {/* LIRILI LARILA ZONE */}
            <g>
              <rect
                x="192"
                y="192"
                width="36"
                height="36"
                rx="2"
                fill="#657b49"
                stroke="#344e32"
                strokeWidth="2"
              />

              <text
                x="210"
                y="212"
                textAnchor="middle"
                fontSize="3.2"
                fontWeight="bold"
                fill="#f2e5c7"
              >
                LIRILI LARILA
              </text>
            </g>

            {/* Подписи дорог */}
            <g
              fill="#fff2d5"
              fontSize="5"
              textAnchor="middle"
              opacity="0.9"
            >
              <text x="120" y="88">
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
