import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            🎉 尾牙抽獎神器
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-2">
            Year-end Party Lottery System
          </p>
          <p className="text-gray-500">
            企業尾牙、春酒活動專用線上抽獎系統
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-6 rounded-lg">
            <div className="text-3xl mb-3">🔐</div>
            <h3 className="font-semibold text-lg mb-2">社群帳號登入</h3>
            <p className="text-sm text-gray-600">
              支援 Google 帳號及其他社群帳號快速登入
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <div className="text-3xl mb-3">🎁</div>
            <h3 className="font-semibold text-lg mb-2">獎品管理</h3>
            <p className="text-sm text-gray-600">
              輕鬆建立抽獎專案、管理獎品與參與員工
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-semibold text-lg mb-2">員工自抽模式</h3>
            <p className="text-sm text-gray-600">
              互動式輪盤抽獎，讓員工自己轉動命運輪盤
            </p>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg">
            <div className="text-3xl mb-3">👔</div>
            <h3 className="font-semibold text-lg mb-2">長官抽獎模式</h3>
            <p className="text-sm text-gray-600">
              由長官抽出幸運員工，增添活動互動性
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/auth/signin"
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 text-center"
          >
            立即開始
          </Link>
          <Link
            href="/about"
            className="bg-white border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-50 transition-all text-center"
          >
            了解更多
          </Link>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          <p>✨ 讓您的尾牙活動更加精彩有趣 ✨</p>
        </div>
      </div>
    </div>
  );
}
