type LegendPillProps = {
  color: string
  label: string
  outlined?: boolean
  darkMode?: boolean
}

const LegendPill = ({ color, label, outlined, darkMode }: LegendPillProps) => (
  <span
    className={`flex items-center gap-2 rounded-full px-3 py-1 ${
      darkMode ? 'bg-[#111827]' : 'bg-[#f6f7fb]'
    }`}
  >
    <span
      className="chart-legend-dot"
      style={{
        background: outlined ? 'transparent' : color,
        border: outlined ? `2px solid ${color}` : undefined,
      }}
    />
    <span
      className={`text-[12px] font-medium ${
        darkMode ? 'text-gray-200' : 'text-[#48526a]'
      }`}
    >
      {label}
    </span>
  </span>
)

export default LegendPill
