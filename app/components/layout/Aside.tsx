import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

type AsideType = 'search' | 'cart' | 'mobile' | 'closed';
type AsideContextValue = {
  type: AsideType;
  open: (mode: AsideType) => void;
  close: () => void;
};

export function Aside({
  children,
  heading,
  type,
}: {
  children?: React.ReactNode;
  type: AsideType;
  heading: React.ReactNode;
}) {
  const {type: activeType, close} = useAside();
  const expanded = type === activeType;
  const id = useId();
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const abortController = new AbortController();

    if (expanded) {
      document.addEventListener(
        'keydown',
        function handler(event: KeyboardEvent) {
          if (event.key === 'Escape') {
            close();
          }
        },
        {signal: abortController.signal},
      );
    }
    return () => abortController.abort();
  }, [close, expanded]);

  // Handle click outside on the backdrop
  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === overlayRef.current) {
      close();
    }
  };

  if (!expanded) return null;
  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="presentation"
      className="fixed inset-0 z-40 flex bg-black/50"
    >
      <aside
        aria-modal
        role="dialog"
        aria-labelledby={id}
        aria-hidden={!expanded}
        className={`fixed left-0 top-0 z-50 h-screen w-(--aside-width) bg-surface-container shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-transform duration-200 ease-in-out ${
          !expanded ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <header className="flex h-(--header-height) items-center justify-between border-b border-surface-container-high px-5">
          <h3 id={id} className="m-0">
            {heading}
          </h3>
          <button
            className="w-5 font-bold opacity-80 transition-all duration-200 hover:opacity-100"
            onClick={close}
            aria-label="Close"
          >
            &times;
          </button>
        </header>

        <main className="m-4">{children}</main>
      </aside>
    </div>
  );
}

const AsideContext = createContext<AsideContextValue | null>(null);

Aside.Provider = function AsideProvider({children}: {children: ReactNode}) {
  const [type, setType] = useState<AsideType>('closed');

  return (
    <AsideContext.Provider
      value={{
        type,
        open: setType,
        close: () => setType('closed'),
      }}
    >
      {children}
    </AsideContext.Provider>
  );
};

export function useAside() {
  const aside = useContext(AsideContext);
  if (!aside) {
    throw new Error('useAside must be used within an AsideProvider');
  }
  return aside;
}
