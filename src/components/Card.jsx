// Стеклянная карточка с подсветкой, следующей за курсором
export default function Card({ as: Tag = 'div', className = '', children, ...props }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <Tag onMouseMove={onMove} className={`glass spot ${className}`} {...props}>
      {children}
    </Tag>
  )
}
