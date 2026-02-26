'use client'

import { ArrowRight, Shield, Brain, MessageSquare, Share2, Clock, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
              🛡️
            </div>
            <span className="font-bold text-lg hidden sm:inline">防詐檢測</span>
          </div>
          <Button variant="default" className="gap-2">
            登入 <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-block mb-6">
            <span className="px-3 py-1 rounded-full text-sm bg-accent/10 text-accent border border-accent/20">
              ✨ 新推出：反應模式分析
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-balance">
            看懂自己的反應，是最好的防詐
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto text-balance">
            現在的詐騙，不再長得像詐騙。它可能隱藏在熟人的借錢請求、客服的帳戶通知、投資群組的獲利曬圖中。不是背防詐技巧，而是理解你在壓力下的第一反應。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="text-base gap-2">
              👉 立即開始測驗 <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-base">
              了解更多
            </Button>
          </div>

          {/* Duration Badge */}
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>約 2–3 分鐘完成</span>
          </div>
        </div>
      </section>

      {/* Why Take Section */}
      <section className="bg-secondary/5 border-y border-border py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">為什麼要做這份檢測？</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              很多人不是不知道風險，而是在「很急、很熟、很合理」的情境裡，做出了當下最直覺的選擇
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Scenario Cards */}
            {[
              {
                icon: MessageSquare,
                title: '熟人突然換帳號借錢',
                description: '看似合理的請求，卻藏著最大的風險'
              },
              {
                icon: AlertCircle,
                title: '客服通知帳戶異常',
                description: '緊迫感讓人直覺選擇立即行動'
              },
              {
                icon: Brain,
                title: '投資群組每天曬獲利',
                description: '集體心理讓判斷變得模糊'
              },
              {
                icon: Shield,
                title: '假政府補助要求立刻填資料',
                description: '權威感降低了戒心'
              }
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <Card key={idx} className="p-6 border-border hover:shadow-lg transition-shadow">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Test Features Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">完成後，你會知道</h2>
          <p className="text-lg text-muted-foreground">全面了解自己的防詐反應模式</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Brain className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">📌 你的防禦反應類型</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• 高防禦穩定型</p>
              <p>• 理性查證型</p>
              <p>• 觀望但易被說服型</p>
              <p>• 情緒牽動型</p>
            </div>
            <p className="text-xs text-muted-foreground mt-4 italic">沒有好壞之分，只有不同的反應習慣</p>
          </div>

          {/* Feature 2 */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-3">📌 為你整理的下一步行動</h3>
            <p className="text-sm text-muted-foreground">
              不只是提醒「要小心」，而是提供你可以採取的實際選擇
            </p>
            <div className="mt-6 p-4 bg-secondary/5 rounded-lg border border-border">
              <p className="text-sm font-medium">針對個人反應模式的專屬建議</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
              <Share2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-3">📌 可分享的結果連結</h3>
            <p className="text-sm text-muted-foreground">
              將結果分享給家人或朋友，一起討論彼此的反應差異
            </p>
            <div className="mt-6 p-3 bg-secondary/5 rounded-lg border border-border">
              <p className="text-xs text-muted-foreground">💡 與家人討論，提升防詐覺察</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-secondary/5 border-y border-border py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">測驗方式</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                number: '1️⃣',
                title: '10 題生活情境題',
                description: '每題請選出你「最可能的第一反應」'
              },
              {
                number: '2️⃣',
                title: '系統整理你的主要防禦類型',
                description: '深入分析你的反應模式和特徵'
              },
              {
                number: '3️⃣',
                title: '查看結果與下一步建議',
                description: '獲得針對性的防詐策略與行動方案'
              }
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl mb-4">{step.number}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is It For Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">這份測驗適合誰？</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {[
            '想了解自己是否容易被話術影響',
            '想和家人一起做防詐覺察',
            '想提升自己的判斷節奏',
            '想在真正遇到狀況前，先理解自己'
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 p-4 rounded-lg bg-secondary/5 border border-border">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-sm sm:text-base">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 border-y border-border py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            看懂自己的反應，比背更多防詐技巧更重要
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            詐騙會不斷變化，但理解自己的反應模式，是你可以帶著走的防禦力。
          </p>
          <Button size="lg" className="text-base gap-2 mb-4">
            👉 開始測驗 <ArrowRight className="w-5 h-5" />
          </Button>
          <p className="text-sm text-muted-foreground">只需 2–3 分鐘</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">關於</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">關於我們</a></li>
                <li><a href="#" className="hover:text-foreground transition">聯絡我們</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">資源</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">防詐指南</a></li>
                <li><a href="#" className="hover:text-foreground transition">常見問題</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">政策</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">隱私政策</a></li>
                <li><a href="#" className="hover:text-foregroup transition">使用條款</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">關注我們</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Facebook</a></li>
                <li><a href="#" className="hover:text-foreground transition">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8">
            <p className="text-center text-sm text-muted-foreground">
              © 2024 詐騙防禦能力檢測。保護自己，從了解自己開始。
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
