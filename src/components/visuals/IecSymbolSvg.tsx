import type { VisualPresetKey } from '../../types/gallery';

interface Props {
  preset: VisualPresetKey;
  className?: string;
}

export function IecSymbolSvg({ preset, className = 'w-full h-full' }: Props) {
  return (
    <svg
      viewBox="0 0 180 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Ký hiệu IEC cho ${preset}`}
    >
      {(preset === 'mcb' || preset === 'mccb') && (
        <g stroke="var(--svg-stroke)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="90" y1="12" x2="90" y2="38" />
          <line x1="90" y1="82" x2="90" y2="108" />
          <line x1="84" y1="32" x2="96" y2="44" />
          <line x1="96" y1="32" x2="84" y2="44" />
          <line x1="72" y1="40" x2="90" y2="82" stroke="var(--accent-amber)" strokeWidth="2.6" />
          <polyline points="72,62 56,62 56,72 64,72 64,82 56,82" strokeWidth="1.6" />
          <text x="114" y="55" fill="var(--svg-label)" stroke="none" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
            {preset === 'mccb' ? 'MCCB' : '-Q / -F'}
          </text>
          <text x="114" y="72" fill="var(--svg-stroke-muted)" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">I&gt; / I&gt;&gt;</text>
        </g>
      )}

      {preset === 'mpcb' && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {[58, 90, 122].map((x) => (
            <g key={x}>
              <line x1={x} y1="12" x2={x} y2="36" />
              <line x1={x} y1="84" x2={x} y2="108" />
              <line x1={x - 5} y1="31" x2={x + 5} y2="41" />
              <line x1={x + 5} y1="31" x2={x - 5} y2="41" />
              <line x1={x - 10} y1="38" x2={x} y2="84" stroke="var(--accent-amber)" strokeWidth="2.2" />
              <rect x={x - 5} y="68" width="10" height="8" fill="none" strokeWidth="1.5" />
            </g>
          ))}
          <line x1="40" y1="60" x2="117" y2="60" strokeDasharray="4 3" strokeWidth="1.4" />
        </g>
      )}

      {preset === 'psu-24v' && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="24" width="92" height="72" rx="4" fill="var(--svg-body)" />
          <line x1="44" y1="96" x2="136" y2="24" stroke="var(--svg-stroke-muted)" strokeWidth="1.5" />
          <path d="M56 44 Q64 34 72 44 T88 44" stroke="var(--accent-amber)" strokeWidth="2" fill="none" />
          <line x1="94" y1="74" x2="124" y2="74" stroke="var(--accent-primary)" strokeWidth="2" />
          <line x1="94" y1="81" x2="124" y2="81" stroke="var(--accent-primary)" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="16" y1="45" x2="44" y2="45" />
          <line x1="136" y1="45" x2="164" y2="45" stroke="var(--svg-wire-24v)" />
        </g>
      )}

      {(preset === 'contactor' || preset === 'ssr') && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="24" y="42" width="32" height="36" fill="var(--svg-body)" stroke={preset === 'ssr' ? 'var(--accent-amber)' : 'var(--accent-rose)'} strokeWidth="2.2" />
          <text x="40" y="64" textAnchor="middle" fill="var(--svg-label)" stroke="none" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">
            {preset === 'ssr' ? 'SSR' : 'KM'}
          </text>
          <line x1="56" y1="60" x2="138" y2="60" strokeDasharray="4 3" strokeWidth="1.4" stroke="var(--svg-stroke-muted)" />
          {[100, 132].map((x) => (
            <g key={x}>
              <line x1={x} y1="16" x2={x} y2="42" />
              <line x1={x} y1="78" x2={x} y2="104" />
              <line x1={x - 10} y1="42" x2={x} y2="78" stroke="var(--accent-amber)" strokeWidth="2.2" />
            </g>
          ))}
        </g>
      )}

      {(preset === 'vfd' || preset === 'servo') && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="40" y="22" width="100" height="76" rx="4" fill="var(--svg-body)" stroke={preset === 'servo' ? 'var(--accent-rose)' : 'var(--accent-primary)'} strokeWidth="2.2" />
          <line x1="40" y1="98" x2="140" y2="22" stroke="var(--svg-stroke-muted)" strokeWidth="1.5" />
          <text x="64" y="54" textAnchor="middle" fill="var(--accent-amber)" stroke="none" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">3~</text>
          <text x="112" y="84" textAnchor="middle" fill="var(--accent-primary)" stroke="none" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">
            {preset === 'servo' ? 'SERVO' : 'f1 PWM'}
          </text>
        </g>
      )}

      {preset === 'soft-starter' && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="20" width="92" height="80" rx="4" fill="var(--svg-body)" stroke="var(--accent-amber)" strokeWidth="2" />
          <polygon points="72,44 88,54 72,64" fill="none" stroke="var(--accent-amber)" strokeWidth="1.8" />
          <polygon points="108,56 92,66 108,76" fill="none" stroke="var(--accent-primary)" strokeWidth="1.8" />
          <text x="90" y="92" textAnchor="middle" fill="var(--svg-stroke-muted)" stroke="none" fontSize="8" fontFamily="JetBrains Mono">SCR RAMP</text>
        </g>
      )}

      {(preset === 'inductive-sensor' || preset === 'encoder') && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="90,18 134,60 90,102 46,60" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2.2" />
          <text x="90" y="64" textAnchor="middle" fill="var(--accent-primary)" stroke="none" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
            {preset === 'encoder' ? 'A/B/Z' : 'L / Fe'}
          </text>
          <line x1="134" y1="60" x2="164" y2="60" stroke="var(--svg-wire-sig)" />
        </g>
      )}

      {(preset === 'photo-sensor' || preset === 'vision-camera') && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="90,18 134,60 90,102 46,60" fill="var(--svg-body)" stroke="var(--accent-rose)" strokeWidth="2.2" />
          <line x1="66" y1="54" x2="96" y2="54" stroke="#f43f5e" strokeWidth="2" />
          <line x1="114" y1="68" x2="84" y2="68" stroke="#f59e0b" strokeWidth="2" />
          <text x="90" y="90" textAnchor="middle" fill="var(--svg-stroke-muted)" stroke="none" fontSize="7" fontFamily="JetBrains Mono">
            {preset === 'vision-camera' ? 'VIS' : 'OPT'}
          </text>
        </g>
      )}

      {preset === 'pt100' && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="90" y1="12" x2="90" y2="34" />
          <line x1="90" y1="86" x2="90" y2="108" />
          <rect x="74" y="34" width="32" height="52" fill="var(--svg-body)" stroke="var(--accent-amber)" strokeWidth="2.2" />
          <line x1="56" y1="84" x2="122" y2="34" stroke="var(--accent-rose)" strokeWidth="2" />
          <text x="132" y="42" fill="var(--accent-amber)" stroke="none" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">+t°</text>
        </g>
      )}

      {(preset === 'pressure-tx' || preset === 'flowmeter' || preset === 'radar-level' || preset === 'load-cell') && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="54" r="30" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2.2" />
          <text x="90" y="59" textAnchor="middle" fill="var(--accent-primary)" stroke="none" fontSize="14" fontFamily="JetBrains Mono" fontWeight="700">
            {preset === 'pressure-tx' ? 'PT' : preset === 'flowmeter' ? 'FT' : preset === 'radar-level' ? 'LT' : 'WT'}
          </text>
          <line x1="90" y1="84" x2="90" y2="108" />
          <line x1="120" y1="54" x2="156" y2="54" stroke="var(--svg-wire-sig)" />
        </g>
      )}

      {(preset === 'solenoid-valve' || preset === 'control-valve') && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {preset === 'solenoid-valve' ? (
            <>
              <rect x="18" y="44" width="32" height="32" fill="var(--svg-body-dark)" stroke="var(--accent-emerald)" />
              <rect x="50" y="38" width="40" height="44" fill="var(--svg-body)" />
              <rect x="90" y="38" width="40" height="44" fill="var(--svg-body)" />
              <line x1="70" y1="82" x2="62" y2="38" stroke="var(--accent-primary)" />
              <polyline points="130,60 136,52 142,68 148,52 154,68" fill="none" />
            </>
          ) : (
            <>
              <path d="M72 34 C72 18 108 18 108 34 Z" fill="var(--svg-body)" stroke="var(--accent-emerald)" />
              <line x1="90" y1="34" x2="90" y2="66" />
              <polygon points="56,52 90,68 56,84" fill="var(--svg-body)" />
              <polygon points="124,52 90,68 124,84" fill="var(--svg-body)" />
              <text x="90" y="106" textAnchor="middle" fill="var(--accent-amber)" stroke="none" fontSize="9" fontFamily="JetBrains Mono">FV / PV</text>
            </>
          )}
        </g>
      )}

      {(preset === 'plc-modular' || preset === 'hmi') && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="18" width="92" height="84" rx="4" fill="var(--svg-body)" stroke="var(--accent-violet)" strokeWidth="2.2" />
          <text x="90" y="64" textAnchor="middle" fill="var(--accent-violet)" stroke="none" fontSize="12" fontFamily="JetBrains Mono" fontWeight="700">
            {preset === 'hmi' ? 'HMI' : 'PLC'}
          </text>
          <line x1="16" y1="60" x2="44" y2="60" stroke="var(--svg-wire-sig)" />
          <line x1="136" y1="60" x2="164" y2="60" stroke="var(--accent-amber)" />
        </g>
      )}

      {(preset === 'safety-relay' || preset === 'safety-curtain' || preset === 'is-barrier') && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="90,14 140,60 90,106 40,60" fill="var(--svg-body)" stroke={preset === 'is-barrier' ? '#0284c7' : '#eab308'} strokeWidth="2.5" />
          <text x="90" y="65" textAnchor="middle" fill={preset === 'is-barrier' ? '#38bdf8' : '#facc15'} stroke="none" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">
            {preset === 'is-barrier' ? 'Ex i' : preset === 'safety-curtain' ? 'OSSD' : 'SIL3'}
          </text>
        </g>
      )}

      {preset === 'industrial-switch' && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="46" y="30" width="88" height="60" rx="6" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2.2" />
          <line x1="64" y1="48" x2="116" y2="48" stroke="var(--accent-primary)" />
          <line x1="116" y1="72" x2="64" y2="72" stroke="var(--accent-emerald)" />
        </g>
      )}

      {preset === 'interface-relay' && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="30" y="42" width="36" height="36" fill="var(--svg-body)" stroke="var(--accent-amber)" strokeWidth="2.2" />
          <text x="48" y="64" textAnchor="middle" fill="var(--svg-label)" stroke="none" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">K</text>
          <line x1="66" y1="60" x2="118" y2="60" strokeDasharray="4 3" strokeWidth="1.5" />
          <line x1="126" y1="78" x2="114" y2="42" stroke="var(--accent-emerald)" strokeWidth="2.2" />
        </g>
      )}

      {preset === 'robot-arm' && (
        <g stroke="var(--accent-amber)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="46" y="88" width="38" height="14" fill="var(--svg-body)" />
          <line x1="65" y1="88" x2="88" y2="40" />
          <line x1="88" y1="40" x2="136" y2="52" />
          <circle cx="88" cy="40" r="5" fill="var(--svg-body-dark)" />
          <circle cx="136" cy="52" r="5" fill="var(--accent-primary)" />
        </g>
      )}

      {preset === 'capacitor-bank' && (
        <g stroke="var(--accent-amber)" strokeWidth="2.4" strokeLinecap="round">
          <line x1="90" y1="18" x2="90" y2="52" />
          <line x1="62" y1="52" x2="118" y2="52" />
          <line x1="62" y1="68" x2="118" y2="68" />
          <line x1="90" y1="68" x2="90" y2="102" />
          <text x="128" y="64" fill="var(--svg-label)" stroke="none" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">kVAr</text>
        </g>
      )}

      {(preset === 'multimeter' || preset === 'thermal-cam') && (
        <g stroke="var(--accent-amber)" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="90" cy="60" r="32" fill="var(--svg-body)" />
          <text x="90" y="65" textAnchor="middle" fill="var(--accent-primary)" stroke="none" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
            {preset === 'thermal-cam' ? 'IR °C' : 'V/A/Ω'}
          </text>
        </g>
      )}

      {preset === 'generic' && (
        <g stroke="var(--svg-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="46" y="26" width="88" height="68" rx="4" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2" />
          <text x="90" y="64" textAnchor="middle" fill="var(--svg-label)" stroke="none" fontSize="12" fontFamily="JetBrains Mono" fontWeight="700">IEC</text>
        </g>
      )}
    </svg>
  );
}
