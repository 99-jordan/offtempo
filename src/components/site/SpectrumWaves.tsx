import { SPECTRUM, statusOf, strength } from "@/data/spectrum";

/**
 * "Who can hear you": one wave per colour. Red waves are long and slow (closest
 * to you); violet waves are short and full of energy (the biggest opportunity).
 * Wave height is how strongly the business comes through in the sample.
 */

const WIDTH = 600;
const HEIGHT = 64;

function wave(wavelength: number, amplitude: number) {
  const mid = HEIGHT / 2;
  let d = `M 0 ${mid}`;
  for (let x = 2; x <= WIDTH; x += 2) {
    d += ` L ${x} ${(mid - Math.sin((x / wavelength) * Math.PI * 2) * amplitude).toFixed(2)}`;
  }
  return d;
}

export function SpectrumWaves() {
  return (
    <ol className="waves">
      {SPECTRUM.map((b, i) => {
        const wl = 150 - i * 15;
        const amp = b.potential ? 26 : 1.5 + strength(b) * 24;
        return (
          <li key={b.key} className="waves__row" style={{ "--c": b.hex } as React.CSSProperties}>
            <span className="waves__swatch" aria-hidden />
            <div className="waves__text">
              <p className="waves__name">
                <span className="waves__colour">{b.colour}</span> {b.name}
              </p>
              <p className="waves__q">{b.question}</p>
            </div>
            <svg
              className="waves__svg"
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d={wave(wl, amp)}
                strokeDasharray={b.potential ? "10 8" : undefined}
                opacity={b.potential ? 1 : 0.35 + strength(b) * 0.65}
              />
            </svg>
            <p className="waves__status" data-status={statusOf(b)}>
              {b.potential ? "Highest potential" : statusOf(b)}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
