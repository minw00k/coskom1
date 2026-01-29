import { Link, useNavigate } from 'react-router-dom'

export default function RiskSimulation() {
  const navigate = useNavigate()

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-[430px] mx-auto shadow-2xl border-x border-white/5 bg-[#050a12]">
      <header className="sticky top-0 z-50 flex items-center bg-[#050a12]/80 backdrop-blur-xl p-4 pb-4 justify-between border-b border-white/5">
        <button type="button" onClick={() => navigate(-1)} className="flex size-10 items-center justify-center cursor-pointer rounded-full hover:bg-white/5">
          <span className="material-symbols-outlined text-white text-2xl">arrow_back_ios_new</span>
        </button>
        <h1 className="text-white text-lg font-bold tracking-tight flex-1 text-center pr-10">리스크 시뮬레이션</h1>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        <section className="p-6">
          <div className="relative flex flex-col items-center justify-center p-8 rounded-[2.5rem] glass-card overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00f2ff]/10 via-transparent to-[#7000ff]/10 opacity-50" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="none" r="45" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                  <circle cx="50" cy="50" fill="none" r="45" stroke="url(#paint0_linear)" strokeDasharray="210 283" strokeLinecap="round" strokeWidth="8" />
                  <defs>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear" x1="0" x2="100" y1="0" y2="100">
                      <stop stopColor="#00f2ff" />
                      <stop offset="1" stopColor="#7000ff" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-white">74</span>
                  <span className="text-[10px] uppercase tracking-widest text-[#00f2ff] font-bold">Safety Score</span>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/60 font-medium">현재 포트폴리오 상태: <span className="text-[#00ff9d]">안정적</span></p>
            </div>
          </div>
        </section>

        <section className="px-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white text-lg font-bold">What-if 시나리오</h2>
            <span className="text-xs text-[#00f2ff] font-semibold">AI 예측 모델 v2.4</span>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-white/10 to-transparent hover:from-[#00f2ff]/50 hover:to-[#7000ff]/50 transition-all duration-500">
              <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400">
                      <span className="material-symbols-outlined">trending_up</span>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-sm">미 금리 0.5%p 인상</h3>
                      <p className="text-white/40 text-[11px]">Macro Event Simulation</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-red-400 font-bold text-sm">-4.2%</p>
                    <p className="text-[10px] text-white/30 uppercase">Expected</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-[11px] text-white/60">
                    <span>NVDA</span>
                    <span className="text-red-400">-6.8%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 w-[68%]" />
                  </div>
                  <div className="flex justify-between text-[11px] text-white/60">
                    <span>AAPL</span>
                    <span className="text-red-400">-3.1%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 w-[31%]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-white/10 to-transparent">
              <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400">
                      <span className="material-symbols-outlined">oil_barrel</span>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-sm">유가 폭등 ($100 돌파)</h3>
                      <p className="text-white/40 text-[11px]">Commodity Spike</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[#00ff9d] font-bold text-sm">+1.8%</p>
                    <p className="text-[10px] text-white/30 uppercase">Expected</p>
                  </div>
                </div>
                <p className="text-[11px] text-white/50 leading-relaxed">정유주 및 에너지 섹터 비중으로 인해 포트폴리오 방어력이 높습니다.</p>
              </div>
            </div>
            <div className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-white/10 to-transparent">
              <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00f2ff]/20 flex items-center justify-center text-[#00f2ff]">
                      <span className="material-symbols-outlined">psychology</span>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-sm">AI 반도체 수요 폭증</h3>
                      <p className="text-white/40 text-[11px]">Industry Specific</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[#00f2ff] font-bold text-sm">+12.5%</p>
                    <p className="text-[10px] text-white/30 uppercase">Expected</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="p-6">
          <div className="rounded-2xl bg-gradient-to-br from-[#7000ff]/20 to-[#00f2ff]/10 border border-white/10 p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-[#00f2ff] text-xl">auto_awesome</span>
              <h4 className="text-sm font-bold text-white">AI 리스크 진단</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed mb-4">
              밤사이 뉴욕 증시는 연준의 발언으로 변동성이 심화되었습니다. 현재 귀하의 포트폴리오는 금리 민감주 비중이 64%로, 하반기 금리 인하 시점에 따른 추가 대응 전략이 필요합니다.
            </p>
            <Link to="/report/NVDA" className="block w-full py-3 rounded-xl bg-white/5 text-xs font-semibold text-[#00f2ff] border border-[#00f2ff]/20 hover:bg-[#00f2ff]/5 transition-colors text-center">
              상세 리포트 보기
            </Link>
          </div>
        </section>
      </main>

      <div className="absolute bottom-0 left-0 right-0 p-6 bg-[#050a12]/90 backdrop-blur-2xl border-t border-white/5">
        <button type="button" className="w-full h-14 bg-gradient-to-r from-[#00f2ff] to-[#7000ff] text-[#050a12] font-extrabold rounded-2xl active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)] flex items-center justify-center gap-2 group">
          <span>커스텀 시뮬레이션 시작</span>
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">bolt</span>
        </button>
        <div className="mt-4 flex justify-around items-center opacity-40">
          <Link to="/" className="text-white"><span className="material-symbols-outlined">home</span></Link>
          <Link to="/report/NVDA" className="text-[#00f2ff]"><span className="material-symbols-outlined">analytics</span></Link>
          <span className="material-symbols-outlined text-white">notifications</span>
          <span className="material-symbols-outlined text-white">person</span>
        </div>
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-6 bg-black rounded-b-2xl z-[100] hidden md:block" />
    </div>
  )
}
