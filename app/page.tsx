'use client'

import {
  ArrowRight,
  Shield,
  Brain,
  MessageSquare,
  Share2,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const sectionPad =
  'py-20 sm:py-24 scroll-mt-4 md:scroll-mt-6'
const sectionInner = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'
const ctaButtonClass =
  'min-h-11 px-6 sm:px-8 text-base gap-2 w-full max-w-sm sm:w-auto sm:max-w-none'

const outcomeHighlightCardClass =
  'mt-6 rounded-xl border border-border bg-card p-5 sm:p-6 text-left w-full shadow-sm'

const familyFinFeatureCardClass =
  'group flex h-full flex-col rounded-2xl border border-[#ebe4dc] bg-card p-6 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:border-border'

function FamilyFinFeatureCard({
  href,
  title,
  description,
}: {
  href: string
  title: string
  description: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title}（另開新視窗）`}
      className={familyFinFeatureCardClass}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug text-foreground">
          {title}
        </h3>
        <ExternalLink
          className="h-4 w-4 shrink-0 text-muted-foreground opacity-80 transition-opacity group-hover:opacity-100"
          aria-hidden
        />
      </div>
      <p className="mb-6 flex-1 text-sm leading-[1.65] text-muted-foreground">
        {description}
      </p>
      <p className="text-xs text-muted-foreground/80">另開新視窗</p>
    </a>
  )
}

export default function Home() {
  return (
    <>
      <main
        id="page-main"
        className="min-h-screen bg-background text-foreground pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-0"
      >
        {/* Hero — 價值／主 CTA */}
        <section
          className={`${sectionInner} py-16 sm:py-24 lg:py-28`}
          aria-labelledby="hero-heading"
        >
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-block mb-6">
              <span className="px-3 py-1.5 rounded-full text-sm bg-muted/60 text-foreground/90 border border-border">
                ✨ 新推出：反應模式分析
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight text-balance text-foreground"
            >
              看懂自己的反應，是最好的防詐
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-[1.65] max-w-prose mx-auto text-pretty">
              現在的詐騙，不再長得像詐騙。它可能隱藏在熟人的借錢請求、客服的帳戶通知、投資群組的獲利曬圖中。不是背防詐技巧，而是理解你在壓力下的第一反應。
            </p>

            <div
              id="quiz-start"
              className="flex flex-col items-center gap-6 mb-10"
            >
              <Button size="lg" className={ctaButtonClass}>
                👉 立即開始測驗 <ArrowRight className="w-5 h-5 shrink-0" />
              </Button>
              <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4 shrink-0" aria-hidden />
                <span>約 2–3 分鐘完成</span>
              </p>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm py-2 min-h-11 md:min-h-0"
              >
                往下瀏覽
                <span className="sr-only">，前往測驗方式說明</span>
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* 問題共鳴 */}
        <section
          className={`bg-secondary/5 border-y border-border ${sectionPad}`}
          aria-labelledby="why-heading"
        >
          <div className={sectionInner}>
            <div className="text-center mb-12 sm:mb-14 max-w-2xl mx-auto">
              <h2
                id="why-heading"
                className="text-3xl sm:text-4xl font-bold mb-4 text-foreground tracking-tight"
              >
                為什麼要做這份檢測？
              </h2>
              <p className="text-lg text-muted-foreground leading-[1.65] text-pretty">
                很多人不是不知道風險，而是在「很急、很熟、很合理」的情境裡，做出了當下最直覺的選擇
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {[
                {
                  icon: MessageSquare,
                  title: '熟人突然換帳號借錢',
                  description: '看似合理的請求，卻藏著最大的風險',
                },
                {
                  icon: AlertCircle,
                  title: '客服通知帳戶異常',
                  description: '緊迫感讓人直覺選擇立即行動',
                },
                {
                  icon: Brain,
                  title: '投資群組每天曬獲利',
                  description: '集體心理讓判斷變得模糊',
                },
                {
                  icon: Shield,
                  title: '假政府補助要求立刻填資料',
                  description: '權威感降低了戒心',
                },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <Card
                    key={idx}
                    className="p-6 sm:p-7 border-border hover:shadow-md transition-shadow"
                  >
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-primary" aria-hidden />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-2 text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground leading-[1.65]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* 如何運作 */}
        <section
          id="how-it-works"
          className={sectionPad}
          aria-labelledby="how-heading"
        >
          <div className={sectionInner}>
            <div className="text-center mb-12 sm:mb-14">
              <h2
                id="how-heading"
                className="text-3xl sm:text-4xl font-bold mb-2 text-foreground tracking-tight"
              >
                測驗方式
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              {[
                {
                  number: '1️⃣',
                  title: '10 題生活情境題',
                  description: '每題請選出你「最可能的第一反應」',
                },
                {
                  number: '2️⃣',
                  title: '系統整理你的主要防禦類型',
                  description: '深入分析你的反應模式和特徵',
                },
                {
                  number: '3️⃣',
                  title: '查看結果與下一步建議',
                  description: '獲得針對性的防詐策略與行動方案',
                },
              ].map((step, idx) => (
                <div key={idx} className="text-center max-w-md mx-auto">
                  <div className="text-4xl mb-4" aria-hidden>
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-[1.65] text-base">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 會得到什麼 */}
        <section
          id="what-you-get"
          className={`bg-secondary/5 border-y border-border ${sectionPad}`}
          aria-labelledby="outcomes-heading"
        >
          <div className={sectionInner}>
            <div className="text-center mb-12 sm:mb-14 max-w-2xl mx-auto">
              <h2
                id="outcomes-heading"
                className="text-3xl sm:text-4xl font-bold mb-4 text-foreground tracking-tight"
              >
                完成後，你會知道
              </h2>
              <p className="text-lg text-muted-foreground leading-[1.65] text-pretty">
                全面了解自己的防詐反應模式
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
              <div className="max-w-sm mx-auto md:max-w-none text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Brain className="w-8 h-8 text-primary" aria-hidden />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  📌 你的防禦反應類型
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-[1.65] mb-0">
                  依你的作答，報告會歸納你的主要防禦反應類型，常見分類包含：
                </p>
                <div className={outcomeHighlightCardClass}>
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-muted-foreground leading-[1.65] marker:text-muted-foreground/80">
                    <li>高防禦穩定型</li>
                    <li>理性查證型</li>
                    <li>觀望但易被說服型</li>
                    <li>情緒牽動型</li>
                  </ul>
                  <p className="mt-4 pt-4 border-t border-border text-xs sm:text-sm text-muted-foreground leading-[1.65]">
                    沒有好壞之分，只有不同的反應習慣
                  </p>
                </div>
              </div>

              <div className="max-w-sm mx-auto md:max-w-none text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-primary" aria-hidden />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  📌 為你整理的下一步行動
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-[1.65] mb-0">
                  不只是提醒「要小心」，而是提供你可以採取的實際選擇
                </p>
                <div className={outcomeHighlightCardClass}>
                  <p className="text-sm font-medium text-foreground leading-[1.65]">
                    針對個人反應模式的專屬建議
                  </p>
                </div>
              </div>

              <div className="max-w-sm mx-auto md:max-w-none text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Share2 className="w-8 h-8 text-primary" aria-hidden />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  📌 可分享的結果連結
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-[1.65] mb-0">
                  將結果分享給家人或朋友，一起討論彼此的反應差異
                </p>
                <div className={outcomeHighlightCardClass}>
                  <p className="text-sm font-medium text-foreground leading-[1.65]">
                    與家人討論，提升防詐覺察
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 誰適合 */}
        <section
          id="who-its-for"
          className={sectionPad}
          aria-labelledby="audience-heading"
        >
          <div className={sectionInner}>
            <div className="text-center mb-12 sm:mb-14">
              <h2
                id="audience-heading"
                className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight"
              >
                這份測驗適合誰？
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {[
                '想了解自己是否容易被話術影響',
                '想和家人一起做防詐覺察',
                '想提升自己的判斷節奏',
                '想在真正遇到狀況前，先理解自己',
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 sm:p-5 rounded-lg bg-secondary/5 border border-border min-h-[3rem]"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-primary flex-shrink-0"
                    aria-hidden
                  />
                  <span className="text-sm sm:text-base leading-[1.65]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 好理家：更多檢測與工具 */}
        <section
          id="family-fin-more"
          className={`${sectionPad} bg-[#FFF9F5] dark:bg-secondary/10`}
          aria-labelledby="family-fin-heading"
        >
          <div className={sectionInner}>
            <div className="mb-12 sm:mb-14 max-w-2xl mx-auto text-center">
              <h2
                id="family-fin-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
              >
                你還可以使用的這些功能
              </h2>
            </div>

            <div className="space-y-12 sm:space-y-14">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-5">
                  檢測
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-3xl">
                  <FamilyFinFeatureCard
                    href="https://www.familyfinhealth.com/financial-resilience"
                    title="財務韌性檢測"
                    description="線上完成檢測，了解面對財務變動時的承受與回復能力"
                  />
                  <FamilyFinFeatureCard
                    href="https://www.familyfinhealth.com/financial-anxiety"
                    title="財務焦慮檢測"
                    description="線上完成檢測，認識自己對金錢與財務情緒的反應"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-5">
                  工具使用
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  <FamilyFinFeatureCard
                    href="https://www.familyfinhealth.com/personal-center?tab=overview"
                    title="個人中心"
                    description="查看在好理家在檢測的歷史進度與紀錄"
                  />
                  <FamilyFinFeatureCard
                    href="https://www.familyfinhealth.com/toolbox/financial-calculator/basic-accounting-preview"
                    title="財務生活記帳助理"
                    description="透過實際記帳，了解實際財務狀況"
                  />
                  <FamilyFinFeatureCard
                    href="https://www.familyfinhealth.com/financial-planning"
                    title="夢想達成財務管理"
                    description="訂定自我財務目標"
                  />
                  <FamilyFinFeatureCard
                    href="https://www.familyfinhealth.com/toolbox/financial-calculator"
                    title="財務試算模擬器"
                    description="不清楚的財務數字直接試算"
                  />
                  <FamilyFinFeatureCard
                    href="https://www.familyfinhealth.com/ask-ivy"
                    title="問問AI"
                    description="直接詢問財務相關問題"
                  />
                  <FamilyFinFeatureCard
                    href="https://www.familyfinhealth.com/knowledge-base"
                    title="知識庫"
                    description="快速查找知識與經驗"
                  />
                  <FamilyFinFeatureCard
                    href="https://www.familyfinhealth.com/online-consultation"
                    title="免費個人線上財務諮詢"
                    description="可以免費在線上與財務健康諮詢師討論"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 主 CTA 收尾 */}
        <section
          id="final-cta"
          className="bg-gradient-to-r from-primary/10 to-accent/10 border-y border-border py-20 sm:py-24 scroll-mt-4 md:scroll-mt-6"
          aria-labelledby="final-heading"
        >
          <div className={`${sectionInner} text-center max-w-2xl`}>
            <h2
              id="final-heading"
              className="text-3xl sm:text-4xl font-bold mb-4 text-balance text-foreground tracking-tight"
            >
              看懂自己的反應，比背更多防詐技巧更重要
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-[1.65] text-pretty">
              詐騙會不斷變化，但理解自己的反應模式，是你可以帶著走的防禦力。
            </p>
            <Button size="lg" className={`${ctaButtonClass} mx-auto`}>
              👉 立即開始測驗 <ArrowRight className="w-5 h-5 shrink-0" />
            </Button>
            <p className="text-sm text-muted-foreground mt-4 leading-[1.65]">
              只需 2–3 分鐘
            </p>
          </div>
        </section>
      </main>

      {/* 手機固定主路徑：與首屏同一主行動 */}
      <nav
        aria-label="開始檢測"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur-sm supports-[backdrop-filter]:bg-card/80 md:hidden px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <Button size="lg" className={`${ctaButtonClass} w-full max-w-none shadow-sm`} asChild>
          <a href="#quiz-start">
            👉 立即開始測驗
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden />
          </a>
        </Button>
      </nav>
    </>
  )
}
