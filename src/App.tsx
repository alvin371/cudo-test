import { useState } from 'react'
import { ConfigProvider, Layout, theme } from 'antd'
import Sidebar from './components/Sidebar'
import HeaderBar from './components/HeaderBar'
import DonutCard from './components/cards/DonutCard'
import StatCard from './components/cards/StatCard'
import AttendanceChartCard from './components/charts/AttendanceChartCard'
import { palette } from './constants/palette'
import summaryDataJson from './data/summary.json'
import attendanceDataJson from './data/attendance.json'
import type { AttendanceData, SummaryData } from './types/attendance'
import './App.css'

const { Content } = Layout

const summaryData = summaryDataJson as SummaryData
const attendanceData = attendanceDataJson as AttendanceData

function App() {
  const [organization, setOrganization] = useState(
    summaryData.selectedOrganization,
  )
  const [darkMode, setDarkMode] = useState(false)

  const cardBaseClass = darkMode
    ? 'rounded-xl border border-[#243044] bg-[#1f2937] shadow-card text-gray-100'
    : 'rounded-xl border border-gray-100 bg-white shadow-card'

  const layoutBg = darkMode ? 'bg-[#0b1220]' : 'bg-[#f2f4f8]'
  const textMain = darkMode ? 'text-gray-100' : 'text-[#243041]'

  const circleStats = [
    {
      title: summaryData.attendance.onDuty.label,
      primary: palette.attend,
      secondary: palette.orangeSoft,
      value: summaryData.attendance.onDuty.current,
      total: summaryData.attendance.onDuty.total,
      footer: 'Person',
    },
    {
      title: summaryData.attendance.attendanceRate.label,
      primary: palette.attend,
      secondary: palette.orangeSoft,
      value: summaryData.attendance.attendanceRate.percent,
      total: 100,
      footer: 'Person',
      precision: 2,
      isPercent: true,
      centerBottom: `${summaryData.attendance.attendanceRate.attended}/${summaryData.attendance.attendanceRate.onDuty} Person`,
    },
  ]

  return (
    <ConfigProvider
      theme={{
        algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#b02424',
          fontFamily: '"Poppins", system-ui, sans-serif',
          borderRadius: 12,
        },
      }}
    >
      <Layout className={`min-h-screen ${layoutBg} ${textMain}`}>
        <Sidebar />

        <Layout className={layoutBg}>
          <HeaderBar
            organization={organization}
            organizationOptions={summaryData.organizationOptions}
            onOrganizationChange={setOrganization}
            darkMode={darkMode}
            onToggleDarkMode={setDarkMode}
          />

          <Content className="p-4 md:p-6">
            <div className="grid grid-cols-1 gap-4 lg:[grid-template-columns:30%_1fr]">
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {circleStats.map((stat) => (
                    <DonutCard
                      key={stat.title}
                      title={stat.title}
                      value={stat.value}
                      total={stat.total}
                      primary={stat.primary}
                      secondary={stat.secondary}
                      footer={stat.footer}
                      precision={stat.precision}
                      isPercent={stat.isPercent}
                      centerBottom={stat.centerBottom}
                      darkMode={darkMode}
                      className={cardBaseClass}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {summaryData.stats.map((item) => (
                    <StatCard
                      key={item.label}
                      label={item.label}
                      value={item.value}
                      unit={item.unit}
                      unitHighlight={item.unit === 'OF 0 PERSON'}
                      darkMode={darkMode}
                      className={cardBaseClass}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <AttendanceChartCard
                  title="Attendance - Daily"
                  data={attendanceData.daily}
                  xDataKey="day"
                  bars={[
                    { dataKey: 'attend', name: 'Attend', color: palette.attend, barSize: 16 },
                    { dataKey: 'nonSchedule', name: 'Non Schedule', color: palette.nonSchedule, barSize: 16 },
                    { dataKey: 'unAttend', name: 'Un-attend', color: palette.unAttend, barSize: 16 },
                  ]}
                  lines={[
                    { dataKey: 'accAttend', name: 'Accumulation Attend', color: palette.attend },
                    { dataKey: 'accNonSchedule', name: 'Accumulation Non Schedule', color: palette.nonSchedule },
                    { dataKey: 'accUnAttend', name: 'Accumulation Un-attend', color: palette.unAttend },
                  ]}
                  legendItems={[
                    { color: palette.attend, label: 'Attend' },
                    { color: palette.unAttend, label: 'Un-attend' },
                    { color: palette.nonSchedule, label: 'Non Schedule' },
                    { color: palette.attend, label: 'Accumulation Attend', outlined: true },
                    { color: palette.unAttend, label: 'Accumulation Un-attend', outlined: true },
                    { color: palette.nonSchedule, label: 'Accumulation Non Schedule', outlined: true },
                  ]}
                  period={summaryData.period}
                  className={cardBaseClass}
                  darkMode={darkMode}
                />

                <AttendanceChartCard
                  title="Attendance - Per Shift"
                  data={attendanceData.perShift}
                  xDataKey="shift"
                  bars={[
                    { dataKey: 'attend', name: 'Attend', color: palette.attend, barSize: 18 },
                    { dataKey: 'nonSchedule', name: 'Non Schedule', color: palette.nonSchedule, barSize: 18 },
                    { dataKey: 'unAttend', name: 'Un-attend', color: palette.muted, barSize: 18 },
                  ]}
                  lines={[
                    { dataKey: 'lateCheckIn', name: 'Late Check-in', color: palette.late },
                    { dataKey: 'totalAttend', name: 'Total Attend', color: palette.attend },
                    { dataKey: 'totalUnattend', name: 'Total Un-attend', color: palette.unAttend },
                  ]}
                  legendItems={[
                    { color: palette.attend, label: 'Attend' },
                    { color: palette.unAttend, label: 'Un-attend' },
                    { color: palette.late, label: 'Late Check-in' },
                    { color: palette.nonSchedule, label: 'Non Schedule' },
                    { color: palette.attend, label: 'Total Attend', outlined: true },
                    { color: palette.unAttend, label: 'Total Un-attend', outlined: true },
                  ]}
                  period={summaryData.period}
                  className={cardBaseClass}
                  darkMode={darkMode}
                />
              </div>
            </div>
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  )
}

export default App
