import { useState } from 'react'
import MainLayout from '../layouts/MainLayout'

const OralPage = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [recordedAudio, setRecordedAudio] = useState<Blob | null>(null)
  const [score, setScore] = useState<any>(null)
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null)

  const oralTopics = [
    '你最喜欢的书是什么？为什么？',
    '请描述一个你最难忘的学校活动',
    '你对未来的梦想是什么？',
    '请讲述一个有趣的家庭故事',
    '你如何度过周末？',
  ]

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      const chunks: BlobPart[] = []

      recorder.ondataavailable = (e) => chunks.push(e.data)
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' })
        setRecordedAudio(blob)
      }

      recorder.start()
      setMediaRecorder(recorder)
      setIsRecording(true)
    } catch (err) {
      alert('无法访问麦克风')
    }
  }

  const handleStopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop()
      setIsRecording(false)
      // 模拟评分
      setTimeout(() => {
        setScore({
          pronunciationScore: 82,
          fluencyScore: 78,
          expressionScore: 80,
          overallScore: 80,
          feedback: '发音清晰，流利度不错！建议加强词汇使用。',
        })
      }, 2000)
    }
  }

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-900 mb-8">🗣️ 口语训练</h1>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">📢 今天的话题</h3>
            <p className="text-gray-700 text-lg">{oralTopics[Math.floor(Math.random() * oralTopics.length)]}</p>
          </div>

          <div className="flex flex-col items-center gap-6 mb-8">
            {!score ? (
              <>
                <p className="text-gray-600 text-center">
                  {isRecording ? '🔴 正在录音...' : '准备好了？点击下方按钮开始录音'}
                </p>
                {isRecording ? (
                  <button
                    onClick={handleStopRecording}
                    className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-lg transition"
                  >
                    ⏹️ 停止录音
                  </button>
                ) : (
                  <button
                    onClick={handleStartRecording}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-lg transition"
                  >
                    🎤 开始录音
                  </button>
                )}
              </>
            ) : (
              <div className="w-full">
                <div className="grid grid-cols-4 gap-4 mb-8">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-red-600">{score.pronunciationScore}</p>
                    <p className="text-sm text-gray-600">发音准确度</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">{score.fluencyScore}</p>
                    <p className="text-sm text-gray-600">流利度</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-purple-600">{score.expressionScore}</p>
                    <p className="text-sm text-gray-600">表达自然度</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-600">{score.overallScore}</p>
                    <p className="text-sm text-gray-600">总体评分</p>
                  </div>
                </div>

                <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                  <h3 className="font-semibold text-green-900 mb-2">💬 评价</h3>
                  <p className="text-gray-700">{score.feedback}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default OralPage
