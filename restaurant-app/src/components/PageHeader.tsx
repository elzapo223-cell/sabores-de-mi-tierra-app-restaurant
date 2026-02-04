type Props = {
  title: string
  subtitle?: string
  right?: React.ReactNode
}

export default function PageHeader({ title, subtitle, right }: Props) {
  return (
    <div className="mb-10 flex items-center justify-between gap-4">
      <div>
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-lg text-gray-500 mt-2 font-medium">{subtitle}</p>}
      </div>
      {right && <div className="flex-shrink-0">{right}</div>}
    </div>
  )
}
