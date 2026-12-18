export function FloatingObjects() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. 3D Ceramic Terracotta Vase (Top Start / Right in RTL) */}
      <div className="animate-float-a absolute top-[15%] right-[5%] hidden sm:block md:right-[8%]">
        <div className="relative drop-shadow-[0_24px_26px_rgba(45,32,22,0.38)]">
          <svg width="96" height="128" viewBox="0 0 96 128" fill="none">
            <defs>
              <radialGradient id="vaseBody" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#E69A78" />
                <stop offset="48%" stopColor="#C96F4A" />
                <stop offset="100%" stopColor="#8B4326" />
              </radialGradient>
              <linearGradient id="vaseNeck" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#DF8C69" />
                <stop offset="50%" stopColor="#C96F4A" />
                <stop offset="100%" stopColor="#884023" />
              </linearGradient>
              <linearGradient id="leafGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9DB08B" />
                <stop offset="100%" stopColor="#5F6D53" />
              </linearGradient>
            </defs>
            {/* Dried Olive/Palm Sprig */}
            <path
              d="M48 44C46 28 52 14 62 6"
              stroke="#C8A055"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <ellipse
              cx="57"
              cy="17"
              rx="6"
              ry="11"
              transform="rotate(28 57 17)"
              fill="url(#leafGrad)"
            />
            <ellipse
              cx="45"
              cy="24"
              rx="5.5"
              ry="10"
              transform="rotate(-24 45 24)"
              fill="url(#leafGrad)"
            />
            {/* Vase Neck */}
            <path
              d="M36 40H60L56 56H40L36 40Z"
              fill="url(#vaseNeck)"
            />
            <ellipse cx="48" cy="40" rx="12" ry="3.5" fill="#7D3B20" />
            {/* Vase Sculptural Body */}
            <path
              d="M40 55C23 64 17 86 24 106C28 117 37 121 48 121C59 121 68 117 72 106C79 86 73 64 56 55H40Z"
              fill="url(#vaseBody)"
            />
            {/* Soft Rim Highlight */}
            <path
              d="M31 73C27 83 27 95 31 104"
              stroke="rgba(255,248,240,0.38)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 2. 3D Glazed Stoneware Tea Mug (Bottom Start / Right in RTL) */}
      <div className="animate-float-b absolute bottom-[16%] right-[4%] md:right-[11%]">
        <div className="relative drop-shadow-[0_22px_22px_rgba(45,32,22,0.4)]">
          <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
            <defs>
              <radialGradient id="mugGrad" cx="32%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#FAF3EA" />
                <stop offset="60%" stopColor="#E6D5C0" />
                <stop offset="100%" stopColor="#B89E82" />
              </radialGradient>
            </defs>
            {/* Rising Steam */}
            <path
              d="M36 22C34 15 41 12 39 5"
              stroke="rgba(255,253,249,0.55)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M49 20C47 13 54 10 52 3"
              stroke="rgba(255,253,249,0.42)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Handle */}
            <path
              d="M61 38C72 38 76 45 76 52C76 60 70 65 60 65"
              stroke="#D8C2A9"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            {/* Mug Body */}
            <path
              d="M22 31H62L59 69C58.5 74 53 78 42 78C31 78 25.5 74 25 69L22 31Z"
              fill="url(#mugGrad)"
            />
            <ellipse cx="42" cy="31" rx="20" ry="5" fill="#6B4F3A" />
            <ellipse cx="42" cy="32" rx="16" ry="3.2" fill="#9E6240" />
          </svg>
        </div>
      </div>

      {/* 3. 3D Ribbed Pillar Candle with Warm Glow (Top End / Left in RTL) */}
      <div className="animate-float-c absolute top-[19%] left-[5%] md:left-[9%]">
        <div className="relative drop-shadow-[0_22px_24px_rgba(45,32,22,0.4)]">
          <svg width="82" height="114" viewBox="0 0 82 114" fill="none">
            <defs>
              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(246, 198, 102, 0.72)" />
                <stop offset="100%" stopColor="rgba(246, 198, 102, 0)" />
              </radialGradient>
              <linearGradient id="waxBody" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFF8EE" />
                <stop offset="55%" stopColor="#EADBC6" />
                <stop offset="100%" stopColor="#C4AD90" />
              </linearGradient>
            </defs>
            <circle cx="41" cy="24" r="22" fill="url(#flameGlow)" />
            {/* Flame */}
            <path
              d="M41 11C41 11 48 21 48 26C48 30 45 33 41 33C37 33 34 30 34 26C34 21 41 11 41 11Z"
              fill="#F5B841"
            />
            <path
              d="M41 18C41 18 44 23 44 26C44 28 42.7 30 41 30C39.3 30 38 28 38 26C38 23 41 18 41 18Z"
              fill="#FFF5CC"
            />
            <rect x="40" y="33" width="2" height="7" rx="1" fill="#483324" />
            {/* Candle Body */}
            <rect
              x="21"
              y="39"
              width="40"
              height="64"
              rx="10"
              fill="url(#waxBody)"
            />
            <ellipse cx="41" cy="40" rx="20" ry="5" fill="#FFFDF9" />
            {/* Ribbed Lines */}
            <path
              d="M29 48V96M37 49V97M45 49V97M53 48V96"
              stroke="rgba(107, 79, 58, 0.14)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 4. 3D Handmade Ceramic Plate (Bottom End / Left in RTL) */}
      <div className="animate-float-a absolute bottom-[14%] left-[5%] hidden sm:block md:left-[12%]">
        <div className="relative drop-shadow-[0_22px_22px_rgba(45,32,22,0.38)]">
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
            <defs>
              <radialGradient id="plateOuter" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#9DB08B" />
                <stop offset="65%" stopColor="#7D8C6F" />
                <stop offset="100%" stopColor="#526046" />
              </radialGradient>
              <radialGradient id="plateInner" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FAF3EA" />
                <stop offset="100%" stopColor="#E1D2BD" />
              </radialGradient>
            </defs>
            <ellipse
              cx="48"
              cy="48"
              rx="40"
              ry="34"
              transform="rotate(-14 48 48)"
              fill="url(#plateOuter)"
            />
            <ellipse
              cx="48"
              cy="48"
              rx="29"
              ry="24"
              transform="rotate(-14 48 48)"
              fill="url(#plateInner)"
            />
            <ellipse
              cx="48"
              cy="48"
              rx="24"
              ry="19.5"
              transform="rotate(-14 48 48)"
              stroke="#C8A055"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
