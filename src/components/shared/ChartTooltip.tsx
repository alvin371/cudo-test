import type { TooltipProps } from 'recharts'

type ChartTooltipProps = {
  darkMode?: boolean
} & TooltipProps<number, string>

const ChartTooltip = ({ active, payload, label, darkMode }: ChartTooltipProps) => {
  if (!active || !payload?.length) return null

  return (
    <div
      className={`rounded-lg border px-3 py-2 text-xs shadow-card ${
        darkMode
          ? 'border-[#243044] bg-[#111827] text-gray-200'
          : 'border-gray-100 bg-white text-slate'
      }`}
    >
      <div
        className={`mb-1 font-semibold ${
          darkMode ? 'text-gray-100' : 'text-[#243041]'
        }`}
      >
        {label}
      </div>
      {payload.map((item) => (
        <div key={item.dataKey} className="flex items-center gap-2">
          <span
            className="chart-legend-dot"
            style={{ background: item.color || '#000' }}
          />
          <span className="capitalize">{item.name ?? item.dataKey}</span>
          <span
            className={`ml-auto font-semibold ${
              darkMode ? 'text-gray-100' : 'text-[#1f2d3d]'
            }`}
          >
            {item.value}
          </span>
        </div>
      ))}
    </div>
  )
}

export default ChartTooltip
