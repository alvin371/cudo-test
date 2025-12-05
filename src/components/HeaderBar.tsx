import { Layout, Select, Switch, Button, Avatar } from 'antd'
import {
  BellOutlined,
  BulbFilled,
  MoonFilled,
  UserOutlined,
} from '@ant-design/icons'

const { Header } = Layout

type HeaderBarProps = {
  organization: string
  organizationOptions: string[]
  onOrganizationChange: (value: string) => void
  darkMode: boolean
  onToggleDarkMode: (value: boolean) => void
}

const HeaderBar = ({
  organization,
  organizationOptions,
  onOrganizationChange,
  darkMode,
  onToggleDarkMode,
}: HeaderBarProps) => {
  const baseBg = darkMode ? 'bg-[#111827] text-gray-100' : 'bg-white text-[#243041]'

  return (
    <Header className={`flex items-center justify-between px-6 py-4 shadow-sm ${baseBg}`}>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-primary text-lg font-semibold">
          1
        </div>
        <h1 className="text-xl font-semibold">Dashboard Attendance</h1>
      </div>

      <div className="flex items-center gap-3">
        <Select
          size="middle"
          value={organization}
          onChange={onOrganizationChange}
          className="min-w-[180px]"
          dropdownMatchSelectWidth={220}
          options={organizationOptions.map((item) => ({
            value: item,
            label: item,
          }))}
        />
        <div className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-gray-600">
          <BulbFilled className="text-yellow-500" />
          <Switch size="small" checked={darkMode} onChange={onToggleDarkMode} />
          <MoonFilled className="text-primary" />
        </div>
        <Button
          shape="circle"
          type="text"
          icon={<BellOutlined />}
          className="text-lg text-[#7c879c]"
        />
        <Avatar icon={<UserOutlined />} className="bg-primary text-white shadow-sm" />
      </div>
    </Header>
  )
}

export default HeaderBar
