import { HelpCircle, Home, Plus, Sparkles } from 'lucide-react';
import type { ModalType } from '../types/game';

interface SidebarProps {
  activeModal: ModalType;
  onOpenModal: (modal: ModalType) => void;
  onGoHome: () => void;
  totalWordsCount: number;
  totalScenariosCount: number;
  totalGenresCount: number;
}

export function Sidebar({
  activeModal,
  onOpenModal,
  onGoHome,
  totalWordsCount,
  totalScenariosCount,
  totalGenresCount,
}: SidebarProps) {
  const navItems: {
    id: 'home' | ModalType;
    label: string;
    icon: typeof Home;
    onClick: () => void;
  }[] = [
    { id: 'home', label: 'Sahne Kurulumu', icon: Home, onClick: onGoHome },
    { id: 'tips', label: 'Sahne İpuçları', icon: Sparkles, onClick: () => onOpenModal('tips') },
    { id: 'howto', label: 'Nasıl Oynanır?', icon: HelpCircle, onClick: () => onOpenModal('howto') },
    { id: 'custom', label: 'Kendi Kartını Ekle', icon: Plus, onClick: () => onOpenModal('custom') },
  ];

  return (
    <aside className="hidden lg:flex w-[240px] 2xl:w-[290px] shrink-0 flex-col justify-between bg-[#160e35]/95 border-r border-white/[0.08] px-5 2xl:px-7 py-7 2xl:py-9 sticky top-0 h-[100dvh]">
      <div>
        <button
          type="button"
          onClick={onGoHome}
          className="group flex flex-col items-center w-full mb-10 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] rounded-2xl py-1"
          aria-label="LAF SENDE Ana Sayfa"
        >
          <span className="font-display font-extrabold text-[15px] 2xl:text-[17px] tracking-wider bg-[#fff3c4] text-[#26165c] px-4 py-0.5 rounded-full -rotate-2 shadow-md transition-transform duration-200 group-hover:-rotate-1">
            LAF
          </span>
          <span className="font-display font-extrabold text-[22px] 2xl:text-[26px] tracking-wide bg-[#3c2496] text-[#ffd426] px-5 py-0.5 rounded-full border border-white/20 -my-1 z-10 shadow-lg">
            SENDE
          </span>
          <span className="font-display font-bold text-[12px] 2xl:text-[13px] tracking-widest bg-[#24c9f7] text-[#110a33] px-3.5 py-0.5 rounded-full rotate-1 shadow-md transition-transform duration-200 group-hover:rotate-0">
            DOĞAÇLAMA
          </span>
        </button>

        <nav className="flex flex-col gap-1.5 2xl:gap-2" aria-label="Ana Menü">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.id === 'home'
                ? activeModal === 'none' || activeModal === 'summary'
                : activeModal === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`flex items-center gap-3 w-full px-3.5 py-2.5 2xl:py-3.5 rounded-xl text-left text-[14px] 2xl:text-[16px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] whitespace-nowrap ${
                  isActive
                    ? 'bg-white/[0.12] text-white'
                    : 'text-white/70 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <Icon className="w-[18px] h-[18px] 2xl:w-5 2xl:h-5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4">
        <div className="bg-white/[0.06] rounded-2xl p-3.5 2xl:p-4 text-[12px] 2xl:text-[13.5px] leading-relaxed text-white/75">
          <div className="font-bold text-[#24c9f7] mb-1.5">Zengin Havuz</div>
          <div className="grid grid-cols-3 gap-1.5 text-center tabular-nums">
            <div className="bg-[#160e35]/80 rounded-lg py-1.5 px-1">
              <div className="font-extrabold text-white text-[14px] 2xl:text-[16px]">
                {totalWordsCount}
              </div>
              <div className="text-[10.5px] text-white/55">ifade</div>
            </div>
            <div className="bg-[#160e35]/80 rounded-lg py-1.5 px-1">
              <div className="font-extrabold text-white text-[14px] 2xl:text-[16px]">
                {totalScenariosCount}
              </div>
              <div className="text-[10.5px] text-white/55">sahne</div>
            </div>
            <div className="bg-[#160e35]/80 rounded-lg py-1.5 px-1">
              <div className="font-extrabold text-white text-[14px] 2xl:text-[16px]">
                {totalGenresCount}
              </div>
              <div className="text-[10.5px] text-white/55">janra</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-4 text-[12.5px] 2xl:text-[14px] leading-relaxed text-white/60">
          <div className="font-bold text-[#ffd426] mb-1">Gerçek Saha Sesleri</div>
          <p>Sonniss GDC & Internet Archive arşivinden alınmış gerçek ortam kayıtları. Sıfır sentetik ses.</p>
        </div>
      </div>
    </aside>
  );
}
