import { Layout, Button } from 'antd'
import {
  AimOutlined,
  AppstoreFilled,
  CalendarFilled,
  CarOutlined,
  EnvironmentFilled,
  FlagFilled,
  HomeFilled,
  MessageFilled,
  PoweroffOutlined,
  SettingFilled,
} from '@ant-design/icons'

const { Sider } = Layout

type SidebarProps = {
  onLogout?: () => void
}

const navIcons = [
  HomeFilled,
  FlagFilled,
  EnvironmentFilled,
  CalendarFilled,
  CarOutlined,
  AppstoreFilled,
  AimOutlined,
  MessageFilled,
  SettingFilled,
]

const Sidebar = ({ onLogout }: SidebarProps) => (
  <Sider width={76} className="sidebar-gradient flex flex-col items-center py-4">
    <div className="mb-4 h-7 w-7 rounded-full border-2 border-white/60 bg-white/30" />
    <div className="flex flex-1 flex-col items-center gap-2">
      {navIcons.map((Icon, idx) => (
        <Button
          key={Icon.displayName ?? idx}
          type="text"
          shape="circle"
          className="flex h-10 w-10 items-center justify-center bg-white/10 text-white transition hover:bg-white/20"
          icon={<Icon />}
        />
      ))}
    </div>
    <Button
      type="default"
      shape="round"
      size="small"
      className="mt-3 flex items-center gap-2 border-none bg-white/20 px-3 py-1 text-white"
      icon={<PoweroffOutlined />}
      onClick={onLogout}
    >
      Log Out
    </Button>
  </Sider>
)

export default Sidebar
