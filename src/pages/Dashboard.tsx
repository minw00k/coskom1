import { Link } from 'react-router-dom'

export default function Dashboard() {
  const watchlist = [
    { symbol: 'AAPL', price: '$189.43', change: '+1.2%', positive: true },
    { symbol: 'TSLA', price: '$175.22', change: '-2.4%', positive: false },
    { symbol: 'NVDA', price: '$942.10', change: '-4.1%', positive: false },
  ]

  return (
    <div className="font-display text-white pb-28 min-h-screen" style={{ background: 'radial-gradient(circle at top left, #0d1b33, #060910)' }}>
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#060910]/80 border-b border-white/10">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/40">
              <span className="material-symbols-outlined text-primary text-2xl">monitoring</span>
            </div>
            <h1 className="text-lg font-extrabold tracking-tight">통합 투자 대시보드</h1>
          </div>
          <div className="flex gap-2">
            <button type="button" className="size-10 flex items-center justify-center rounded-full glass-card">
              <span className="material-symbols-outlined text-xl">notifications</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6">
        <div className="flex items-center gap-2 px-1">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff9d] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff9d]" />
          </div>
          <p className="text-[10px] font-bold text-[#00ff9d] uppercase tracking-[0.2em]">24H AI Live Monitoring</p>
        </div>

        <section>
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden shadow-[0_0_20px_rgba(19,127,236,0.25)]">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-6xl">account_balance_wallet</span>
            </div>
            <p className="text-sm font-medium text-gray-400 mb-1">총 자산 수익률</p>
            <div className="flex items-end gap-3 mb-4">
              <h2 className="text-4xl font-extrabold">+18.42%</h2>
              <span className="text-[#00ff9d] text-sm font-bold mb-1.5">▲ 1,240,000원</span>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">총 매수 금액</p>
                <p className="text-sm font-bold">₩42,500,000</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">평가 손익</p>
                <p className="text-sm font-bold text-[#00ff9d]">+₩7,830,000</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-lg font-bold">AI Night Insight</h3>
            <span className="text-[10px] text-gray-400">06:30 AM 기준</span>
          </div>
          <div className="space-y-3">
            <div className="glass-card rounded-xl p-4 border-l-4 border-l-[#00ff9d] shadow-[0_0_15px_rgba(0,255,157,0.15)]">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#00ff9d] text-lg">bolt</span>
                  <span className="text-xs font-bold text-[#00ff9d] uppercase tracking-wider">Auto-Buy Suggestion</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#00ff9d]/10 text-[#00ff9d] font-bold">Breakout</span>
              </div>
              <p className="text-sm text-gray-200 leading-relaxed">
                상승 저항선을 돌파한 신호가 포착되었습니다. <span className="text-[#00ff9d] font-bold">자동 매수 전략</span> 실행 대기 중입니다.
              </p>
            </div>
            <div className="glass-card rounded-xl p-4 border-l-4 border-l-[#ff3b3b] shadow-[0_0_15px_rgba(255,59,59,0.15)]">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ff3b3b] text-lg">warning</span>
                  <span className="text-xs font-bold text-[#ff3b3b] uppercase tracking-wider">Auto-Sell Alert</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ff3b3b]/10 text-[#ff3b3b] font-bold">Price Drop</span>
              </div>
              <p className="text-sm text-gray-200 leading-relaxed">
                주요 지지선 이탈로 인한 급락 위험이 분석되었습니다. 리스크 관리를 위한 <span className="text-[#ff3b3b] font-bold">자동 매도</span>를 검토하세요.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-lg font-bold">My Watchlist</h3>
            <Link to="/timeline" className="text-primary text-xs font-bold">모두 보기</Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {watchlist.map((item) => (
              <div key={item.symbol} className="min-w-[160px] glass-card p-4 rounded-2xl flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">{item.symbol}</p>
                    <p className="text-lg font-bold">{item.price}</p>
                    <p className={`text-[10px] font-bold ${item.positive ? 'text-[#00ff9d]' : 'text-[#ff3b3b]'}`}>{item.change}</p>
                  </div>
                </div>
                <Link to={`/report/${item.symbol}`} className="w-full py-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-lg text-[10px] font-extrabold text-primary flex items-center justify-center gap-1 transition-all">
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                  AI Quick 분석
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-lg font-bold">보유 종목</h3>
            <span className="text-xs text-gray-400">총 3건</span>
          </div>
          <div className="space-y-3">
            <Link to="/report/SAMS" className="glass-card p-4 rounded-xl flex items-center justify-between block">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <span className="text-[10px] font-black text-blue-400">SAMS</span>
                </div>
                <div>
                  <p className="text-sm font-bold">삼성전자</p>
                  <p className="text-[11px] text-gray-400">15주 보유</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">78,200원</p>
                <p className="text-[11px] font-bold text-[#00ff9d]">+0.8%</p>
              </div>
            </Link>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 max-w-md mx-auto p-4 pt-0">
        <div className="glass-card rounded-2xl flex items-center justify-between px-6 py-3 border-white/20 shadow-2xl">
          <Link to="/" className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined fill-1">home</span>
            <span className="text-[10px] font-bold">홈</span>
          </Link>
          <Link to="/report/NVDA" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-[10px] font-bold">리포트</span>
          </Link>
          <Link to="/notification-settings" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
            <span className="material-symbols-outlined">settings_suggest</span>
            <span className="text-[10px] font-bold">전략설정</span>
          </Link>
          <Link to="/stock-risk" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
            <span className="material-symbols-outlined">more_horiz</span>
            <span className="text-[10px] font-bold">더보기</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
