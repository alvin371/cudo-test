import { Button, Card, Divider } from 'antd'
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ChartTooltip from '../shared/ChartTooltip'
import LegendPill from '../shared/LegendPill'

type BarSeries<T> = {
  dataKey: keyof T
  name: string
  color: string
  barSize?: number
  radius?: [number, number, number, number]
  yAxisId?: 'left' | 'right'
}

type LineSeries<T> = {
  dataKey: keyof T
  name: string
  color: string
  strokeWidth?: number
  yAxisId?: 'left' | 'right'
}

type LegendItem = {
  color: string
  label: string
  outlined?: boolean
}

type AttendanceChartCardProps<T extends Record<string, any>> = {
  title: string
  data: T[]
  xDataKey: keyof T
  bars: BarSeries<T>[]
  lines: LineSeries<T>[]
  legendItems: LegendItem[]
  period: { rangeLabel: string; month: string; year: number }
  className: string
  darkMode?: boolean
}

const AttendanceChartCard = <T extends Record<string, any>>({
  title,
  data,
  xDataKey,
  bars,
  lines,
  legendItems,
  period,
  className,
  darkMode,
}: AttendanceChartCardProps<T>) => {
  const axisColor = darkMode ? '#cfd7e6' : '#8b97ad'
  const gridColor = darkMode ? '#243044' : '#e7ecf3'
  const cardTitleColor = darkMode ? 'text-gray-100' : 'text-[#2f3b52]'
  const chipBg = darkMode ? 'bg-[#1f2937] text-gray-100' : 'bg-gray-100 text-[#2f3b52]'

  return (
    <Card
      className={`rounded-xl ${className}`}
      bodyStyle={{ padding: '16px 18px 12px' }}
      title={
        <div
          className={`flex items-center gap-2 text-[15px] font-semibold ${cardTitleColor}`}
        >
          <div className="h-2 w-2 rounded-full bg-[#1eb67f]" />
          {title}
        </div>
      }
      extra={
        <div className="flex items-center gap-2 text-xs">
          <Button size="small" className="rounded-full border-primary text-primary">
            {period.rangeLabel}
          </Button>
          <div className={`rounded-full px-3 py-1 ${chipBg}`}>
            {period.month}
          </div>
          <div className={`rounded-full px-3 py-1 ${chipBg}`}>
            {period.year}
          </div>
        </div>
      }
    >
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={data} margin={{ left: 0, right: 0, top: 10 }}>
          <CartesianGrid stroke={gridColor} vertical={false} />
          <XAxis
            dataKey={xDataKey as string}
            tick={{ fontSize: 11, fill: axisColor }}
            axisLine={{ stroke: gridColor }}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            tick={{ fontSize: 11, fill: axisColor }}
            axisLine={{ stroke: gridColor }}
            tickLine={false}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fontSize: 11, fill: axisColor }}
            axisLine={false}
            tickLine={false}
          />
          <RechartsTooltip content={<ChartTooltip darkMode={darkMode} />} />

          {bars.map((bar) => (
            <Bar
              key={String(bar.dataKey)}
              yAxisId={bar.yAxisId ?? 'left'}
              dataKey={bar.dataKey as string}
              name={bar.name}
              barSize={bar.barSize ?? 16}
              radius={bar.radius ?? [8, 8, 0, 0]}
              fill={bar.color}
            />
          ))}

          {lines.map((line) => (
            <Line
              key={String(line.dataKey)}
              yAxisId={line.yAxisId ?? 'right'}
              type="monotone"
              dataKey={line.dataKey as string}
              name={line.name}
              stroke={line.color}
              strokeWidth={line.strokeWidth ?? 3}
              dot={{ r: 3, fill: line.color }}
              activeDot={{ r: 5 }}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>

      <Divider className="my-3" />
      <div className="flex flex-wrap gap-3 text-xs text-[#6b778c]">
        {legendItems.map((item) => (
          <LegendPill
            key={item.label}
            color={item.color}
            label={item.label}
            outlined={item.outlined}
            darkMode={darkMode}
          />
        ))}
      </div>
    </Card>
  )
}

export default AttendanceChartCard
