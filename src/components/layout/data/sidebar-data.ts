import {
  Bell,
  HelpCircle,
  LayoutDashboard,
  Monitor,
  Palette,
  Settings,
  UserCog,
  Wrench,
} from 'lucide-react'
import { RadiationIcon } from '@/assets/radiation-icon'
import { portalModules } from '@/features/shared/modules'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: '示範使用者',
    email: 'demo@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: '萬芳醫院',
      logo: RadiationIcon,
      plan: '醫事放射職類',
    },
  ],
  navGroups: [
    {
      title: '儀表板',
      items: [
        { title: '入口總覽', url: '/', icon: LayoutDashboard },
        ...portalModules.map((m) => ({
          title: m.short,
          url: m.url,
          icon: m.icon,
          ...(m.ready ? {} : { badge: '建置中' }),
        })),
      ],
    },
    {
      title: '其他',
      items: [
        {
          title: '設定',
          icon: Settings,
          items: [
            { title: '個人資料', url: '/settings', icon: UserCog },
            { title: '帳號', url: '/settings/account', icon: Wrench },
            { title: '外觀', url: '/settings/appearance', icon: Palette },
            { title: '通知', url: '/settings/notifications', icon: Bell },
            { title: '顯示', url: '/settings/display', icon: Monitor },
          ],
        },
        { title: '說明', url: '/help-center', icon: HelpCircle },
      ],
    },
  ],
}
