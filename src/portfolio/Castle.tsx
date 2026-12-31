// Nürnberg's Kaiserburg, used in the journey and in the window behind the desk.
// The bottom left corner is at 0,0 and it is about 150 wide and 146 high.
function Castle() {
  return (
    <g>
      {/* Square tower (Heidenturm), behind the palace */}
      <path className="castle-stone" d="M112 -94h20v70h-20z" />
      <path className="castle-shade" d="M125 -94h7v70h-7z" />
      <path className="castle-roof" d="M109.5 -93l12.5-25 12.5 25z" />
      <path className="castle-roof-dark" d="M122 -118l12.5 25H125z" />
      <path className="castle-window" d="M116 -86h3.5v7H116zM121 -86h3.5v7H121zM118 -68h3.5v6H118z" />

      {/* The long palace (Palas) */}
      <path className="castle-plaster" d="M52 -60h64v38H52z" />
      <path className="castle-shade" d="M52 -60h64v3H52z" />
      <path className="castle-roof" d="M48 -59l9-26h50l9 26z" />
      <path className="castle-tiles" d="M55 -78.5h55M53 -72h59M51 -65.5h63" />
      {[64, 82, 100].map((x) => (
        <g key={x}>
          <path className="castle-roof-dark" d={`M${x - 4.5} -69l4.5-6 4.5 6z`} />
          <path className="castle-window" d={`M${x - 2} -69h4v4h-4z`} />
        </g>
      ))}
      <path className="castle-window" d="M57 -51h4v8h-4zM66 -51h4v8h-4zM75 -51h4v8h-4zM84 -51h4v8h-4zM93 -51h4v8h-4zM102 -51h4v8h-4z" />
      <path className="castle-window" d="M61 -37h3.5v6H61zM74 -37h3.5v6H74zM87 -37h3.5v6H87zM100 -37h3.5v6H100z" />

      {/* Small house on the right */}
      <path className="castle-plaster" d="M129 -46h19v24h-19z" />
      <path className="castle-roof" d="M126 -45l12.5-17 12.5 17z" />
      <path className="castle-window" d="M133 -39h3.5v6H133zM141 -39h3.5v6H141z" />

      {/* Round tower (Sinwellturm) with its viewing platform and two-step roof */}
      <path className="castle-stone" d="M14 -104h24l1.5 82h-27z" />
      <path className="castle-shade" d="M30 -104h8l1.5 82H31.5z" />
      <path className="castle-light" d="M16.5 -103h4l-.6 80h-5z" />
      <path className="castle-ledge" d="M11 -110h30v5l-3 3H14l-3-3z" />
      <path className="castle-window" d="M14 -108.5h3.5v3H14zM20 -108.5h3.5v3H20zM26 -108.5h3.5v3H26zM32 -108.5h3.5v3H32z" />
      <path className="castle-roof" d="M9 -109.5l9-12h16l9 12z" />
      <path className="castle-roof-dark" d="M34 -121.5l9 12H33z" />
      <path className="castle-ledge" d="M19 -128h14v7H19z" />
      <path className="castle-window" d="M21 -126.5h2.5v4H21zM24.8 -126.5h2.5v4h-2.5zM28.6 -126.5h2.5v4h-2.5z" />
      <path className="castle-roof" d="M16.5 -127.5L26 -144l9.5 16.5z" />
      <path className="castle-roof-dark" d="M26 -144l9.5 16.5H29z" />
      <path className="castle-pole" d="M26 -144v-6" />
      <path className="castle-window" d="M24 -92h3.5v7H24zM24 -72h3.5v7H24zM24 -52h3.5v7H24z" />

      {/* Outer wall with supports, on the sandstone rock */}
      <path className="castle-wall" d="M-2 -28h154v28H-2z" />
      <path className="castle-roof" d="M-4 -27l3-6h152l3 6z" />
      <path className="castle-slits" d="M8 -20v5M22 -20v5M62 -20v5M76 -20v5M104 -20v5M118 -20v5M132 -20v5" />
      <path className="castle-support" d="M32 -26h6l3 26H29zM92 -26h6l3 26H89zM142 -26h6l3 26h-12z" />
      <path className="castle-gate" d="M48 0v-12q5-7 10 0v12z" />
      <path className="castle-rock" d="M-14 6L-6 -7 6 -4 18 -9 30 -5 44 -8 48 0h12l6-7 14 3 16-5 14 4 16-4 14 3 10-3 12 14z" />
    </g>
  );
}

// The outline of the castle laid down on the hill in front of it, as the sun is behind it
export function CastleShadow() {
  return (
    <path
      className="hill-shadow"
      transform="scale(1 -0.17)"
      d="M-6 0V-30L12 -40V-108L26 -146 40 -108V-66L57 -86H108L122 -118 136 -84 150 -46 156 -28V0z"
    />
  );
}

export default Castle;
