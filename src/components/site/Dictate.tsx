import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";

/**
 * A small mic button that types what you say into a field, using the browser's
 * own speech recognition (Chrome, Edge, Safari). Words are added after what is
 * already there, so people can mix talking and typing. Hidden where the
 * browser has no speech recognition (e.g. Firefox): the field still types.
 */

type Rec = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};

function getRecognition(): (new () => Rec) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function Dictate({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (next: string) => void;
  label: string;
}) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [denied, setDenied] = useState(false);
  const recRef = useRef<Rec | null>(null);
  const baseRef = useRef("");
  const valueRef = useRef(value);
  valueRef.current = value;

  useEffect(() => setSupported(Boolean(getRecognition())), []);
  useEffect(() => () => recRef.current?.stop(), []);

  function start() {
    const R = getRecognition();
    if (!R) return;
    const rec = new R();
    rec.lang = "en-GB";
    rec.continuous = true;
    rec.interimResults = true;
    const before = valueRef.current.trimEnd();
    baseRef.current = before ? before + " " : "";
    let finalText = "";
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (!r) continue;
        const t = r[0]?.transcript ?? "";
        if (r.isFinal) finalText += t;
        else interim += t;
      }
      const spoken = (finalText + interim).replace(/\s+/g, " ").trimStart();
      onChange(baseRef.current + (spoken ? spoken.charAt(0).toUpperCase() + spoken.slice(1) : ""));
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") setDenied(true);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setDenied(false);
    rec.start();
    setListening(true);
  }

  function stop() {
    recRef.current?.stop();
    setListening(false);
  }

  if (!supported) return null;
  return (
    <span className="dictate">
      <button
        type="button"
        className={`dictate__btn${listening ? " is-on" : ""}`}
        onClick={listening ? stop : start}
        aria-pressed={listening}
        aria-label={listening ? `Stop dictating ${label}` : `Dictate ${label}`}
      >
        {listening ? <Square className="h-3 w-3" aria-hidden /> : <Mic className="h-3.5 w-3.5" aria-hidden />}
        <span>{listening ? "Listening… tap to stop" : "Speak"}</span>
      </button>
      {denied && <span className="dictate__note">Allow the microphone to speak your answer, or just type it.</span>}
    </span>
  );
}
