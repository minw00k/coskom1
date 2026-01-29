import { Link, useNavigate } from 'react-router-dom'

const NVDA_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGz8-uDmm5aMjrMN3MQ7kN-tmhbIop9H79P3JYs1pbFL86Yq90jCWLsjKTGR7516hTsPVI6gGFD5AwMGzvdsnPYGcPan-Dh3fdpZfCuiy-UbbpaK18-LRf0pmnJOCScZYN7fwezdI60H1O1b408kS0-Qus68jsILrwPn8mzSmZGN1i_GnYVaP91OttG4hjolHKTaiKW7K4dMdicYWACjJXfCsMYHTeRGgXn7tzEobvkcbnDwSHkmnH3MaGvldMn4WvMUB9wRuMisE'

export default function AiReport() {
  const navigate = useNavigate()

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden pb-40 bg-background-light dark:bg-background-dark">
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[40%] bg-primary/20 blur-[120px] rounded-full z-0" />
      <div className="fixed bottom-[10%] right-[-10%] w-[40%] h-[30%] bg-danger/10 blur-[100px] rounded-full z-0" />

      <header className="sticky top-0 z-50 flex items-center bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between">
        <button type="button" onClick={() => navigate(-1)} className="text-white flex size-12 shrink-0 items-center cursor-pointer">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">AI 심층 분석 리포트</h2>
        <div className="flex w-12 items-center justify-end">
          <button type="button" className="flex size-12 cursor-pointer items-center justify-center rounded-xl bg-transparent text-white">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 px-4">
        <div className="flex py-6">
          <div className="flex w-full flex-col gap-4">
            <div className="flex gap-4 items-center">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-2xl h-16 w-16 shadow-lg shadow-black/40" style={{ backgroundImage: `url("${NVDA_IMAGE}")` }} />
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <p className="text-white text-xl font-extrabold leading-tight tracking-tight">엔비디아 (NVDA)</p>
                  <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                </div>
                <p className="text-danger neon-text-red text-lg font-bold leading-normal">$118.29 (-4.52%)</p>
                <p className="text-[#92adc9] text-xs font-medium leading-normal opacity-80">24시간 AI 실시간 모니터링 가동 중</p>
              </div>
            </div>
          </div>
        </div>

        <section className="mb-6">
          <div className="glass-effect bg-glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">psychology</span>
                AI 소셜 & 마켓 센티먼트
              </h3>
              <span className="text-[10px] text-[#92adc9] px-2 py-1 bg-white/5 rounded-md">최근 24시간 분석</span>
            </div>
            <div className="space-y-4">
              <div className="relative h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="sentiment-bar-gradient absolute inset-0 opacity-30" />
                <div className="absolute top-0 bottom-0 left-[35%] w-1 bg-white z-10 shadow-[0_0_8px_white]" />
              </div>
              <div className="flex justify-between text-[10px] font-bold text-[#92adc9] uppercase tracking-tighter">
                <span className="text-danger">극도 공포 (22%)</span>
                <span className="text-white">중립</span>
                <span className="text-success">매수 우위 (68%)</span>
              </div>
              <p className="text-[#92adc9] text-xs leading-relaxed">
                기관 투자자들의 매도세는 강화되었으나, 커뮤니티 및 주요 뉴스 매체에서의 <span className="text-white font-bold">저가 매수 논의</span>가 전일 대비 14% 증가했습니다.
              </p>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-white text-lg font-bold tracking-tight">주요 하락 원인 분석</h2>
          <span className="text-[10px] text-primary font-bold">LIVE UPDATE</span>
        </div>
        <div className="space-y-3">
          <div className="glass-effect flex flex-col rounded-2xl bg-glass overflow-hidden">
            <div className="flex w-full flex-col gap-2 p-4">
              <div className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Issue 01</span>
                <p className="text-white text-base font-bold">미 국채 금리 급등 영향</p>
              </div>
              <p className="text-[#92adc9] text-xs font-normal leading-relaxed">연준 위원들의 매파적 발언으로 인한 금리 인상 장기화 우려가 기술주 전반의 밸류에이션 부담으로 작용했습니다.</p>
            </div>
          </div>
          <div className="glass-effect flex flex-col rounded-2xl bg-glass overflow-hidden">
            <div className="flex w-full flex-col gap-2 p-4">
              <div className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Issue 02</span>
                <p className="text-white text-base font-bold">대중국 수출 규제 우려</p>
              </div>
              <p className="text-[#92adc9] text-xs font-normal leading-relaxed">미 상무부의 추가적인 AI 칩 수출 제한 검토 소식이 전해지며 단기 매도 심리가 자극되었습니다.</p>
            </div>
          </div>
        </div>

        <section className="mt-6">
          <div className="flex items-center gap-2 mb-3 px-1">
            <span className="material-symbols-outlined text-sm text-[#92adc9]">link</span>
            <h3 className="text-[#92adc9] text-xs font-bold uppercase tracking-wider">글로벌 소스 분석 정보</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="#" className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass-effect bg-white/5 text-white text-[10px] font-medium transition-all active:scale-95">
              <span className="size-1.5 rounded-full bg-blue-500" /> Bloomberg
            </a>
            <a href="#" className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass-effect bg-white/5 text-white text-[10px] font-medium transition-all active:scale-95">
              <span className="size-1.5 rounded-full bg-orange-500" /> Reuters
            </a>
            <a href="#" className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass-effect bg-white/5 text-white text-[10px] font-medium transition-all active:scale-95">
              <span className="size-1.5 rounded-full bg-red-600" /> Wall Street Journal
            </a>
            <a href="#" className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass-effect bg-white/5 text-white text-[10px] font-medium transition-all active:scale-95">
              <span className="material-symbols-outlined text-[10px]">retweet</span> Reddit (Tech)
            </a>
          </div>
        </section>

        <section className="mt-8 mb-4">
          <div className="flex items-center gap-2 mb-4 px-1">
            <h2 className="text-white text-lg font-bold tracking-tight">AI 대응 전략 제안</h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="glass-effect bg-primary/5 border-primary/30 rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <span className="material-symbols-outlined text-6xl text-primary">add_circle</span>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded-full">추가 매수</span>
                  <span className="text-primary text-[10px] font-bold">반등 모멘텀 감지</span>
                </div>
                <h4 className="text-white font-bold text-base mb-2">과매도 구간 진입에 따른 분할 매수</h4>
                <p className="text-[#92adc9] text-xs leading-relaxed">
                  RSI 지표가 30 이하로 떨어지며 단기 과매도 신호를 보이고 있습니다. 실적 발표를 앞둔 기관들의 비중 확대가 예상되므로 <span className="text-primary font-bold">현재 가격 대비 -2% 이내</span>에서 추가 매수를 제안합니다.
                </p>
              </div>
            </div>
            <div className="glass-effect bg-danger/5 border-danger/30 rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <span className="material-symbols-outlined text-6xl text-danger">logout</span>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-danger text-white text-[10px] font-black px-2 py-0.5 rounded-full">전량 매도</span>
                  <span className="text-danger text-[10px] font-bold">리스크 관리 우선</span>
                </div>
                <h4 className="text-white font-bold text-base mb-2">지지선 붕괴 시 즉시 현금화</h4>
                <p className="text-[#92adc9] text-xs leading-relaxed">
                  주요 지지선인 $115 구간이 붕괴될 경우 추가적인 투매가 발생할 수 있습니다. <span className="text-danger font-bold">변동성 헤지</span>를 위해 현재 포지션을 종료하고 관망세로 전환하는 것을 권장합니다.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 pb-8 glass-effect bg-background-dark/80 border-t border-white/10 z-50">
        <div className="flex gap-3 max-w-md mx-auto">
          <Link to="/sell-order" className="flex-1 h-14 bg-white/5 border border-white/10 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all">
            <span className="material-symbols-outlined text-danger">logout</span>
            전량 매도
          </Link>
          <Link to="/buy-order" className="flex-[1.5] h-14 bg-primary text-white rounded-2xl font-extrabold text-base flex items-center justify-center gap-2 shadow-lg shadow-primary/40 active:scale-95 transition-all">
            <span className="material-symbols-outlined">add_shopping_cart</span>
            추가 매수
          </Link>
        </div>
      </div>
    </div>
  )
}
