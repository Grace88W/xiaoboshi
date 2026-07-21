import { useEffect, useState } from 'react'
import MainLayout from '../layouts/MainLayout'

const MistakesPage = () => {
  const [mistakes] = useState([
    {
      id: 1,
      word: '的/地/得',
      mistake: '用法混淆',
      explanation: '"的" 表关系，"地" 表动作方式，"得" 表结果',
      correct: '我用力地跑步，得到了第一名。',
      status: 'active',
      occurrences: 3,
    },
    {
      id: 2,
      word: '比较级',
      mistake: '缺少谓语',
      explanation: '比较级句式需要谓语动词',
      correct: '这个苹果比那个大。',
      status: 'active',
      occurrences: 2,
    },
  ])

  const [masteringId, setMasteringId] = useState<number | null>(null)

  const handleMaster = (id: number) => {
    setMasteringId(id)
    setTimeout(() => {
      alert('✅ 恭喜！你已经掌握这个知识点了！')
      setMasteringId(null)
    }, 2000)
  }

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-900 mb-8">❌ 错题消灭</h1>

        <div className="space-y-4">
          {mistakes.length === 0 ? (
            <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded text-center">
              <p className="text-2xl text-green-900 font-bold">🎉 太棒了！</p>
              <p className="text-green-700 mt-2">你已经消灭了所有错题，继续加油！</p>
            </div>
          ) : (
            mistakes.map((mistake) => (
              <div key={mistake.id} className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-red-600">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-blue-900">{mistake.word}</h3>
                    <p className="text-sm text-red-600">🔴 {mistake.mistake}</p>
                  </div>
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                    出现 {mistake.occurrences} 次
                  </span>
                </div>

                <div className="bg-gray-50 p-4 rounded mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">📖 知识讲解</p>
                  <p className="text-gray-700">{mistake.explanation}</p>
                </div>

                <div className="bg-green-50 p-4 rounded mb-6">
                  <p className="text-sm font-semibold text-green-700 mb-2">✅ 正确用法</p>
                  <p className="text-gray-700">{mistake.correct}</p>
                </div>

                <button
                  onClick={() => handleMaster(mistake.id)}
                  disabled={masteringId === mistake.id}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
                >
                  {masteringId === mistake.id ? '✨ 检测中...' : '✨ 我已掌握'}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </MainLayout>
  )
}

export default MistakesPage
