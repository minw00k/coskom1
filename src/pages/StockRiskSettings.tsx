import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const stocks = [
  { id: 'aapl', name: 'Apple Inc.', ticker: 'AAPL', price: '$182.52', icon: 'shield_moon', enabled: true, sensitivity: '보통 모델 (Normal)', stopLoss: 3.5, disabled: false },
  { id: 'tsla', name: 'Tesla Inc.', ticker: 'TSLA', price: '$201.20', icon: 'bolt', enabled: true, sensitivity: '예민한 모델 (Sensitive)', stopLoss: 7, disabled: false },
  { id: 'nvda', name: 'NVIDIA Corp.', ticker: 'NVDA', price: '$785.38', icon: 'memory', enabled: false, sensitivity: '둔한 모델 (Dull)', stopLoss: 5, disabled: true },
]

export default function StockRiskSettings() {
  const navigate = useNavigate()
  const [settings, setSettings] = useState(stocks)

  const toggleStock = (id: string) => {
    setSettings((prev) => prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled, disabled: !s.enabled } : s)))
  }

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-[430px] mx-auto shadow-2xl border-x border-white/5 bg-background-dark">
      <header className="sticky top-0 z-50 flex items-center bg-background-dark/80 backdrop-blur-md p-4 pb-4 justify-between border-b border-white/5">
        <button type="button" onClick={() => navigate(-1)} className="text-white flex size-10 shrink-0 items-center justify-center cursor-pointer rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">종목별 리스크 설정</h2>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        <section className="p-4">
          <div className="flex items-center justify-between p-4 glass-card rounded-2xl bg-primary/10 border-primary/20">
            <div>
              <p className="text-xs text-[#92adc9] uppercase tracking-wider font-semibold">전체 모니터링 상태</p>
              <p className="text-white text-lg font-bold">3개 종목 자동 매매 중</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39ff14] opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#39ff14]" />
              </span>
              <span className="text-[#39ff14] text-xs font-bold">LIVE</span>
            </div>
          </div>
        </section>

        <section className="px-4 space-y-4">
          <h3 className="text-white/60 text-sm font-bold px-1 mb-2 uppercase tracking-widest">보유 종목 설정</h3>
          {settings.map((s) => (
            <div key={s.id} className="glass-card rounded-3xl p-5 space-y-5">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                    <span className="material-symbols-outlined text-white">{s.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base">{s.name}</h4>
                    <p className="text-xs text-[#92adc9]">{s.ticker} · {s.price}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <label className={`relative flex h-[28px] w-[50px] cursor-pointer items-center rounded-full p-1 transition-all duration-300 ${s.enabled ? 'bg-primary justify-end' : 'bg-white/10 justify-start'}`}>
                    <input type="checkbox" checked={s.enabled} onChange={() => toggleStock(s.id)} className="sr-only" />
                    <span className={`h-full aspect-square rounded-full bg-white shadow-md transition-transform duration-300 block ${s.enabled ? 'translate-x-0' : ''}`} />
                  </label>
                  <span className={`text-[10px] font-medium ${s.disabled ? 'text-white/30' : 'text-[#92adc9]'}`}>개별 자동매매</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/70">AI 민감도 모델</span>
                  <select className={`bg-white/5 border border-white/10 rounded-lg text-xs py-1.5 pl-3 pr-8 text-white focus:ring-primary focus:border-primary ${s.disabled ? 'opacity-50' : ''}`} disabled={s.disabled}>
                    <option>예민한 모델 (Sensitive)</option>
                    <option selected={s.sensitivity.includes('보통')}>보통 모델 (Normal)</option>
                    <option>둔한 모델 (Dull)</option>
                  </select>
                </div>
              </div>
              <div className={`space-y-3 ${s.disabled ? 'opacity-50' : ''}`}>
                <div className="flex justify-between items-end">
                  <span className="text-sm text-white/70">손절 기준 설정</span>
                  <span className={`font-bold ${s.disabled ? 'text-white/50' : 'text-[#ff3131]'}`}>- {s.stopLoss}%</span>
                </div>
                <input type="range" className="w-full slider-thumb" min={1} max={15} defaultValue={s.stopLoss} disabled={s.disabled} />
              </div>
            </div>
          ))}
        </section>

        <div className="m-6 flex flex-col gap-3">
          <Link to="/history" className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-bold hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">history</span>
            AI 매매 히스토리 보기
          </Link>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex gap-3 items-start">
            <span className="material-symbols-outlined text-[#00f3ff] text-xl shrink-0">info</span>
            <p className="text-[11px] text-[#92adc9] leading-relaxed">
            각 종목별로 설정된 리스크 범위를 초과할 경우 AI가 자동으로 해당 종목의 매매를 중지하거나 손절을 실행합니다. 전체 시장 변동성이 큰 경우 모든 자동매매가 일시 중지될 수 있습니다.
            </p>
          </div>
        </div>
      </main>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-background-dark/95 backdrop-blur-2xl border-t border-white/5">
        <Link to="/" className="block w-full h-14 bg-primary text-white font-bold rounded-2xl active:scale-[0.98] transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
          <span>모든 설정 저장</span>
          <span className="material-symbols-outlined text-xl">check_circle</span>
        </Link>
        <div className="h-6" />
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-background-dark rounded-b-2xl z-[100] hidden md:block" />
    </div>
  )
}
