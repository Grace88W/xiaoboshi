import { useState } from 'react'
import MainLayout from '../layouts/MainLayout'
import { compositionService } from '../services/api'

const CompositionPage = () => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [feedback, setFeedback] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) {
      alert('请输入作文内容')
      return
    }

    setLoading(true)
    try {
      const res = await compositionService.submit(content, title)
      setSubmitted(true)
      // 模拟AI反馈
      const wordCount = content.length
      setFeedback({
        id: res.data.id,
        overallScore: 75 + Math.random() * 20,
        structureScore: 78,
        vocabularyScore: 72,
        expressionScore: 75,
        logicScore: 76,
        improvements: ['可以使用更多书面词汇', '段落结构可以更清晰', '加强过渡句的使用'],
        betterExample: '这样会更好："我认为这是一个重要的问题"而不是"这个事情很重要"',
      })
    } catch (err) {
      console.error(err)
      alert('提交失败')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setTitle('')
    setContent('')
    setFeedback(null)
    setSubmitted(false)
  }

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-900 mb-8">✍️ AI 作文批改</h1>

        {!submitted ? (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">作文题目（可选）</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="例如：我的周末"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">作文内容</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="请输入你的作文..."
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 outline-none h-64 resize-none"
                />
                <p className="text-right text-xs text-gray-500 mt-2">字数: {content.length}</p>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
                >
                  {loading ? '🤖 AI 批改中...' : '🤖 提交批改'}
                </button>
              </div>
            </form>
          </div>
        ) : feedback ? (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="grid grid-cols-5 gap-4 mb-8">
                <div className="text-center">
                  <p className="text-3xl font-bold text-red-600">{Math.round(feedback.overallScore)}</p>
                  <p className="text-sm text-gray-600">总体评分</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">{feedback.structureScore}</p>
                  <p className="text-sm text-gray-600">结构</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">{feedback.vocabularyScore}</p>
                  <p className="text-sm text-gray-600">词汇</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-600">{feedback.expressionScore}</p>
                  <p className="text-sm text-gray-600">表达</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-yellow-600">{feedback.logicScore}</p>
                  <p className="text-sm text-gray-600">逻辑</p>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded mb-6">
                <h3 className="font-semibold text-blue-900 mb-2">💡 改进建议</h3>
                <ul className="space-y-2">
                  {feedback.improvements.map((imp: string, i: number) => (
                    <li key={i} className="text-gray-700 flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      {imp}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                <h3 className="font-semibold text-green-900 mb-2">✨ 更高分示例</h3>
                <p className="text-gray-700">{feedback.betterExample}</p>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition"
            >
              📝 写新的作文
            </button>
          </div>
        ) : null}
      </div>
    </MainLayout>
  )
}

export default CompositionPage
