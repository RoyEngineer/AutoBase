import type { VisualPresetKey } from '../../types/gallery';

interface Props {
  preset: VisualPresetKey;
  className?: string;
}

export function DeviceIllustration({ preset, className = 'w-full h-full' }: Props) {
  return (
    <svg
      viewBox="0 0 220 150"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Minh họa thiết bị ${preset}`}
    >
      {preset === 'mcb' && (
        <g>
          <rect x="64" y="18" width="92" height="114" rx="5" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <line x1="95" y1="18" x2="95" y2="132" stroke="var(--svg-stroke-muted)" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="125" y1="18" x2="125" y2="132" stroke="var(--svg-stroke-muted)" strokeWidth="1" strokeDasharray="3 2" />
          {[79, 110, 141].map((cx) => (
            <g key={cx}>
              <rect x={cx - 8} y="22" width="16" height="14" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
              <circle cx={cx} cy="29" r="4" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
              <rect x={cx - 8} y="114" width="16" height="14" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
              <circle cx={cx} cy="121" r="4" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
            </g>
          ))}
          <rect x="70" y="44" width="80" height="18" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke-muted)" />
          <text x="110" y="56" textAnchor="middle" fill="var(--accent-amber)" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">C16 · 6kA</text>
          <rect x="74" y="84" width="72" height="12" rx="2" fill="#f59e0b" />
          <text x="110" y="109" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="7.5" fontFamily="JetBrains Mono">I-ON · 400V~</text>
        </g>
      )}

      {preset === 'mccb' && (
        <g>
          <rect x="46" y="12" width="128" height="126" rx="6" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="2" />
          {[74, 110, 146].map((cx) => (
            <g key={cx}>
              <rect x={cx - 12} y="16" width="24" height="16" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
              <circle cx={cx} cy="24" r="4.5" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
              <rect x={cx - 12} y="118" width="24" height="16" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
              <circle cx={cx} cy="126" r="4.5" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
            </g>
          ))}
          <rect x="64" y="42" width="92" height="66" rx="4" fill="var(--svg-body-light)" stroke="var(--svg-stroke-muted)" />
          <rect x="96" y="48" width="28" height="32" rx="3" fill="var(--svg-body-dark)" stroke="var(--accent-amber)" strokeWidth="1.6" />
          <rect x="100" y="54" width="20" height="12" rx="2" fill="#f59e0b" />
          <circle cx="80" cy="92" r="7" fill="var(--svg-body-dark)" stroke="var(--accent-primary)" />
          <circle cx="140" cy="92" r="7" fill="var(--svg-body-dark)" stroke="var(--accent-amber)" />
          <text x="110" y="96" textAnchor="middle" fill="var(--svg-label)" fontSize="7" fontFamily="JetBrains Mono" fontWeight="700">250A</text>
        </g>
      )}

      {preset === 'mpcb' && (
        <g>
          <rect x="58" y="14" width="104" height="122" rx="5" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          {[76, 110, 144].map((cx, i) => (
            <g key={cx}>
              <rect x={cx - 10} y="19" width="20" height="14" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
              <text x={cx} y="41" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="6.5" fontFamily="JetBrains Mono">L{i + 1}</text>
              <rect x={cx - 10} y="117" width="20" height="14" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
              <text x={cx} y="113" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="6.5" fontFamily="JetBrains Mono">T{i + 1}</text>
            </g>
          ))}
          <rect x="68" y="48" width="24" height="20" rx="3" fill="#10b981" />
          <rect x="98" y="48" width="24" height="20" rx="3" fill="#ef4444" />
          <rect x="128" y="48" width="24" height="20" rx="3" fill="var(--svg-body-dark)" stroke="var(--accent-amber)" />
          <text x="140" y="61" textAnchor="middle" fill="var(--accent-amber)" fontSize="6" fontFamily="JetBrains Mono" fontWeight="700">TEST</text>
          <circle cx="110" cy="88" r="16" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" strokeWidth="1.5" />
          <line x1="110" y1="88" x2="118" y2="81" stroke="var(--accent-amber)" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {preset === 'psu-24v' && (
        <g>
          <rect x="48" y="16" width="124" height="118" rx="4" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="58" y="20" width="104" height="16" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
          {[52, 62, 72, 82, 92].map((y) => (
            <rect key={y} x="58" y={y} width="58" height="4" rx="1" fill="var(--svg-body-dark)" />
          ))}
          <rect x="122" y="54" width="40" height="42" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke-muted)" />
          <circle cx="132" cy="64" r="3.5" fill="#10b981" />
          <text x="148" y="66.5" textAnchor="middle" fill="var(--svg-label)" fontSize="5.5" fontFamily="JetBrains Mono">OK</text>
          <text x="86" y="108" textAnchor="middle" fill="var(--accent-primary)" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">24VDC 10A</text>
          <rect x="58" y="114" width="104" height="16" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
          <text x="110" y="125" textAnchor="middle" fill="var(--svg-wire-n)" fontSize="7" fontFamily="JetBrains Mono">L  ·  N  ·  PE</text>
        </g>
      )}

      {preset === 'contactor' && (
        <g>
          <rect x="56" y="16" width="108" height="118" rx="5" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          {[74, 100, 126, 149].map((cx) => (
            <g key={cx}>
              <rect x={cx - 8} y="20" width="16" height="18" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
              <rect x={cx - 8} y="112" width="16" height="18" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
            </g>
          ))}
          <rect x="68" y="54" width="84" height="46" rx="3" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          <rect x="92" y="62" width="36" height="20" rx="2" fill="var(--svg-body-dark)" stroke="var(--accent-rose)" strokeWidth="1.4" />
          <text x="110" y="75" textAnchor="middle" fill="var(--accent-rose)" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">KM</text>
          <text x="110" y="94" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="6.5" fontFamily="JetBrains Mono">A1/A2 · 24VDC</text>
        </g>
      )}

      {preset === 'ssr' && (
        <g>
          {/* Aluminum heatsink fins */}
          {[56, 66, 76, 86, 96, 106, 116, 126, 136, 146, 156].map((x) => (
            <rect key={x} x={x} y="14" width="6" height="122" rx="1" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" strokeWidth="0.8" />
          ))}
          {/* White/slate SSR puck body */}
          <rect x="74" y="28" width="72" height="94" rx="4" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="84" y="34" width="52" height="14" rx="2" fill="var(--svg-body-dark)" />
          <circle cx="94" cy="41" r="3" fill="#ef4444" />
          <text x="114" y="43.5" textAnchor="middle" fill="var(--svg-label)" fontSize="6" fontFamily="JetBrains Mono">LOAD</text>
          <text x="110" y="74" textAnchor="middle" fill="var(--accent-amber)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">SSR-25DA</text>
          <text x="110" y="88" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="6.5" fontFamily="JetBrains Mono">3–32VDC → 240VAC</text>
          <rect x="84" y="102" width="52" height="14" rx="2" fill="var(--svg-body-dark)" />
          <text x="110" y="111.5" textAnchor="middle" fill="var(--accent-emerald)" fontSize="6" fontFamily="JetBrains Mono">INPUT + / −</text>
        </g>
      )}

      {preset === 'vfd' && (
        <g>
          <rect x="52" y="12" width="116" height="126" rx="6" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="66" y="34" width="88" height="32" rx="4" fill="#09131c" stroke="var(--accent-primary)" strokeWidth="1.4" />
          <text x="110" y="55" textAnchor="middle" fill="#22d3ee" fontSize="15" fontFamily="JetBrains Mono" fontWeight="700">50.0 Hz</text>
          <circle cx="80" cy="80" r="7" fill="#10b981" />
          <circle cx="110" cy="96" r="10" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" strokeWidth="1.3" />
          <circle cx="140" cy="80" r="7" fill="#ef4444" />
          <rect x="60" y="120" width="100" height="12" rx="2" fill="var(--svg-body-dark)" />
          <text x="110" y="128.5" textAnchor="middle" fill="var(--accent-primary)" fontSize="5.8" fontFamily="JetBrains Mono">R S T  ·  U V W</text>
        </g>
      )}

      {preset === 'soft-starter' && (
        <g>
          <rect x="54" y="14" width="112" height="122" rx="5" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="66" y="38" width="88" height="32" rx="3" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" />
          <polyline points="74,62 94,46 126,46 146,62" stroke="var(--accent-amber)" strokeWidth="2.2" fill="none" />
          <text x="110" y="65" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="5.5" fontFamily="JetBrains Mono">SOFT RAMP · SCR</text>
          {[80, 110, 140].map((cx) => (
            <circle key={cx} cx={cx} cy="96" r="10" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" strokeWidth="1.2" />
          ))}
        </g>
      )}

      {preset === 'servo' && (
        <g>
          {/* Servo Drive */}
          <rect x="30" y="18" width="66" height="114" rx="5" fill="var(--svg-body)" stroke="var(--accent-rose)" strokeWidth="1.8" />
          <rect x="38" y="28" width="50" height="20" rx="2" fill="#09131c" stroke="var(--accent-primary)" />
          <text x="63" y="41" textAnchor="middle" fill="#22d3ee" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">RUN</text>
          <text x="63" y="64" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="6" fontFamily="JetBrains Mono">EtherCAT</text>
          <rect x="44" y="72" width="38" height="22" rx="2" fill="var(--svg-body-dark)" stroke="var(--accent-primary)" />
          <rect x="44" y="102" width="38" height="18" rx="2" fill="var(--svg-body-dark)" stroke="var(--accent-rose)" />
          {/* Cable link */}
          <path d="M96 90 H116 V90" stroke="var(--accent-amber)" strokeWidth="2.5" strokeDasharray="4 2" />
          {/* Servo Motor */}
          <rect x="118" y="54" width="66" height="48" rx="4" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="112" y="48" width="8" height="60" rx="1.5" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          <rect x="184" y="66" width="18" height="24" rx="2" fill="var(--svg-body-dark)" stroke="var(--accent-primary)" />
          <rect x="96" y="73" width="16" height="10" rx="1" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          <text x="151" y="81" textAnchor="middle" fill="var(--svg-label)" fontSize="7.5" fontFamily="JetBrains Mono" fontWeight="700">SERVO</text>
          <text x="151" y="122" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="7" fontFamily="JetBrains Mono">24-bit Abs Enc.</text>
        </g>
      )}

      {preset === 'inductive-sensor' && (
        <g>
          <rect x="26" y="42" width="12" height="66" rx="2" fill="var(--svg-body-light)" stroke="var(--accent-primary)" strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M52 60 Q43 75 52 90" stroke="#22d3ee" strokeWidth="1.6" fill="none" />
          <rect x="56" y="61" width="14" height="28" rx="2" fill="#0284c7" stroke="var(--svg-stroke)" />
          <rect x="70" y="60" width="84" height="30" rx="2" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="92" y="51" width="10" height="48" rx="1.5" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          <rect x="122" y="51" width="10" height="48" rx="1.5" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          <circle cx="160" cy="75" r="4" fill="#f59e0b" />
          <text x="110" y="128" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="8" fontFamily="JetBrains Mono">M12 · PNP NO · IP67</text>
        </g>
      )}

      {preset === 'photo-sensor' && (
        <g>
          <rect x="44" y="34" width="60" height="84" rx="5" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <circle cx="104" cy="58" r="7" fill="#ef4444" stroke="var(--svg-stroke)" />
          <circle cx="104" cy="90" r="7" fill="#0f172a" stroke="var(--svg-stroke)" />
          <line x1="111" y1="58" x2="180" y2="66" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5 3" />
          <rect x="180" y="50" width="14" height="48" rx="2" fill="var(--svg-body-light)" stroke="var(--accent-amber)" strokeWidth="1.5" />
          <text x="145" y="128" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="7.5" fontFamily="JetBrains Mono">OPTICAL / LASER</text>
        </g>
      )}

      {preset === 'encoder' && (
        <g>
          <circle cx="110" cy="70" r="46" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2" />
          <circle cx="110" cy="70" r="32" fill="var(--svg-body-dark)" stroke="var(--svg-stroke-muted)" strokeDasharray="4 3" strokeWidth="4" />
          <circle cx="110" cy="70" r="14" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <circle cx="110" cy="70" r="5" fill="var(--accent-amber)" />
          <rect x="148" y="60" width="22" height="20" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" />
          <path d="M170 70 H190" stroke="var(--svg-stroke)" strokeWidth="4" strokeLinecap="round" />
          <text x="110" y="135" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="7.5" fontFamily="JetBrains Mono">A / B / Z · ENCODER</text>
        </g>
      )}

      {preset === 'vision-camera' && (
        <g>
          <rect x="52" y="34" width="116" height="72" rx="8" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2" />
          <circle cx="110" cy="70" r="24" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" strokeWidth="2" />
          <circle cx="110" cy="70" r="14" fill="#0ea5e9" opacity="0.25" stroke="var(--accent-primary)" strokeWidth="1.6" />
          <circle cx="110" cy="70" r="6" fill="#22d3ee" />
          {/* Ring LEDs */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return <circle key={deg} cx={110 + Math.cos(rad) * 20} cy={70 + Math.sin(rad) * 20} r="2" fill="#f8fafc" opacity="0.85" />;
          })}
          <circle cx="68" cy="48" r="3.5" fill="#10b981" />
          <rect x="144" y="106" width="14" height="16" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" />
          <text x="110" y="136" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="7.5" fontFamily="JetBrains Mono">SMART VISION / AI</text>
        </g>
      )}

      {preset === 'pt100' && (
        <g>
          <circle cx="72" cy="56" r="24" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <text x="72" y="60" textAnchor="middle" fill="var(--accent-amber)" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">RTD</text>
          <path d="M128 51 H196 A5 5 0 0 1 196 61 H128 Z" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" strokeWidth="1.6" />
          <rect x="96" y="44" width="32" height="24" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          <circle cx="192" cy="56" r="3.5" fill="#f43f5e" />
          <text x="112" y="114" textAnchor="middle" fill="var(--accent-primary)" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">PT100 · TC</text>
        </g>
      )}

      {preset === 'pressure-tx' && (
        <g>
          <rect x="96" y="14" width="28" height="18" rx="2" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" />
          <rect x="86" y="32" width="48" height="58" rx="4" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="92" y="42" width="36" height="24" rx="3" fill="#09131c" stroke="var(--accent-primary)" />
          <text x="110" y="57" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">6.2b</text>
          <text x="110" y="80" textAnchor="middle" fill="var(--accent-amber)" fontSize="7" fontFamily="JetBrains Mono" fontWeight="700">4–20mA</text>
          <rect x="82" y="90" width="56" height="16" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          <rect x="96" y="106" width="28" height="20" rx="1.5" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" />
        </g>
      )}

      {preset === 'flowmeter' && (
        <g>
          {/* Pipe flanges */}
          <rect x="36" y="56" width="14" height="62" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="170" y="56" width="14" height="62" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="50" y="68" width="120" height="38" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          {/* Neck */}
          <rect x="98" y="48" width="24" height="20" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" />
          {/* Transmitter head */}
          <circle cx="110" cy="34" r="24" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2" />
          <rect x="94" y="24" width="32" height="18" rx="3" fill="#09131c" stroke="var(--accent-primary)" />
          <text x="110" y="36" textAnchor="middle" fill="#22d3ee" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">42.5</text>
          <path d="M68 87 H152" stroke="var(--accent-primary)" strokeWidth="2.4" strokeDasharray="6 3" />
          <text x="110" y="136" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="7.5" fontFamily="JetBrains Mono">m³/h · kg/h</text>
        </g>
      )}

      {preset === 'radar-level' && (
        <g>
          {/* Transmitter housing */}
          <rect x="82" y="18" width="56" height="38" rx="6" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="1.8" />
          <text x="110" y="40" textAnchor="middle" fill="var(--accent-primary)" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">80GHz</text>
          {/* Process flange */}
          <rect x="74" y="56" width="72" height="10" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          {/* Radar horn / waves */}
          <polygon points="94,66 126,66 138,88 82,88" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" strokeWidth="1.4" />
          <path d="M88 100 Q110 112 132 100" stroke="#22d3ee" strokeWidth="1.8" fill="none" />
          <path d="M76 112 Q110 128 144 112" stroke="#22d3ee" strokeWidth="1.5" opacity="0.65" fill="none" />
          <text x="110" y="139" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="7.5" fontFamily="JetBrains Mono">RADAR LEVEL</text>
        </g>
      )}

      {preset === 'load-cell' && (
        <g>
          {/* Bending beam load cell */}
          <rect x="34" y="52" width="152" height="44" rx="5" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="2" />
          {/* Strain gauge dual holes */}
          <circle cx="90" cy="74" r="10" fill="var(--bg-canvas)" stroke="var(--accent-amber)" strokeWidth="1.6" />
          <circle cx="130" cy="74" r="10" fill="var(--bg-canvas)" stroke="var(--accent-amber)" strokeWidth="1.6" />
          <line x1="100" y1="74" x2="120" y2="74" stroke="var(--accent-amber)" strokeWidth="2" />
          {/* Force arrow down */}
          <line x1="158" y1="20" x2="158" y2="48" stroke="var(--accent-primary)" strokeWidth="2.6" />
          <polyline points="150,40 158,48 166,40" stroke="var(--accent-primary)" strokeWidth="2.6" fill="none" />
          <text x="110" y="122" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="8" fontFamily="JetBrains Mono">LOAD CELL · mV/V</text>
        </g>
      )}

      {preset === 'solenoid-valve' && (
        <g>
          <rect x="26" y="46" width="42" height="50" rx="4" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" strokeWidth="1.6" />
          <circle cx="47" cy="60" r="4" fill="#10b981" />
          <rect x="68" y="64" width="96" height="44" rx="4" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <text x="116" y="90" textAnchor="middle" fill="var(--svg-label)" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">5/2 VALVE</text>
          <rect x="164" y="68" width="24" height="36" rx="3" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          <text x="116" y="132" textAnchor="middle" fill="var(--accent-primary)" fontSize="7" fontFamily="JetBrains Mono">5(S) · 1(P) · 3(R)</text>
        </g>
      )}

      {preset === 'control-valve' && (
        <g>
          {/* Pneumatic diaphragm actuator dome */}
          <path d="M74 36 C74 16 146 16 146 36 Z" fill="var(--svg-body)" stroke="var(--accent-emerald)" strokeWidth="2" />
          <rect x="74" y="36" width="72" height="8" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          {/* Stem */}
          <rect x="106" y="44" width="8" height="44" fill="var(--svg-body-light)" stroke="var(--svg-stroke)" />
          {/* Smart positioner box on side */}
          <rect x="128" y="48" width="38" height="28" rx="3" fill="var(--svg-body-dark)" stroke="var(--accent-amber)" strokeWidth="1.5" />
          <text x="147" y="65" textAnchor="middle" fill="var(--accent-amber)" fontSize="7" fontFamily="JetBrains Mono" fontWeight="700">POS</text>
          {/* Valve body bowtie */}
          <polygon points="62,88 110,108 62,128" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <polygon points="158,88 110,108 158,128" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <text x="110" y="142" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="7.5" fontFamily="JetBrains Mono">4–20mA / HART</text>
        </g>
      )}

      {preset === 'plc-modular' && (
        <g>
          <rect x="26" y="20" width="76" height="110" rx="4" fill="var(--svg-body)" stroke="var(--accent-violet)" strokeWidth="1.8" />
          <text x="64" y="35" textAnchor="middle" fill="var(--svg-label)" fontSize="7.5" fontFamily="JetBrains Mono" fontWeight="700">CPU PLC</text>
          <circle cx="40" cy="49" r="3" fill="#10b981" />
          <circle cx="50" cy="49" r="3" fill="#22d3ee" />
          <rect x="52" y="102" width="24" height="18" rx="2" fill="var(--svg-body-dark)" stroke="var(--accent-primary)" />
          {[106, 136, 166].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="20" width="27" height="110" rx="3" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.4" />
              <text x={x + 13.5} y="34" textAnchor="middle" fill={idx === 2 ? '#10b981' : '#22d3ee'} fontSize="6.5" fontFamily="JetBrains Mono" fontWeight="700">
                {idx === 0 ? 'DI' : idx === 1 ? 'DO' : 'AI'}
              </text>
            </g>
          ))}
        </g>
      )}

      {preset === 'hmi' && (
        <g>
          <rect x="28" y="20" width="164" height="110" rx="8" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="2" />
          <rect x="40" y="32" width="140" height="84" rx="4" fill="#09131c" stroke="var(--accent-primary)" strokeWidth="1.4" />
          {/* Mini SCADA bars */}
          <rect x="52" y="54" width="38" height="24" rx="2" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" />
          <rect x="98" y="54" width="34" height="24" rx="2" fill="rgba(16,185,129,0.2)" stroke="#10b981" />
          <rect x="140" y="54" width="28" height="24" rx="2" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" />
          <polyline points="52,102 74,90 98,96 122,84 146,92 168,80" stroke="#22d3ee" strokeWidth="2" fill="none" />
          <text x="110" y="46" textAnchor="middle" fill="#67e8f9" fontSize="6.5" fontFamily="JetBrains Mono">HMI / SCADA TOUCH</text>
        </g>
      )}

      {preset === 'safety-relay' && (
        <g>
          {/* Signature safety yellow housing */}
          <rect x="64" y="16" width="92" height="118" rx="5" fill="#ca8a04" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="74" y="22" width="72" height="14" rx="2" fill="#1e293b" />
          <rect x="74" y="114" width="72" height="14" rx="2" fill="#1e293b" />
          <text x="110" y="58" textAnchor="middle" fill="#090d14" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">SAFETY</text>
          <text x="110" y="72" textAnchor="middle" fill="#090d14" fontSize="7.5" fontFamily="JetBrains Mono" fontWeight="600">SIL 3 · PL e</text>
          <circle cx="84" cy="92" r="4" fill="#10b981" stroke="#090d14" />
          <circle cx="100" cy="92" r="4" fill="#10b981" stroke="#090d14" />
          <circle cx="116" cy="92" r="4" fill="#ef4444" stroke="#090d14" />
          <rect x="128" y="85" width="16" height="14" rx="2" fill="#090d14" />
        </g>
      )}

      {preset === 'safety-curtain' && (
        <g>
          <rect x="34" y="16" width="24" height="118" rx="4" fill="#eab308" stroke="var(--svg-stroke)" strokeWidth="1.6" />
          <rect x="162" y="16" width="24" height="118" rx="4" fill="#eab308" stroke="var(--svg-stroke)" strokeWidth="1.6" />
          {[32, 46, 60, 74, 88, 102, 116].map((y) => (
            <line key={y} x1="58" y1={y} x2="162" y2={y} stroke="#f43f5e" strokeWidth="1.6" strokeDasharray="6 4" />
          ))}
          <text x="110" y="143" textAnchor="middle" fill="var(--accent-amber)" fontSize="7" fontFamily="JetBrains Mono" fontWeight="700">TYPE 4 · OSSD</text>
        </g>
      )}

      {preset === 'is-barrier' && (
        <g>
          <rect x="64" y="14" width="92" height="122" rx="4" fill="var(--svg-body)" stroke="#0284c7" strokeWidth="2" />
          {/* Blue Ex i top terminals */}
          <rect x="72" y="18" width="76" height="18" rx="2" fill="#0284c7" />
          <text x="110" y="30" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="JetBrains Mono" fontWeight="700">Ex i ZONE 0/1</text>
          {/* Yellow hexagon Ex symbol */}
          <polygon points="110,50 132,63 132,89 110,102 88,89 88,63" fill="#eab308" stroke="#090d14" strokeWidth="1.6" />
          <text x="110" y="81" textAnchor="middle" fill="#090d14" fontSize="14" fontFamily="JetBrains Mono" fontWeight="700">Ex</text>
          <text x="110" y="122" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="6.5" fontFamily="JetBrains Mono">ATEX · IECEx</text>
        </g>
      )}

      {preset === 'industrial-switch' && (
        <g>
          <rect x="64" y="14" width="92" height="122" rx="5" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="74" y="18" width="72" height="14" rx="2" fill="var(--svg-body-dark)" />
          <text x="110" y="27.5" textAnchor="middle" fill="var(--accent-primary)" fontSize="5.8" fontFamily="JetBrains Mono">P1  P2  ALM</text>
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <rect x="76" y={50 + row * 20} width="24" height="15" rx="2" fill="var(--svg-body-dark)" stroke="var(--accent-primary)" />
              <rect x="120" y={50 + row * 20} width="24" height="15" rx="2" fill="var(--svg-body-dark)" stroke="var(--accent-primary)" />
            </g>
          ))}
        </g>
      )}

      {preset === 'interface-relay' && (
        <g>
          {[68, 98, 128].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="18" width="24" height="114" rx="3" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.6" />
              <rect x={x + 4} y="34" width="16" height="44" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke-muted)" />
              <circle cx={x + 12} cy="89" r="3.2" fill={idx === 2 ? 'var(--svg-body-dark)' : '#10b981'} />
              <text x={x + 12} y="106" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="5.5" fontFamily="JetBrains Mono">K{idx + 1}</text>
            </g>
          ))}
        </g>
      )}

      {preset === 'robot-arm' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Pedestal base */}
          <rect x="44" y="112" width="54" height="18" rx="3" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="56" y="92" width="30" height="20" rx="2" fill="var(--svg-body-light)" stroke="var(--accent-amber)" strokeWidth="1.8" />
          {/* Lower arm */}
          <line x1="71" y1="92" x2="96" y2="42" stroke="var(--accent-amber)" strokeWidth="12" />
          {/* Upper arm */}
          <line x1="96" y1="42" x2="154" y2="54" stroke="var(--accent-amber)" strokeWidth="9" />
          {/* Wrist & gripper */}
          <line x1="154" y1="54" x2="168" y2="78" stroke="var(--svg-stroke)" strokeWidth="6" />
          <path d="M160 80 L160 94 M176 80 L176 94 M158 82 H178" stroke="var(--accent-primary)" strokeWidth="2.5" />
          {/* Joints */}
          <circle cx="71" cy="92" r="7" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <circle cx="96" cy="42" r="7" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <circle cx="154" cy="54" r="5" fill="var(--svg-body-dark)" stroke="var(--svg-stroke)" strokeWidth="1.5" />
          <text x="148" y="128" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="7.5" fontFamily="JetBrains Mono">6-AXIS / COBOT</text>
        </g>
      )}

      {preset === 'multimeter' && (
        <g>
          <rect x="64" y="12" width="92" height="126" rx="10" fill="#ca8a04" stroke="var(--svg-stroke)" strokeWidth="2" />
          <rect x="74" y="22" width="72" height="36" rx="4" fill="#1e293b" stroke="var(--svg-stroke-muted)" />
          <text x="110" y="45" textAnchor="middle" fill="#22d3ee" fontSize="14" fontFamily="JetBrains Mono" fontWeight="700">24.02V</text>
          <circle cx="110" cy="84" r="20" fill="#1e293b" stroke="#090d14" strokeWidth="2" />
          <line x1="110" y1="84" x2="122" y2="71" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
          <circle cx="84" cy="122" r="6" fill="#090d14" stroke="#ef4444" strokeWidth="2" />
          <circle cx="110" cy="122" r="6" fill="#090d14" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="136" cy="122" r="6" fill="#090d14" stroke="#f59e0b" strokeWidth="2" />
          <text x="110" y="145" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="6.8" fontFamily="JetBrains Mono">TRUE-RMS · CAT III</text>
        </g>
      )}

      {preset === 'thermal-cam' && (
        <g>
          <rect x="52" y="20" width="116" height="78" rx="8" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="2" />
          <rect x="62" y="30" width="96" height="58" rx="4" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="1.4" />
          <ellipse cx="102" cy="59" rx="22" ry="18" fill="#ef4444" opacity="0.7" />
          <ellipse cx="102" cy="59" rx="11" ry="9" fill="#fde047" />
          <text x="148" y="42" textAnchor="end" fill="#fde047" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">74°C</text>
          <rect x="94" y="98" width="32" height="36" rx="5" fill="#1e293b" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="122" y="106" width="10" height="8" rx="2" fill="#ef4444" />
          <text x="110" y="145" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="6.8" fontFamily="JetBrains Mono">IR THERMOGRAPHY</text>
        </g>
      )}

      {preset === 'capacitor-bank' && (
        <g>
          <rect x="44" y="16" width="132" height="118" rx="6" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="2" />
          <rect x="56" y="26" width="108" height="24" rx="3" fill="#09131c" stroke="#10b981" strokeWidth="1.4" />
          <text x="110" y="42" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">cosφ 0.98</text>
          {[70, 110, 150].map((cx) => (
            <g key={cx}>
              <rect x={cx - 12} y="64" width="24" height="58" rx="4" fill="var(--svg-body-light)" stroke="var(--accent-amber)" strokeWidth="1.6" />
              <line x1={cx - 6} y1="88" x2={cx + 6} y2="88" stroke="var(--svg-stroke)" strokeWidth="2" />
              <line x1={cx - 6} y1="96" x2={cx + 6} y2="96" stroke="var(--svg-stroke)" strokeWidth="2" />
            </g>
          ))}
          <text x="110" y="145" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="6.8" fontFamily="JetBrains Mono">APFC · kVAr BANK</text>
        </g>
      )}

      {preset === 'generic' && (
        <g>
          <rect x="46" y="24" width="128" height="102" rx="8" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="1.8" />
          <rect x="64" y="42" width="92" height="36" rx="4" fill="var(--svg-body-dark)" stroke="var(--accent-primary)" />
          <text x="110" y="64" textAnchor="middle" fill="var(--accent-primary)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">DEVICE</text>
          <circle cx="80" cy="100" r="5" fill="#10b981" />
          <circle cx="100" cy="100" r="5" fill="#f59e0b" />
          <circle cx="120" cy="100" r="5" fill="var(--svg-stroke-muted)" />
        </g>
      )}
    </svg>
  );
}
