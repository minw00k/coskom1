import { Link, useNavigate } from 'react-router-dom'

export default function LockScreenAlert() {
  const navigate = useNavigate()

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark font-display text-white selection:bg-primary/30 min-h-screen" style={{ background: 'radial-gradient(circle at 50% -20%, rgba(19, 127, 236, 0.15) 0%, rgba(16, 25, 34, 0) 50%)' }}>
      <div className="flex items-center px-8 py-4 justify-between w-full">
        <div className="flex items-center gap-1">
          <span className="text-white text-sm font-semibold tracking-tight">AI Carrier</span>
          <span className="material-symbols-outlined text-[16px]">signal_cellular_4_bar</span>
          <span className="material-symbols-outlined text-[16px]">wifi</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="material-symbols-outlined text-[20px] rotate-90">battery_full</span>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center pt-8 pb-12">
        <h1 className="text-white text-[80px] font-light leading-none tracking-tight">08:30</h1>
        <p className="text-white/80 text-xl font-medium mt-2">11월 14일 목요일</p>
      </div>

      <div className="flex flex-col gap-3 px-4 w-full max-w-md mx-auto">
        <div className="glass-card rounded-xl p-4 flex flex-col gap-3" style={{ background: 'rgba(25, 38, 51, 0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-primary size-6 rounded-md flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[16px]">auto_awesome</span>
              </div>
              <span className="text-white/60 text-xs font-semibold uppercase tracking-wider">AI STOCK ALERT • 방금 전</span>
            </div>
            <span className="material-symbols-outlined text-white/40 text-[18px]">expand_less</span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-white text-lg font-bold leading-tight">
              <span className="text-red-400">[급락 경고]</span> 테슬라(TSLA) -4.2% 변동 발생
            </p>
            <p className="text-white/70 text-sm leading-snug">
              미국 신규 관세 발표 영향으로 추정되는 급격한 하락세가 감지되었습니다. 실시간 대응이 권장됩니다.
            </p>
          </div>
          <div className="flex gap-2 pt-1">
            <Link to="/report/TSLA" className="flex-1 bg-white/10 hover:bg-white/20 transition-colors text-white rounded-lg h-10 text-sm font-semibold flex items-center justify-center gap-2 border border-white/5">
              <span className="material-symbols-outlined text-[18px]">analytics</span>
              분석 리포트
            </Link>
            <Link to="/emergency-alert" className="flex-1 bg-primary hover:bg-primary/90 transition-colors text-white rounded-lg h-10 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-[18px]">bolt</span>
              즉시 대응
            </Link>
          </div>
        </div>

        <Link to="/report/NVDA" className="glass-card rounded-xl p-4 flex items-start gap-4 opacity-90 scale-[0.98] block" style={{ background: 'rgba(25, 38, 51, 0.7)' }}>
          <div className="flex flex-col gap-1 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="bg-primary/50 size-5 rounded-md flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[12px]">auto_awesome</span>
              </div>
              <span className="text-white/50 text-[10px] font-bold uppercase tracking-wider">AI STOCK ALERT • 5분 전</span>
            </div>
            <p className="text-white text-base font-bold leading-tight">[변동 알림] 엔비디아(NVDA) +1.5%</p>
            <p className="text-white/60 text-xs font-normal leading-normal">실적 발표 앞두고 기관 매수세 대거 유입 중</p>
          </div>
          <div className="w-16 h-16 bg-center bg-no-repeat bg-cover rounded-lg border border-white/10 bg-gray-700" />
        </Link>

        <div className="glass-card rounded-xl p-4 flex items-start gap-4 opacity-75 scale-[0.96] blur-[0.5px]" style={{ background: 'rgba(25, 38, 51, 0.7)' }}>
          <div className="flex flex-col gap-1 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="bg-primary/50 size-5 rounded-md flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[12px]">auto_awesome</span>
              </div>
              <span className="text-white/50 text-[10px] font-bold uppercase tracking-wider">AI NEWS • 15분 전</span>
            </div>
            <p className="text-white text-base font-bold leading-tight">[뉴스 속보] 미 연준 금리 동결 발표</p>
            <p className="text-white/60 text-xs font-normal leading-normal">시장 예상치에 부합하며 나스닥 선물 상승 전환</p>
          </div>
          <div className="w-16 h-16 bg-gray-700 rounded-lg border border-white/10" />
        </div>

        <div className="glass-card rounded-xl p-4 opacity-40 scale-[0.94] blur-[1px]">
          <div className="h-6 w-full bg-white/10 rounded" />
        </div>
      </div>

      <div className="mt-auto pb-12 px-12 flex justify-between w-full">
        <div className="size-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-2xl">flashlight_on</span>
        </div>
        <div className="size-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-2xl">photo_camera</span>
        </div>
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/40 rounded-full" />
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[80px]" />
      </div>
    </div>
  )
}
