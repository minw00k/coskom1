import { Link, useNavigate } from 'react-router-dom'

export default function EmergencyAlert() {
  const navigate = useNavigate()

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center p-6 overflow-hidden bg-background-light dark:bg-background-dark" style={{ background: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8))' }}>
      <div className="absolute top-6 right-6">
        <button type="button" onClick={() => navigate(-1)} className="text-white/60 hover:text-white transition-colors">
          <span className="material-symbols-outlined text-3xl">close</span>
        </button>
      </div>

      <div className="w-full max-w-[400px] rounded-xl border-2 border-[#f20d0d]/50 flex flex-col items-center p-8 shadow-2xl bg-[#221010]/70 backdrop-blur-24px animate-pulse" style={{ background: 'rgba(35, 16, 16, 0.7)', backdropFilter: 'blur(24px)' }}>
        <div className="mb-4">
          <div className="bg-[#f20d0d]/20 p-3 rounded-full">
            <span className="material-symbols-outlined text-[#f20d0d] text-4xl leading-none">warning</span>
          </div>
        </div>
        <p className="text-[#f20d0d] text-sm font-bold tracking-widest uppercase mb-2">긴급 이벤트 알림</p>
        <h1 className="text-white tracking-tight text-[48px] font-extrabold leading-tight text-center">AAPL</h1>
        <div className="flex items-center gap-1 mb-6">
          <span className="material-symbols-outlined text-[#f20d0d] font-bold">trending_down</span>
          <h2 className="text-[#f20d0d] tracking-tight text-[32px] font-bold leading-tight text-center">-5.42%</h2>
        </div>
        <div className="w-full mb-8">
          <div className="bg-white/5 rounded-lg p-5 border border-white/10 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-blue-400 text-sm">smart_toy</span>
              <p className="text-blue-400 text-xs font-bold uppercase tracking-wider">AI 원인 분석</p>
            </div>
            <p className="text-white/90 text-[15px] font-medium leading-relaxed">
              미 연준의 금리 인상 발표 가능성으로 인한 기술주 중심의 급격한 매도세가 관측되었습니다.
            </p>
            <div className="absolute -bottom-4 -right-4 opacity-10">
              <span className="material-symbols-outlined text-8xl text-white">analytics</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <Link to="/sell-order" className="flex items-center justify-center gap-2 overflow-hidden rounded-lg h-14 bg-[#f20d0d] text-white text-lg font-bold transition-transform active:scale-95 shadow-lg shadow-[#f20d0d]/20">
            <span className="material-symbols-outlined">bolt</span>
            <span className="truncate">자동매매 실행</span>
          </Link>
          <Link to="/report/AAPL" className="flex items-center justify-center gap-2 overflow-hidden rounded-lg h-14 bg-white/10 hover:bg-white/20 text-white text-lg font-bold transition-colors border border-white/10">
            <span className="material-symbols-outlined">description</span>
            <span className="truncate">리포트 확인</span>
          </Link>
        </div>
        <p className="mt-6 text-white/40 text-[11px] text-center">
          AI 분석 결과는 투자 참고용이며 최종 결정은 본인에게 있습니다.
        </p>
      </div>
      <div className="absolute bottom-2 w-32 h-1 bg-white/20 rounded-full" />
    </div>
  )
}
