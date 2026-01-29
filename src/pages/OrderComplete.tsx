import { Link, useNavigate } from 'react-router-dom'

export default function OrderComplete() {
  const navigate = useNavigate()

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col overflow-x-hidden font-display">
      <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <button type="button" onClick={() => navigate(-1)} className="text-slate-900 dark:text-white flex size-10 items-center justify-start">
          <span className="material-symbols-outlined cursor-pointer">close</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">주문 완료</h2>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(19,127,236,0.15)_0%,rgba(16,25,34,0)_70%)]" />
        <div className="relative z-10 w-full max-w-md flex flex-col items-center">
          <div className="glass-card w-full rounded-xl p-8 flex flex-col items-center mb-8 shadow-[0_0_40px_-10px_rgba(19,127,236,0.3)]">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/40">
                <span className="material-symbols-outlined text-white text-4xl font-bold">check</span>
              </div>
            </div>
            <h1 className="text-slate-900 dark:text-white text-2xl font-extrabold leading-tight text-center mb-2 px-2">
              주문이 성공적으로 완료되었습니다
            </h1>
            <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full mb-8">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <p className="text-primary text-xs font-semibold leading-normal uppercase tracking-wider">
                AI가 24시간 변동성을 모니터링 중입니다
              </p>
            </div>
            <div className="w-full space-y-4 border-t border-white/10 pt-6">
              <div className="flex justify-between items-center">
                <p className="text-slate-500 dark:text-[#92adc9] text-sm font-medium">종목명</p>
                <p className="text-slate-900 dark:text-white text-sm font-bold">삼성전자</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-slate-500 dark:text-[#92adc9] text-sm font-medium">체결 단가</p>
                <p className="text-slate-900 dark:text-white text-sm font-bold">72,400원</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-slate-500 dark:text-[#92adc9] text-sm font-medium">체결 수량</p>
                <p className="text-slate-900 dark:text-white text-sm font-bold">10주</p>
              </div>
              <div className="flex justify-between items-center pt-2">
                <p className="text-slate-500 dark:text-[#92adc9] text-sm font-medium">총 주문 금액</p>
                <p className="text-primary text-lg font-extrabold">724,000원</p>
              </div>
            </div>
          </div>
          <div className="w-full mb-8 px-2">
            <div className="w-full h-32 bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden rounded-xl border border-white/5 bg-gradient-to-t from-background-dark to-background-dark/40" style={{ backgroundImage: 'linear-gradient(to top, rgba(16, 25, 34, 1), rgba(16, 25, 34, 0.4))' }}>
              <div className="p-4">
                <p className="text-white text-xs font-bold opacity-70 mb-1">다음 단계</p>
                <p className="text-white text-sm font-bold">포트폴리오에서 실시간 수익률을 확인하세요</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-12 w-full max-w-md mx-auto space-y-3">
        <Link to="/" className="block w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-95 text-center">
          포트폴리오 보기
        </Link>
        <Link to="/" className="block w-full bg-slate-200 dark:bg-white/5 text-slate-700 dark:text-white font-semibold py-4 rounded-lg hover:bg-white/10 transition-all text-center">
          홈으로 이동
        </Link>
      </div>
      <div className="h-6 bg-transparent" />
    </div>
  )
}
