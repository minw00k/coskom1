import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function NotificationSettings() {
  const navigate = useNavigate()
  const [autoTrade, setAutoTrade] = useState(true)
  const [strategy, setStrategy] = useState('normal')
  const [stopLoss, setStopLoss] = useState(5)
  const [takeProfit, setTakeProfit] = useState(12)

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-[430px] mx-auto shadow-2xl border-x border-white/5 bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between">
        <button type="button" onClick={() => navigate(-1)} className="text-white flex size-10 shrink-0 items-center justify-center cursor-pointer rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">알림 및 자동 매매 설정</h2>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <section className="p-4">
          <div className="flex flex-1 flex-col items-start justify-between gap-4 rounded-xl border border-primary/30 bg-primary/10 p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -mr-10 -mt-10" />
            <div className="flex flex-col gap-1 z-10">
              <p className="text-white text-base font-bold leading-tight">24시간 자동 매매 활성화</p>
              <p className="text-[#92adc9] text-sm font-normal leading-normal">AI가 시장을 24시간 실시간으로 감시하며 거래를 실행합니다.</p>
            </div>
            <label className="relative flex h-[32px] w-[56px] cursor-pointer items-center rounded-full border-none bg-[#233648] p-1 transition-all duration-300 z-10">
              <input type="checkbox" checked={autoTrade} onChange={(e) => setAutoTrade(e.target.checked)} className="sr-only peer" />
              <span className="h-full aspect-square rounded-full bg-white shadow-lg block transition-transform duration-300 peer-checked:translate-x-6" />
            </label>
          </div>
        </section>

        <section className="px-4 pb-2 pt-6 flex items-center justify-between">
          <h3 className="text-white text-lg font-bold leading-tight tracking-tight">AI 매매 모델 선택</h3>
          <span className="material-symbols-outlined text-white/40 text-sm">info</span>
        </section>

        <section className="flex flex-col gap-3 p-4">
          {[
            { id: 'sensitive', label: '예민한 모델 (Sensitive)', tag: '고위험', tagClass: 'bg-red-500/20 text-red-400', desc: '시장 변동에 즉각적으로 반응하여 잦은 단타 거래를 수행합니다.', icon: 'bolt', iconClass: 'bg-red-500/10 text-red-400' },
            { id: 'normal', label: '보통 모델 (Normal)', tag: '추천', tagClass: 'bg-primary/20 text-primary', desc: '균형 잡힌 시각으로 리스크를 분산하며 안정적인 성장을 지향합니다.', icon: 'balance', iconClass: 'bg-primary/10 text-primary' },
            { id: 'dull', label: '둔한 모델 (Dull)', tag: '저위험', tagClass: 'bg-green-500/20 text-green-400', desc: '큰 추세 변화에만 반응하여 장기적인 포지션을 유지하며 방어합니다.', icon: 'shield', iconClass: 'bg-green-500/10 text-green-400' },
          ].map((opt) => (
            <label key={opt.id} className={`flex items-center gap-4 rounded-xl border glass-card p-4 transition-all cursor-pointer flex-row-reverse ${strategy === opt.id ? 'border-primary/50 bg-primary/5' : 'border-white/10 hover:bg-white/5'}`}>
              <input type="radio" name="strategy" value={opt.id} checked={strategy === opt.id} onChange={() => setStrategy(opt.id)} className="h-6 w-6 border-2 border-white/20 bg-transparent text-primary focus:ring-primary rounded-full" />
              <div className="flex grow flex-col">
                <div className="flex items-center gap-2">
                  <p className="text-white text-sm font-bold leading-normal">{opt.label}</p>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${opt.tagClass}`}>{opt.tag}</span>
                </div>
                <p className="text-[#92adc9] text-xs font-normal leading-normal mt-1">{opt.desc}</p>
              </div>
              <div className={`flex items-center justify-center p-2 rounded-lg ${opt.iconClass}`}>
                <span className="material-symbols-outlined">{opt.icon}</span>
              </div>
            </label>
          ))}
        </section>

        <section className="px-4 pb-2 pt-6">
          <h3 className="text-white text-lg font-bold leading-tight tracking-tight">리스크 관리 설정</h3>
        </section>

        <section className="px-4 space-y-6 mt-2">
          <div className="p-5 glass-card rounded-xl">
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-semibold text-white">하락 시 자동 매도 기준 %</p>
              <span className="text-primary font-bold text-lg">- {stopLoss}.0%</span>
            </div>
            <input type="range" className="w-full slider-thumb" min={1} max={20} value={stopLoss} onChange={(e) => setStopLoss(Number(e.target.value))} />
            <div className="flex justify-between mt-2 text-[10px] text-[#92adc9]">
              <span>최소 -1%</span>
              <span>최대 -20%</span>
            </div>
          </div>
          <div className="p-5 glass-card rounded-xl">
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-semibold text-white">익절(수익실현) 목표 %</p>
              <span className="text-green-400 font-bold text-lg">+ {takeProfit}.0%</span>
            </div>
            <input type="range" className="w-full slider-thumb" min={5} max={50} value={takeProfit} onChange={(e) => setTakeProfit(Number(e.target.value))} />
            <div className="flex justify-between mt-2 text-[10px] text-[#92adc9]">
              <span>최소 +5%</span>
              <span>최대 +50%</span>
            </div>
          </div>
        </section>

        <div className="m-4 p-4 rounded-xl bg-white/5 border border-white/5 flex gap-3 items-start">
          <span className="material-symbols-outlined text-primary text-xl">auto_fix_high</span>
          <p className="text-xs text-[#92adc9] leading-relaxed">
            AI가 설정된 리스크 범위를 벗어날 경우 자동으로 알림을 전송하고 거래를 중지합니다. 모든 매매 데이터는 실시간 리포트로 제공됩니다.
          </p>
        </div>
      </main>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-background-dark/90 backdrop-blur-xl border-t border-white/10">
        <Link to="/" className="block w-full h-14 bg-primary text-white font-bold rounded-xl active:scale-[0.97] transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2">
          <span>설정 저장 및 AI 가동</span>
          <span className="material-symbols-outlined">play_arrow</span>
        </Link>
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-background-dark rounded-b-3xl z-[100] hidden md:block" />
    </div>
  )
}
