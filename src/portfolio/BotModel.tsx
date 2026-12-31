// Bolt, the guide robot: a white cube head with an antenna, and a small body with a lightning
// bolt. It is drawn on a 100 by 110 area and stands on y = 101.
export default function BotModel() {
  return (
    <g className="bot-model">
      <path className="bot-line" stroke="#8ea2f0" d="M50 16V13" />
      <circle className="bot-lamp" fill="#ffbe2e" cx="50" cy="6" r="4.5" />
      <rect fill="#2f55e6" x="9" y="30" width="82" height="19" rx="6" />
      <ellipse fill="#1e389f" cx="40" cy="98" rx="9" ry="4.5" />
      <ellipse fill="#1e389f" cx="60" cy="98" rx="9" ry="4.5" />
      <rect fill="#dfe6fb" x="31" y="62" width="38" height="34" rx="13" />
      <path fill="#b9c5e8" d="M56 62h0q13 0 13 13v8q0 13-13 13 6-17 0-34z" />
      <path fill="#ffbe2e" d="M52 70l-9 11h6l-2 9 10-12h-6l3-8z" />
      <rect fill="#ffffff" x="15" y="14" width="70" height="52" rx="19" />
      <path fill="#d3dcf6" d="M66 14q19 0 19 19v14q0 19-19 19 10-26 0-52z" />
      <rect fill="#131b3a" x="23" y="22" width="54" height="36" rx="13" />
      {/* The face looks towards the mouse and blinks (see bot.css and Bot.tsx) */}
      <g transform="translate(50 40)">
        <g className="bot-look">
          <g className="bot-eyes">
            <rect x="-15.5" y="-8" width="9" height="13" rx="4.5" />
            <rect x="6.5" y="-8" width="9" height="13" rx="4.5" />
          </g>
          <path className="bot-mouth" d="M-5 8.5Q0 12.5 5 8.5" />
        </g>
      </g>
      <circle fill="#2f55e6" cx="23" cy="80" r="6.5" />
      <g className="bot-hand"><circle fill="#2f55e6" cx="77" cy="80" r="6.5" /></g>
    </g>
  );
}
