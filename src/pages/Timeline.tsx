import { Link, useNavigate } from 'react-router-dom'

export default function Timeline() {
  const navigate = useNavigate()

  const items = [
    { time: '오늘 오전 07:30', title: '밤사이 뉴욕 증시 요약', primary: true, content: '연준의 금리 동결 시그널과 기술주 중심의 강력한 매수세가 유입되며 나스닥이 신고가를 경신했습니다. 보유 종목 중 NVDA의 영향이 가장 큽니다.' },
    { time: '오전 04:15 • Reuters', sentiment: 'Positive', title: '차세대 AI 가속기 공급 계약 체결 발표', ticker: 'NVDA', quote: '빅테크 기업들과의 대규모 공급 계약이 가시화되며 향후 분기 실적 추정치가 15% 상향 조정되었습니다.' },
    { time: '오전 02:40 • Bloomberg', sentiment: 'Negative', title: '미국 내 주요 공장 가동 중단 우려', ticker: 'TSLA', quote: '공급망 차질로 인한 일시적 생산 감소가 예상됩니다. 단기적인 주가 변동성 확대에 유의가 필요합니다.' },
    { time: '오전 01:20 • CNBC', sentiment: 'Positive', title: '클라우드 서비스 구독료 인상안 발표', ticker: 'MSFT', quote: '구독 경제 모델의 수익성 개선 기대감이 반영되며 기관 매수세가 유입되었습니다.' },
  ]

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-[430px] mx-auto shadow-2xl border-x border-white/5 bg-background-dark">
      <header className="sticky top-0 z-50 flex items-center bg-background-dark/80 backdrop-blur-xl p-4 border-b border-white/5">
        <button type="button" onClick={() => navigate(-1)} className="flex size-10 items-center justify-center cursor-pointer rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <div className="flex-1 text-center pr-10">
          <h1 className="text-lg font-bold tracking-tight">글로벌 야간 이슈 타임라인</h1>
          <p className="text-[10px] text-[#92adc9] uppercase tracking-widest">24H AI Market Analysis</p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto relative px-4 pt-6 pb-20">
        <div className="timeline-line" />
        <div className="space-y-8">
          {items.map((item, i) => (
            <div key={i} className="relative pl-10">
              {item.primary ? (
                <div className="absolute left-[13px] top-1.5 size-3.5 rounded-full bg-primary ring-4 ring-primary/20 z-10" />
              ) : (
                <div className="absolute left-[15px] top-1.5 size-2.5 rounded-full bg-white/30 z-10" />
              )}
              <div className="mb-2">
                <span className={`text-xs font-bold ${item.primary ? 'text-primary' : 'text-white/50'} font-medium`}>{item.time}</span>
                {!item.primary && item.sentiment && (
                  <span className={`ml-2 px-2 py-0.5 rounded text-[10px] font-bold border ${item.sentiment === 'Positive' ? 'bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/20 shadow-[0_0_10px_rgba(0,255,136,0.2)]' : 'bg-[#ff3b3b]/10 text-[#ff3b3b] border-[#ff3b3b]/20 shadow-[0_0_10px_rgba(255,59,59,0.2)]'}`}>
                    {item.sentiment}
                  </span>
                )}
                {item.primary && <h2 className="text-xl font-bold">{item.title}</h2>}
              </div>
              <div className="glass-card rounded-2xl p-4 flex flex-col gap-3">
                {!item.primary && (
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-[15px] leading-tight flex-1 pr-4">{item.title}</h3>
                    <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-[#92adc9] border border-white/10">{item.ticker}</span>
                  </div>
                )}
                {item.primary ? (
                  <p className="text-sm text-[#92adc9] leading-relaxed">
                    연준의 금리 동결 시그널과 기술주 중심의 강력한 매수세가 유입되며 나스닥이 신고가를 경신했습니다. 보유 종목 중 <span className="text-white font-semibold">NVDA</span>의 영향이 가장 큽니다.
                  </p>
                ) : (
                  <div className="flex gap-2 items-start bg-white/5 p-3 rounded-xl">
                    <span className="material-symbols-outlined text-primary text-sm mt-0.5">smart_toy</span>
                    <p className="text-xs text-[#92adc9] leading-normal italic">&quot;{item.quote}&quot;</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-background-dark/90 backdrop-blur-xl border-t border-white/5 flex gap-3">
        <button type="button" className="flex-1 h-14 bg-white/5 border border-white/10 text-white font-bold rounded-2xl flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">refresh</span>
          <span>업데이트</span>
        </button>
        <Link to="/risk-simulation" className="flex-[2] h-14 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
          <span>내 포트폴리오 영향 분석</span>
          <span className="material-symbols-outlined">trending_up</span>
        </Link>
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-[60]" />
    </div>
  )
}
