import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path

  const menuItems = [
    { path: '/', icon: '🏠', label: '首页' },
    { path: '/reading', icon: '📖', label: '分级阅读' },
    { path: '/composition', icon: '✍️', label: '作文批改' },
    { path: '/oral', icon: '🗣️', label: '口语训练' },
    { path: '/mistakes', icon: '❌', label: '错题消灭' },
    { path: '/report', icon: '📊', label: '学习报告' },
  ]

  return (
    <aside className="w-64 bg-white shadow-lg h-screen sticky top-0 border-r border-gray-200">
      <div className="p-6 space-y-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-3 rounded-lg transition ${
              isActive(item.path)
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="mr-2">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>
    </aside>
  )
}

export default Sidebar
