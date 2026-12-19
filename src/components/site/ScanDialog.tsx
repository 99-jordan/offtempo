import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { ScanForm } from "@/components/site/ScanForm";

/** "Run my free scan" opens the scan form on the page (native <dialog>, same feel as the booking calendar). */
export function ScanDialog({ className, children }: { className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-haspopup="dialog">
        {children}
      </button>
      <dialog
        ref={ref}
        className="bookcall bookcall--scan"
        aria-labelledby="scan-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        {open && (
          <div className="bookcall__body">
            <div className="bookcall__head">
              <h2 id="scan-title" className="bookcall__title">
                Run my free scan
              </h2>
              <button type="button" className="bookcall__close" aria-label="Close" onClick={() => setOpen(false)}>
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <p className="bookcall__sub">
              A few quick questions. Type your answers, or tap Speak and say them. Your spectrum arrives by email
              within two working days.
            </p>
            <div className="mt-6">
              <ScanForm idPrefix="dlg_" />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
