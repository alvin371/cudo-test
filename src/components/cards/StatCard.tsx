import { Card } from 'antd'
import HighlightedLabel from '../shared/HighlightedLabel'

type StatCardProps = {
  label: string
  value: number
  unit: string
  unitHighlight?: boolean
  className: string
  darkMode?: boolean
}

const StatCard = ({
  label,
  value,
  unit,
  unitHighlight,
  className,
  darkMode,
}: StatCardProps) => {
  const unitColor = unitHighlight
    ? 'text-[#1fb79b]'
    : darkMode
      ? 'text-gray-300'
      : 'text-[#6b778c]'

  return (
    <Card
      bodyStyle={{ padding: '16px' }}
      className={`flex min-h-[150px] flex-col justify-center text-center ${className}`}
    >
      <HighlightedLabel text={label} />
      <div
        className={`mt-2 text-4xl font-semibold ${
          darkMode ? 'text-gray-100' : 'text-[#2f3b52]'
        }`}
      >
        {value}
      </div>
      <div className={`text-xs uppercase tracking-wide ${unitColor}`}>
        <span className="font-semibold">{unit}</span>
      </div>
    </Card>
  )
}

export default StatCard
