import { useText } from "./University";
import { useEffect, useRef, useState } from "react";
import {
  Clock3,
  CircleCheck,
  CircleX,
  BadgeCheck,
  UserRoundCheck,
  LoaderCircle,
  LockKeyhole,
  Send,
  Search,
  PackageCheck,
  FileText,
  Siren,
  Presentation,
  Microscope,
  ShieldCheck,
  Volume2,
  VolumeX,
} from "lucide-react";

const symbols: Record<string, typeof Clock3> = {
  Pending: Clock3,
  Verified: BadgeCheck,
  Assigned: UserRoundCheck,
  "In Progress": LoaderCircle,
  Resolved: CircleCheck,
  Closed: LockKeyhole,
  Rejected: CircleX,
  Submitted: Send,
  "Under Review": Search,
  Approved: CircleCheck,
  Lost: Search,
  Found: PackageCheck,
};
export function Status({ status }: { status: string }) {
  const tr = useText();
  const Icon = symbols[status] || FileText;
  const tone = ["Resolved", "Approved", "Found"].includes(status)
    ? "success"
    : ["Pending", "Under Review"].includes(status)
      ? "warning"
      : ["Closed", "Rejected"].includes(status)
        ? "neutral"
        : "info";
  return (
    <span className={"status " + tone}>
      <Icon aria-hidden />
      {tr(status)}
    </span>
  );
}
const categories: Record<string, [typeof Siren, string]> = {
  Emergency: [Siren, "#dc2626"],
  "Lost & Found": [Search, "#7c3aed"],
  "Lab Equipment": [Microscope, "#0f766e"],
  Classroom: [Presentation, "#2563eb"],
  Security: [ShieldCheck, "#334155"],
};
export function CategoryIcon({ name }: { name: string }) {
  const [Icon, color] = categories[name];
  return <Icon color={color} aria-hidden />;
}

let enabled = true;
let audio: AudioContext | undefined;
export function feedback(success = false) {
  if (!enabled || !window.AudioContext) return;
  try {
    const ctx = (audio ??= new AudioContext());
    if (ctx.state === "suspended") void ctx.resume().catch(() => {});
    (success ? [659, 988] : [560]).forEach((hz, i) => {
      const start = ctx.currentTime + (success ? 0.07 : 0) + i * 0.105,
        end = start + (success ? 0.19 : 0.055);
      const oscillator = ctx.createOscillator(),
        gain = ctx.createGain();
      oscillator.frequency.value = hz;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.037, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start(start);
      oscillator.stop(end);
    });
  } catch {
    /* Audio is optional on restricted devices. */
  }
}
export function SoundSetting() {
  const tr = useText();
  const [on, set] = useState(enabled);
  const Icon = on ? Volume2 : VolumeX;
  return (
    <label className="sound">
      <Icon />
      {tr("App sounds")}
      <input
        type="checkbox"
        className="toggle"
        role="switch"
        checked={on}
        onChange={(e) => {
          enabled = e.target.checked;
          set(enabled);
          if (enabled) feedback();
        }}
      />
    </label>
  );
}
export function Skeleton() {
  return (
    <div role="status" className="skeleton">
      <span className="sr-only">Loading photo…</span>
    </div>
  );
}

export function EmergencyButton({ open }: { open: () => void }) {
  const tr = useText();
  const [progress, set] = useState(0),
    frame = useRef(0);
  function cancel() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    set(0);
  }
  useEffect(() => {
    window.addEventListener("blur", cancel);
    document.addEventListener("visibilitychange", cancel);
    return () => {
      window.removeEventListener("blur", cancel);
      document.removeEventListener("visibilitychange", cancel);
      cancelAnimationFrame(frame.current);
    };
  }, []);
  function begin() {
    if (frame.current) return;
    const start = performance.now();
    function tick() {
      const elapsed = performance.now() - start;
      if (elapsed >= 2000) {
        cancel();
        open();
        return;
      }
      set(elapsed / 2000);
      frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }
  return (
    <button
      type="button"
      className="primary danger hold"
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        if (e.button !== 0 || !e.isPrimary) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        begin();
      }}
      onPointerMove={(e) => {
        if (!frame.current) return;
        const b = e.currentTarget.getBoundingClientRect();
        if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
          cancel();
      }}
      onPointerCancel={cancel}
      onLostPointerCapture={cancel}
      onPointerUp={cancel}
      onBlur={cancel}
      onKeyDown={(e) => {
        if (["Enter", " "].includes(e.key)) {
          e.preventDefault();
          if (!e.repeat) begin();
        }
      }}
      onKeyUp={cancel}
    >
      <Siren size={28} />
      <span>
        {tr("Emergency")}
        <small>{tr("Press and hold for 2 seconds")}</small>
      </span>
      <span
        aria-hidden
        className="holdRing"
        style={{ background: `conic-gradient(white ${progress * 360}deg,#ffffff55 0)` }}
      >
        <span>{Math.ceil(2 - progress * 2)}s</span>
      </span>
    </button>
  );
}
