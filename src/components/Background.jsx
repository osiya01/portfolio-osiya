export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-grid" />
      <div
        className="absolute -top-40 -left-40 h-[620px] w-[620px] rounded-full blur-[130px] opacity-35 animate-float"
        style={{ background: 'radial-gradient(circle, rgb(var(--accent)), transparent 70%)' }}
      />
      <div
        className="absolute top-1/4 -right-48 h-[560px] w-[560px] rounded-full blur-[140px] opacity-25 animate-float"
        style={{
          background: 'radial-gradient(circle, rgb(var(--accent-2)), transparent 70%)',
          animationDelay: '-9s',
        }}
      />
      <div className="absolute inset-0 noise" />
    </div>
  )
}
