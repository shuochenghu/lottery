import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-500 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <Link
            href="/"
            className="inline-flex items-center text-purple-600 hover:text-purple-700 mb-6"
          >
            ← 返回首頁
          </Link>

          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            關於尾牙抽獎神器
          </h1>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                🎉 產品介紹
              </h2>
              <p className="text-gray-600 leading-relaxed">
                尾牙抽獎神器是一個專為企業尾牙或春酒活動設計的線上抽獎系統。
                透過簡單的操作介面，讓您能快速建立抽獎專案、管理獎品與參與員工，
                並在活動現場提供多種互動抽獎模式，為活動增添更多樂趣與驚喜。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                ✨ 主要功能
              </h2>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>
                    <strong>Google 帳號登入：</strong>
                    支援 Google 帳號及其他社群帳號快速登入，無需額外註冊
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>
                    <strong>專案管理：</strong>
                    建立多個抽獎專案，每個專案可獨立管理獎品和參與員工
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>
                    <strong>獎品管理：</strong>
                    新增、編輯、刪除獎品資訊，支援設定獎品數量和圖片
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>
                    <strong>員工管理：</strong>
                    批次匯入或手動新增參與員工資料
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>
                    <strong>員工自抽模式：</strong>
                    提供互動式輪盤抽獎，讓員工自己轉動命運輪盤
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>
                    <strong>長官抽獎模式：</strong>
                    由長官或主持人抽出幸運員工，增添活動互動性
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>
                    <strong>重抽功能：</strong>
                    支援重新抽獎，確保抽獎過程的公平與彈性
                  </span>
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                🚀 使用流程
              </h2>
              <ol className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="font-bold text-purple-600 mr-3">1.</span>
                  <span>使用 Google 帳號登入系統</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-purple-600 mr-3">2.</span>
                  <span>建立新的抽獎專案</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-purple-600 mr-3">3.</span>
                  <span>新增獎品資訊（名稱、數量、圖片等）</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-purple-600 mr-3">4.</span>
                  <span>匯入或新增參與員工名單</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-purple-600 mr-3">5.</span>
                  <span>選擇抽獎模式（員工自抽或長官抽獎）</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-purple-600 mr-3">6.</span>
                  <span>開始抽獎，記錄中獎結果</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-purple-600 mr-3">7.</span>
                  <span>如需重抽，可使用重抽功能</span>
                </li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                💡 技術特色
              </h2>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>採用 Next.js 框架，提供快速流暢的使用體驗</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>響應式設計，支援桌面和行動裝置</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>即時抽獎動畫，增加活動趣味性</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>資料持久化儲存，確保抽獎記錄完整保存</span>
                </li>
              </ul>
            </section>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200 text-center">
            <Link
              href="/auth/signin"
              className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all"
            >
              立即開始使用
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
