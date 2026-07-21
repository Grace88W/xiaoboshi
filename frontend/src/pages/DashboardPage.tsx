import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { studentService } from '../services/api'

const DashboardPage = () => {
  const [dashboard, setDashboard] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await studentService.getDashboard()
        setDashboard(res.data)
      } catch (err) {
        console.error(err)
        // Mock data
        setDashboard({
          streak: 7,
          weeklyHours: 3.5,
          booksRead: 12,
          tasksCompleted: 42,
        })
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading) return <MainLayout><div className="text-center py-20">加载中...</div></MainLayout>

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">👋 欢迎回来！</h1>
        <p className="text-gray-600 mb-8">今天继续加油，朝着 PSLE 65+ 的目标前进！</p>

        {/* Daily Task */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-l-4 border-red-600">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">📋 今天的华文任务</h2>
          <p className="text-gray-600 mb-6">完成以下任务，赚取学习点数！</p>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg">
              <div>
                <p className="font-bold">📖 分级阅读</p>
                <p className="text-sm opacity-90">20 分钟 · 《乐乐和佳佳》</p>
              </div>
              <Link to="/reading" className="bg-white text-red-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition">
                开始
              </Link>
            </div>
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg">
              <div>
                <p className="font-bold">✍️ 作文练习</p>
                <p className="text-sm opacity-90">15 分钟 · AI 批改</p>
              </div>
              <Link to="/composition" className="bg-white text-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition">
                开始
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <div className="text-4xl font-bold text-yellow-500 mb-2">🔥 {dashboard?.streak || 0}</div>
            <p className="text-gray-600 text-sm">连续学习天数</p>
            <p className="text-xs text-gray-500 mt-2">继续保持！</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <div className="text-4xl font-bold text-blue-500 mb-2">📚 {dashboard?.booksRead || 0}</div>
            <p className="text-gray-600 text-sm">已读书籍</p>
            <p className="text-xs text-gray-500 mt-2">再读 8 本达成目标</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <div className="text-4xl font-bold text-green-500 mb-2">⏱️ {dashboard?.weeklyHours || 0}h</div>
            <p className="text-gray-600 text-sm">本周学习时长</p>
            <p className="text-xs text-gray-500 mt-2">目标 5 小时</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <div className="text-4xl font-bold text-purple-500 mb-2">✨ {dashboard?.tasksCompleted || 0}</div>
            <p className="text-gray-600 text-sm">完成任务</p>
            <p className="text-xs text-gray-500 mt-2">获得徽章：学习达人</p>
          </div>
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/reading" className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition transform hover:scale-105">
            <p className="text-5xl mb-3">📖</p>
            <h3 className="text-xl font-bold text-blue-900 mb-2">分级阅读</h3>
            <p className="text-gray-600 text-sm">76 本精选书籍，随时可读</p>
          </Link>
          <Link to="/composition" className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition transform hover:scale-105">
            <p className="text-5xl mb-3">✍️</p>
            <h3 className="text-xl font-bold text-blue-900 mb-2">作文批改</h3>
            <p className="text-gray-600 text-sm">AI 即时反馈，快速提分</p>
          </Link>
          <Link to="/oral" className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition transform hover:scale-105">
            <p className="text-5xl mb-3">🗣️</p>
            <h3 className="text-xl font-bold text-blue-900 mb-2">口语训练</h3>
            <p className="text-gray-600 text-sm">发音评分，流利度检测</p>
          </Link>
        </div>
      </div>
    </MainLayout>
  )
}

export default DashboardPage
