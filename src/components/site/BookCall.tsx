import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { SITE } from "@/lib/site-config";
import { submitLead } from "@/lib/leads";

/**
 * "Book a free call" opens a calendar on the page, in OffTempo's own design.
 *
 * Live mode (SITE.calcom.username set): free times come from Cal.com, which is
 * connected to Jordan's Google Calendar, so busy times never show; booking
 * creates the event in Google Calendar with a Meet link and emails both sides.
 *
 * Request mode (no username yet): weekdays that aren't bank holidays, at set
 * times; the choice is emailed to Jordan to confirm.
 *
 * Built on the native <dialog> (focus trap, Escape and top layer for free).
 */

const TZ = "Europe/London";
const CAL_API = "https://api.cal.com/v2";
const REQUEST_SLOTS = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];
const DAYS_AHEAD = 14;
/** England and Wales, from gov.uk/bank-holidays. Add 2030 onwards before the end of 2029. */
const BANK_HOLIDAYS = new Set([
  ...["2026-12-25", "2026-12-28"],
  ...["2027-01-01", "2027-03-26", "2027-03-29", "2027-05-03", "2027-05-31", "2027-08-30"],
  ...["2027-12-27", "2027-12-28"],
  ...["2028-01-03", "2028-04-14", "2028-04-17", "2028-05-01", "2028-05-29", "2028-08-28"],
  ...["2028-12-25", "2028-12-26"],
  ...["2029-01-01", "2029-03-30", "2029-04-02", "2029-05-07", "2029-05-28", "2029-08-27"],
  ...["2029-12-25", "2029-12-26"],
]);
const live = () => Boolean(SITE.calcom.username);

const dayFmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: TZ });
const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: TZ });
const longFmt = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: TZ,
});
const timeFmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TZ,
});
const keyFmt = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: TZ,
});

type Day = { key: string; date: Date; slots: { label: string; iso: string | null }[] };

function requestDays(): Day[] {
  const out: Day[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (out.length < 10) {
    d.setDate(d.getDate() + 1);
    const key = keyFmt.format(d);
    if (d.getDay() !== 0 && d.getDay() !== 6 && !BANK_HOLIDAYS.has(key)) {
      out.push({
        key,
        date: new Date(d),
        slots: REQUEST_SLOTS.map((label) => ({ label, iso: null })),
      });
    }
  }
  return out;
}

async function liveDays(): Promise<Day[]> {
  const start = new Date();
  const end = new Date(start.getTime() + DAYS_AHEAD * 864e5);
  const q = new URLSearchParams({
    username: SITE.calcom.username,
    eventTypeSlug: SITE.calcom.eventSlug,
    start: keyFmt.format(start),
    end: keyFmt.format(end),
    timeZone: TZ,
  });
  const res = await fetch(`${CAL_API}/slots?${q}`, {
    headers: { "cal-api-version": "2024-09-04" },
  });
  if (!res.ok) throw new Error(`slots ${res.status}`);
  const json = (await res.json()) as { data: Record<string, { start: string }[]> };
  return Object.entries(json.data)
    .filter(([key, slots]) => slots.length && !BANK_HOLIDAYS.has(key))
    .map(([key, slots]) => ({
      key,
      date: new Date(slots[0]!.start),
      slots: slots.map((s) => ({ label: timeFmt.format(new Date(s.start)), iso: s.start })),
    }));
}

export function BookCall({
  className,
  children,
  topic = "",
}: {
  className: string;
  children: ReactNode;
  /** Fills in "What would you like to talk about?", e.g. the tier they pressed */
  topic?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        {children}
      </button>
      <dialog
        ref={ref}
        className="bookcall"
        aria-labelledby="bookcall-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false); // click on the backdrop
        }}
      >
        {open && (
          <div className="bookcall__body">
            <div className="bookcall__head">
              <h2 id="bookcall-title" className="bookcall__title">
                Book a free call
              </h2>
              <button
                type="button"
                className="bookcall__close"
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <Picker topic={topic} />
          </div>
        )}
      </dialog>
    </>
  );
}

function Picker({ topic }: { topic: string }) {
  const fallback = useMemo(requestDays, []);
  const [days, setDays] = useState<Day[] | null>(live() ? null : fallback);
  const [isLive, setIsLive] = useState(live());
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState(topic);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!live()) return;
    liveDays()
      .then((d) => setDays(d.length ? d : fallback))
      .catch(() => {
        // Calendar unreachable: still let people ask for a time
        setIsLive(false);
        setDays(fallback);
      });
  }, [fallback]);

  if (!days) return <p className="bookcall__lede">Loading free times…</p>;

  const current = days[day]!;
  const chosen = slot === null ? null : current.slots[slot]!;
  const when = chosen ? `${longFmt.format(current.date)} at ${chosen.label} (London time)` : "";

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!chosen) return setError("Pick a time first.");
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      return setError("Please enter a valid email address.");
    setError("");
    setState("sending");

    if (isLive && chosen.iso) {
      const res = await fetch(`${CAL_API}/bookings`, {
        method: "POST",
        headers: { "content-type": "application/json", "cal-api-version": "2024-08-13" },
        body: JSON.stringify({
          start: new Date(chosen.iso).toISOString(),
          username: SITE.calcom.username,
          eventTypeSlug: SITE.calcom.eventSlug,
          attendee: {
            name: name.trim(),
            email: email.trim(),
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || TZ,
            language: "en",
          },
          bookingFieldsResponses: note.trim() ? { notes: note.trim() } : {},
        }),
      }).catch(() => null);
      if (res?.ok) return setState("sent");
      setState("idle");
      return setError(
        "That time was just taken or the booking didn't go through. Please pick another time.",
      );
    }

    const res = await submitLead(
      {
        full_name: name.trim(),
        email: email.trim(),
        website: "",
        message: `Free call request: ${when}.${note.trim() ? ` About: ${note.trim()}` : ""}`,
        consent: true,
      },
      "/book-call",
    );
    if (res.ok) setState("sent");
    else {
      setState("idle");
      setError(`That didn't go through. Please try again, or email ${SITE.contactEmail}.`);
    }
  }

  if (state === "sent") {
    return (
      <div className="bookcall__done" role="status">
        <p className="bookcall__done-title">
          {isLive ? `Booked: ${when}.` : `Request sent for ${when}.`}
        </p>
        <p>
          {isLive
            ? "A calendar invite with the video link is on its way to your inbox."
            : "You'll get a confirmation and a meeting link by email within one working day."}
        </p>
      </div>
    );
  }

  return (
    <form className="bookcall__form" onSubmit={send} noValidate>
      <p className="bookcall__lede">30 minutes, free. Pick a day and a time that suits you.</p>
      <div className="bookcall__days" role="radiogroup" aria-label="Day">
        {days.map((d, i) => (
          <button
            key={d.key}
            type="button"
            role="radio"
            aria-checked={day === i}
            className="bookcall__day"
            onClick={() => {
              setDay(i);
              setSlot(null);
            }}
          >
            <span>{dayFmt.format(d.date)}</span>
            <strong>{dateFmt.format(d.date)}</strong>
          </button>
        ))}
      </div>
      <div className="bookcall__slots" role="radiogroup" aria-label="Time, London">
        {current.slots.map((s, i) => (
          <button
            key={s.label}
            type="button"
            role="radio"
            aria-checked={slot === i}
            className="bookcall__slot"
            onClick={() => setSlot(i)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="bookcall__tz">Times are London time.</p>
      <div className="bookcall__fields">
        <label>
          <span>Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />
        </label>
        <label>
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label className="bookcall__wide">
          <span>
            What would you like to talk about? <em>(optional)</em>
          </span>
          <input value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
      </div>
      <div className="bookcall__foot">
        {error && (
          <p className="bookcall__error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="bookcall__submit" disabled={state === "sending"}>
          {state === "sending"
            ? "Sending…"
            : chosen
              ? `${isLive ? "Book" : "Request"} ${chosen.label}, ${dateFmt.format(current.date)}`
              : isLive
                ? "Book this call"
                : "Request this call"}
        </button>
      </div>
    </form>
  );
}
