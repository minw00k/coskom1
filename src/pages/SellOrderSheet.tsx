import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function SellOrderSheet() {
  const navigate = useNavigate()
  const [percent, setPercent] = useState(50)

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-white min-h-screen overflow-hidden" style={{ background: '#221015' }}>
      <div className="absolute inset-0 bg-black/60 z-10 flex flex-col justify-end">
        <div className="rounded-t-xl w-full max-w-md mx-auto relative overflow-hidden flex flex-col pb-10 bg-[#221015]/80 backdrop-blur-[20px] border border-white/10 shadow-[0_0_15px_rgba(238,43,91,0.4)]">
          <div className="flex flex-col items-stretch pt-3 pb-1">
            <button type="button" className="flex h-2 w-full items-center justify-center">
              <div className="h-1.5 w-12 rounded-full bg-white/20" />
            </button>
          </div>
          <div className="px-4 py-2">
            <h4 className="text-[#ee2b5b] text-sm font-bold leading-normal tracking-[0.05em] text-center uppercase">즉시 매도 주문</h4>
          </div>
          <div className="text-center">
            <h2 className="text-white tracking-tight text-[24px] font-bold leading-tight px-4 pt-4">Apple Inc.</h2>
            <div className="flex items-center justify-center gap-2 pt-1 pb-4">
              <h1 className="text-white text-[32px] font-bold leading-tight tracking-[-0.015em]">$185.92</h1>
              <span className="text-[#ee2b5b] text-sm font-medium bg-[#ee2b5b]/20 px-2 py-0.5 rounded-full border border-[#ee2b5b]/30">-1.24%</span>
            </div>
          </div>
          <div className="flex justify-center gap-2 px-6 mb-2">
            {[25, 50, 75, 100].map((p) => (
              <button key={p} type="button" onClick={() => setPercent(p)} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-colors ${percent === p ? 'bg-[#ee2b5b]/20 border border-[#ee2b5b]/40 text-[#ee2b5b]' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}>
                {p === 100 ? 'MAX' : `${p}%`}
              </button>
            ))}
          </div>
          <div className="px-2">
            <div className="relative flex w-full flex-col items-start justify-between gap-3 p-4">
              <div className="flex w-full items-center justify-between">
                <p className="text-white/60 text-sm font-medium leading-normal">매도 수량 설정</p>
                <p className="text-white text-lg font-bold leading-normal">{percent}%</p>
              </div>
              <div className="flex h-6 w-full items-center gap-4">
                <div className="flex h-1.5 flex-1 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-[#ee2b5b] relative" style={{ width: `${percent}%` }}>
                    <div className="absolute -right-2.5 -top-2 size-5 rounded-full bg-white shadow-xl flex items-center justify-center">
                      <div className="size-3 rounded-full bg-[#ee2b5b]" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex w-full justify-between mt-1">
                <span className="text-[10px] text-white/30 font-bold uppercase">Min</span>
                <span className="text-[10px] text-white/30 font-bold uppercase">Max</span>
              </div>
            </div>
          </div>
          <div className="mx-6 mt-2 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex justify-between items-center">
              <span className="text-white/60 text-sm">예상 실현 수익</span>
              <span className="material-symbols-outlined text-white/40 text-sm">info</span>
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[#ee2b5b]">+$1,420.50</span>
              <span className="text-white/40 text-xs">(예상 수수료 제외)</span>
            </div>
          </div>
          <div className="px-6 py-4 flex items-center justify-center gap-2 opacity-60">
            <span className="material-symbols-outlined text-sm">bolt</span>
            <p className="text-[11px] font-medium leading-normal text-center">시장가로 즉시 체결됩니다. AI 변동성 분석 활성화 중.</p>
          </div>
          <div className="px-6 space-y-3">
            <Link to="/order-complete" className="block w-full bg-[#ee2b5b] py-4 rounded-xl font-bold text-lg text-center shadow-[0_0_15px_rgba(238,43,91,0.4)] active:scale-[0.98] transition-all">
              매도 확정
            </Link>
            <button type="button" onClick={() => navigate(-1)} className="w-full py-2 rounded-xl font-medium text-white/40 text-sm hover:text-white transition-colors">
              주문 취소
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
