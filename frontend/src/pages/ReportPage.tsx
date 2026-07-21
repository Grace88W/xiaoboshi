import MainLayout from '../layouts/MainLayout'

const ReportPage = () => {
  const stats = {
    streak: 7,
    weeklyHours: 3.5,
    booksRead: 12,
    wordsLearned: 245,
    compositionsSubmitted: 5,
    averageCompositionScore: 75,
    oralPractices: 8,
    averageOralScore: 78,
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-900 mb-8">📊 学习报告</h1>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <p className="text-3xl font-bold text-red-600">🔥 {stats.streak}</p>
            <p className="text-gray-600 text-sm mt-2">连续学习天数</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <p className="text-3xl font-bold text-blue-600">📚 {stats.booksRead}</p>
            <p className="text-gray-600 text-sm mt-2">已读书籍</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <p className="text-3xl font-bold text-green-600">📝 {stats.wordsLearned}</p>
            <p className="text-gray-600 text-sm mt-2">学习词汇</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <p className="text-3xl font-bold text-purple-600">⏱️ {stats.weeklyHours}h</p>
            <p className="text-gray-600 text-sm mt-2">本周学习时长</p>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-4">✍️ 作文成绩</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-semibold text-gray-700">提交作文</span>
                  <span className="text-sm font-bold text-gray-900">{stats.compositionsSubmitted} 篇</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-semibold text-gray-700">平均评分</span>
                  <span className="text-sm font-bold text-red-600">{stats.averageCompositionScore}/100</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-red-600 h-2 rounded-full" style={{ width: `${stats.averageCompositionScore}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-4">🗣️ 口语成绩</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-semibold text-gray-700">练习次数</span>
                  <span className="text-sm font-bold text-gray-900">{stats.oralPractices} 次</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-semibold text-gray-700">平均评分</span>
                  <span className="text-sm font-bold text-green-600">{stats.averageOralScore}/100</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: `${stats.averageOralScore}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-blue-900 mb-4">💡 专业建议</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-2xl">1️⃣</span>
              <p className="text-gray-700">你的作文词汇量还可以提升，建议多阅读高级文章积累书面表达。</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">2️⃣</span>
              <p className="text-gray-700">口语流利度很好！继续保持每天口语练习的习惯。</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">3️⃣</span>
              <p className="text-gray-700">坚持当前的学习节奏，预计 4 周后作文评分可达到 85+。</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default ReportPage
