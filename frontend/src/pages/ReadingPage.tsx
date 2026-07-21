import { useEffect, useState } from 'react'
import MainLayout from '../layouts/MainLayout'
import { bookService, readingService } from '../services/api'

const ReadingPage = () => {
  const [books, setBooks] = useState<any[]>([])
  const [selectedBook, setSelectedBook] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [readingTime, setReadingTime] = useState(0)
  const [comprehensionScore, setComprehensionScore] = useState(0)

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await bookService.getBooks()
        setBooks(res.data.books || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchBooks()
  }, [])

  const handleStartReading = async (book: any) => {
    try {
      setSelectedBook(book)
      await readingService.startReading(book.id)
    } catch (err) {
      console.error(err)
    }
  }

  const handleCompleteReading = async () => {
    try {
      await readingService.completeReading(selectedBook.id, {
        timeSpent: readingTime,
        comprehensionScore,
        newWordsLearned: [],
      })
      alert('✅ 阅读完成！')
      setSelectedBook(null)
      setReadingTime(0)
      setComprehensionScore(0)
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <MainLayout><div className="text-center py-20">加载中...</div></MainLayout>

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-900 mb-8">📖 分级阅读</h1>
        
        {!selectedBook ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.length === 0 ? (
              <p className="text-gray-500 col-span-3 text-center py-10">暂无书籍</p>
            ) : (
              books.map((book) => (
                <div key={book.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-bold text-blue-900 mb-2">{book.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">✍️ {book.author}</p>
                  <p className="text-gray-500 text-xs mb-4">📚 {book.category} | 难度: {book.difficultyScore}/10</p>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{book.summary}</p>
                  <button
                    onClick={() => handleStartReading(book)}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition"
                  >
                    开始阅读
                  </button>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">{selectedBook.title}</h2>
            <div className="bg-gray-50 p-6 rounded-lg mb-6 h-64 overflow-y-auto border border-gray-200">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{selectedBook.content}</p>
            </div>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">阅读时间（分钟）</label>
                <input
                  type="number"
                  value={readingTime}
                  onChange={(e) => setReadingTime(Number(e.target.value))}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">理解程度（0-100）</label>
                <input
                  type="range"
                  value={comprehensionScore}
                  onChange={(e) => setComprehensionScore(Number(e.target.value))}
                  className="w-full"
                  min="0"
                  max="100"
                />
                <p className="text-right text-sm text-gray-500 mt-1">{comprehensionScore}%</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setSelectedBook(null)}
                className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-400 transition"
              >
                返回列表
              </button>
              <button
                onClick={handleCompleteReading}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition"
              >
                完成阅读 ✅
              </button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}

export default ReadingPage
