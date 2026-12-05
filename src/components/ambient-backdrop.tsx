export function AmbientBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Static subtle Doomsday emerald horizon aura (zero JS / zero GPU frame loop) */}
      <div
        className="absolute -top-48 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--primary) / 0.45) 0%, transparent 70%)",
        }}
      />
      {/* Hairline architectural grid fading softly below fold */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.32)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.32)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,black_15%,transparent_100%)]" />
    </div>
  );
}
