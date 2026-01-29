import { Link, useNavigate } from 'react-router-dom'

export default function TradeHistory() {
  const navigate = useNavigate()

  const trades = [
    { symbol: 'NVDA', name: 'NVIDIA Corp.', date: '2023.11.24 23:45 (EST)', type: 'SELL', typeClass: 'bg-red-500/20 text-red-400', value: '-1.20%', valueClass: 'text-red-400', ai: true, desc: '뉴스 분석: 미 상무부 반도체 수출 규제 강화 가능성 보도. 리스크 관리 모델에 의해 선제적 매도 실행.' },
    { symbol: 'AAPL', name: 'Apple Inc.', date: '2023.11.24 10:15 (EST)', type: 'BUY', typeClass: 'bg-primary/20 text-primary', value: '$192.42', valueClass: 'text-white', ai: true, desc: '뉴스 분석: 홀리데이 시즌 수요 급증 전망 및 공급망 안정화 데이터 확인. 지지선 확보 후 자동 매수.' },
    { symbol: 'TSLA', name: 'Tesla, Inc.', date: '2023.11.23 21:30 (EST)', type: 'MANUAL SELL', typeClass: 'bg-orange-500/20 text-orange-400', value: '+4.52%', valueClass: 'text-emerald-400', ai: false, desc: '사용자 직접 매도 실행. AI 권고 가격 도달 전 수동 수익 실현.' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', date: '2023.11.23 15:20 (EST)', type: 'SELL', typeClass: 'bg-red-500/20 text-red-400', value: '+2.84%', valueClass: 'text-emerald-400', ai: true, desc: '뉴스 분석: 실적 발표 후 단기 고점 징후 포착. 설정된 \'자동 익절\' 알고리즘에 의해 분할 매도 완료.' },
  ]

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-[430px] mx-auto shadow-2xl border-x border-white/5 bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between">
        <button type="button" onClick={() => navigate(-1)} className="text-white flex size-10 shrink-0 items-center justify-center cursor-pointer rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">AI 자동 매매 히스토리</h2>
      </header>

      <main className="flex-1 overflow-y-auto pb-6">
        <section className="p-4">
          <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <p className="text-[#92adc9] text-xs font-medium">자동 익절/손절 보호 누적 성과</p>
                <h3 className="text-2xl font-bold text-white mt-1">+14.2%</h3>
              </div>
              <div className="bg-primary/20 px-2 py-1 rounded text-primary text-[10px] font-bold">Live Monitoring</div>
            </div>
            <div className="h-24 w-full relative mt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100">
                <path d="M0,80 Q50,75 80,60 T140,65 T200,40 T280,45 T340,20 T400,10" fill="none" stroke="#137fec" strokeWidth="3" />
                <path className="[fill:url(#chartGrad)]" d="M0,80 Q50,75 80,60 T140,65 T200,40 T280,45 T340,20 T400,10 L400,100 L0,100 Z" style={{ fill: 'rgba(19,127,236,0.15)' }} />
                <defs><linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgba(19,127,236,0.15)" /><stop offset="100%" stopColor="rgba(19,127,236,0)" /></linearGradient></defs>
                <circle cx="400" cy="10" fill="#137fec" r="4" />
              </svg>
            </div>
            <div className="flex justify-between mt-4 border-t border-white/5 pt-3">
              <div className="text-center">
                <p className="text-[10px] text-[#92adc9]">전체 거래</p>
                <p className="text-sm font-bold text-white">128건</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] text-[#92adc9]">방어 수익</p>
                <p className="text-sm font-bold text-emerald-500">+$2,450</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] text-[#92adc9]">성공률</p>
                <p className="text-sm font-bold text-white">78.4%</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 mt-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-lg font-bold">매매 상세 기록</h3>
            <button type="button" className="bg-white/5 px-3 py-1 rounded-full text-xs text-[#92adc9] flex items-center gap-1">
              필터 <span className="material-symbols-outlined text-sm">tune</span>
            </button>
          </div>
          <div className="space-y-3">
            {trades.map((t, i) => (
              <div key={i} className={`glass-card rounded-xl p-4 flex flex-col gap-3 ${t.type === 'MANUAL SELL' ? 'border-l-2 border-l-orange-500/50' : ''}`}>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                      <span className="text-xs font-bold">{t.symbol}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{t.name}</p>
                      <p className="text-[10px] text-[#92adc9]">{t.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`${t.typeClass} text-[10px] font-bold px-2 py-0.5 rounded`}>{t.type}</span>
                    <p className={`text-sm font-bold mt-1 ${t.valueClass}`}>{t.value}</p>
                  </div>
                </div>
                <div className="bg-white/5 rounded-lg p-3 flex items-start gap-3">
                  <span className={`material-symbols-outlined text-lg ${t.ai ? 'text-primary' : 'text-orange-400'}`}>{t.ai ? 'auto_awesome' : 'person'}</span>
                  <div className="flex-1">
                    <p className="text-[11px] text-[#92adc9] leading-relaxed">{t.desc}</p>
                    {t.ai && (
                      <Link to="/report/NVDA" className="text-[11px] text-primary mt-1 inline-flex items-center gap-0.5 font-medium">
                        AI 리포트 상세보기 <span className="material-symbols-outlined text-xs">open_in_new</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="sticky bottom-0 left-0 right-0 bg-background-dark/95 backdrop-blur-xl border-t border-white/10 px-6 py-3 flex justify-between items-center pb-8">
        <Link to="/" className="flex flex-col items-center gap-1 opacity-50 text-white hover:opacity-100">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px]">대시보드</span>
        </Link>
        <span className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined">history</span>
          <span className="text-[10px] font-bold">히스토리</span>
        </span>
        <Link to="/timeline" className="flex flex-col items-center gap-1 opacity-50 text-white hover:opacity-100">
          <span className="material-symbols-outlined">monitoring</span>
          <span className="text-[10px]">시장분석</span>
        </Link>
        <Link to="/notification-settings" className="flex flex-col items-center gap-1 opacity-50 text-white hover:opacity-100">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px]">설정</span>
        </Link>
      </nav>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-background-dark rounded-b-3xl z-[100] hidden md:block" />
    </div>
  )
}
