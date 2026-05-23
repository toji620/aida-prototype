export function Header() {
  return (
    <header className="flex items-center gap-3 mb-10">
      <div className="w-11 h-11 rounded-full bg-purple flex items-center justify-center ring-2 ring-white shadow-sm">
        <span className="font-serif italic text-white text-2xl leading-none -mt-0.5">A</span>
      </div>
      <div>
        <p className="font-serif text-2xl text-purple leading-none">Aida</p>
        <p className="text-[10px] tracking-[0.18em] text-purple-soft uppercase mt-1">Money Means</p>
      </div>
    </header>
  );
}
