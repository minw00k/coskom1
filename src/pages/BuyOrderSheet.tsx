import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const SAMSUNG_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAT_JHTipxnkrqowEN3lKhE_zl34AeK4DyfdUDBbOUQL8sU_YpXfG2MGYPQKdOblfry_RZyGrHjAMSHhmfmzUtuQFdxuxYzcvdLo9Ojh-GZOxB1ROFY7kh1G3G0E_7JeiZOSkOSShSkqNCeIzZj6zsywDT3IKMAG1zzY3bk5ACrJ0nh91s2UAl3_PgUuq-VE8nDx1ejQkpQxtj15o4aV_orirZ2mMSSaM-JdrM2UPSXDosqnzgRl7JwhwLNVGnsHHtJ0Sa_57wa24'

export default function BuyOrderSheet() {
  const navigate = useNavigate()
  const [qty, setQty] = useState(10)
  const price = 74500
  const total = price * qty

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-white overflow-hidden h-screen w-full flex items-center justify-center p-0 m-0" style={{ backgroundColor: '#102216' }}>
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="relative z-20 w-full max-w-md mx-auto flex flex-col h-full justify-end">
        <div className="rounded-t-xl w-full flex flex-col pb-10 shadow-2xl bg-[#102216]/70 backdrop-blur-[20px] border border-[rgba(13,242,89,0.1)]" style={{ boxShadow: '0 0 15px rgba(13, 242, 89, 0.3)' }}>
          <div className="flex flex-col items-stretch pt-2">
            <button type="button" className="flex h-5 w-full items-center justify-center">
              <div className="h-1.5 w-12 rounded-full bg-white/20" />
            </button>
          </div>
          <h4 className="text-[#0df259] text-xs font-bold leading-normal tracking-[0.1em] px-4 py-3 text-center uppercase">
            Instant Buy Order
          </h4>
          <div className="flex p-4 pb-2">
            <div className="flex w-full flex-col gap-4 items-center">
              <div className="flex gap-4 flex-col items-center">
                <div className="relative">
                  <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-xl min-h-24 w-24 border border-white/10" style={{ backgroundImage: `url("${SAMSUNG_IMG}")` }} />
                  <div className="absolute -bottom-1 -right-1 bg-[#0df259] h-4 w-4 rounded-full border-2 border-[#102216] animate-pulse" />
                </div>
                <div className="flex flex-col items-center justify-center">
                  <p className="text-white text-2xl font-extrabold leading-tight tracking-tight text-center">삼성전자</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <p className="text-[#0df259] text-xl font-bold leading-normal text-center">74,500</p>
                    <p className="text-[#0df259] text-sm font-medium leading-normal text-center opacity-80">KRW</p>
                  </div>
                  <p className="text-[#0df259]/70 text-sm font-normal leading-normal text-center mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">trending_up</span>
                    +1.2% 대비 상승 중
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mx-6 my-4 border-t border-white/10" />
          <div className="px-6 space-y-2">
            <label className="text-white/60 text-xs font-semibold ml-1 uppercase tracking-wider">Quantity (수량)</label>
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl px-4 py-3 justify-between">
              <div className="flex items-center gap-3">
                <div className="text-[#0df259] flex items-center justify-center rounded-lg bg-[#0df259]/10 shrink-0 size-10">
                  <span className="material-symbols-outlined">numbers</span>
                </div>
                <p className="text-white text-lg font-medium leading-normal">수량</p>
              </div>
              <div className="shrink-0">
                <div className="flex items-center gap-4 text-white">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-white flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 transition-all">
                    <span className="material-symbols-outlined">remove</span>
                  </button>
                  <input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value) || 1)} min={1} className="text-white text-xl font-bold w-12 p-0 text-center bg-transparent focus:outline-0 focus:ring-0 border-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
                  <button type="button" onClick={() => setQty((q) => q + 1)} className="text-[#0df259] flex h-10 w-10 items-center justify-center rounded-lg bg-[#0df259]/10 hover:bg-[#0df259]/20 active:scale-95 transition-all">
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center bg-[#0df259]/5 border border-[#0df259]/20 rounded-xl px-4 py-4">
              <p className="text-white/70 text-sm font-medium leading-normal">총 매수 금액 (Estimated Total)</p>
              <div className="text-right">
                <p className="text-[#0df259] text-lg font-extrabold leading-none">{total.toLocaleString()}</p>
                <p className="text-[#0df259] text-[10px] font-bold uppercase tracking-wider mt-1">KRW</p>
              </div>
            </div>
          </div>
          <div className="px-6 mt-2 flex flex-col gap-3">
            <Link to="/order-complete" className="block w-full bg-[#0df259] hover:bg-[#0df259]/90 text-[#102216] font-extrabold text-lg py-4 rounded-xl text-center shadow-[0_0_15px_rgba(13,242,89,0.3)] transition-all active:scale-[0.98] flex items-center justify-center gap-2">
              <span className="material-symbols-outlined fill-1">shopping_cart</span>
              매수 확정
            </Link>
            <button type="button" onClick={() => navigate(-1)} className="w-full bg-transparent hover:bg-white/5 text-white/60 font-semibold text-base py-3 rounded-xl transition-all">
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
