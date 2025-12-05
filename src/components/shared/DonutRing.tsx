type DonutRingProps = {
  percent: number
  primary: string
  secondary: string
  centerTop: string
  centerBottom: string
  darkMode?: boolean
}

const DonutRing = ({
  percent,
  primary,
  secondary,
  centerTop,
  centerBottom,
  darkMode,
}: DonutRingProps) => {
  const safePercent = Math.min(Math.max(percent, 0), 100)
  const deg = safePercent * 3.6

  return (
    <div className="relative h-28 w-28">
      <div
        className="donut-ring"
        style={{
          background: `conic-gradient(${primary} 0deg ${deg}deg, ${secondary} ${deg}deg 360deg)`,
        }}
      />
      <div className="donut-center">
        <div
          className={`text-lg font-semibold ${
            darkMode ? 'text-gray-100' : 'text-[#2f3b52]'
          }`}
        >
          {centerTop}
        </div>
        <div
          className={`text-[10px] font-medium uppercase tracking-wide ${
            darkMode ? 'text-gray-300' : 'text-[#7c879c]'
          }`}
        >
          {centerBottom}
        </div>
      </div>
    </div>
  )
}

export default DonutRing
