// Бесконечная бегущая строка; пауза при наведении
export default function Marquee({ items, reverse = false }) {
  const list = [...items, ...items]
  return (
    <div className="marquee-mask overflow-hidden">
      <div
        className={`marquee-track flex w-max gap-3 py-1.5 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {list.map((item, i) => (
          <span
            key={`${item}-${i}`}
            aria-hidden={i >= items.length ? 'true' : undefined}
            className={`${i >= items.length ? 'marquee-dup ' : ''}glass flex items-center gap-2.5 whitespace-nowrap !rounded-full px-5 py-2.5 font-mono text-sm`}
            style={{ backdropFilter: 'none' }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: 'linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))' }}
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
