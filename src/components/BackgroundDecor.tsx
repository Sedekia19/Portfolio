/**
 * Fixed, decorative page background: soft gradient orbs and a faint dot grid.
 * Hidden from assistive technology; animations stop for reduced-motion users.
 */
export function BackgroundDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div
        className="absolute -top-40 -left-32 size-[34rem] animate-float rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--orb-a), transparent 65%)' }}
      />
      <div
        className="absolute top-1/3 -right-40 size-[30rem] animate-float-delayed rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--orb-b), transparent 65%)' }}
      />
      <div
        className="absolute -bottom-48 left-1/4 size-[28rem] animate-float rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--orb-c), transparent 65%)' }}
      />
    </div>
  )
}
