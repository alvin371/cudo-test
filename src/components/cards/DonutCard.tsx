import { Card, Tooltip } from 'antd'
import DonutRing from '../shared/DonutRing'
import HighlightedLabel from '../shared/HighlightedLabel'

type DonutCardProps = {
  title: string
  value: number
  total: number
  primary: string
  secondary: string
  footer: string
  precision?: number
  isPercent?: boolean
  centerBottom?: string
  darkMode?: boolean
  className: string
}

const DonutCard = ({
  title,
  value,
  total,
  primary,
  secondary,
  footer,
  precision,
  isPercent,
  centerBottom,
  darkMode,
  className,
}: DonutCardProps) => {
  const percent = isPercent ? value : (value / total) * 100
  const ringLabel = isPercent
    ? `${percent.toFixed(precision ?? 0)}%`
    : `${value}/${total}`

  return (
    <Card
      bodyStyle={{ padding: '18px' }}
      className={`h-full min-h-[180px] ${className}`}
    >
      <div className="flex items-start justify-between">
        <HighlightedLabel text={title} />
        <Tooltip title="Live update">
          <span className="h-2 w-2 rounded-full bg-[#1eb67f]" />
        </Tooltip>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <DonutRing
          percent={percent}
          primary={primary}
          secondary={secondary}
          centerTop={ringLabel}
          centerBottom={centerBottom ?? footer}
          darkMode={darkMode}
        />
        <div className="flex flex-col text-sm text-[#6b778c]">
          <span className="text-xs uppercase tracking-wide text-[#9aa4b8]">
            Status
          </span>
          <span
            className={`font-semibold text-base ${
              darkMode ? 'text-gray-100' : 'text-[#243041]'
            }`}
          >
            {ringLabel}
          </span>
          <span className={darkMode ? 'text-gray-300' : ''}>{footer}</span>
        </div>
      </div>
    </Card>
  )
}

export default DonutCard
