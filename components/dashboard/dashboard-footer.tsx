export function DashboardFooter() {
  return (
    <footer className="flex flex-col justify-between gap-2 border-t border-[#BFDDF0]/60 pt-4 text-xs text-[#56758C] sm:flex-row dark:border-[#464858] dark:text-[#D5C4BD] capitalize">
      <p>Auto Client Monitoring System by</p>
      <p className="inline-block cursor-pointer bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-sm font-extrabold tracking-widest text-transparent transition-all duration-500 hover:scale-110 hover:tracking-[0.2em] hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
        nile
        <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          $
        </span>
        h
      </p>
      <p>39 Servers | INI File Scanner</p>
    </footer>
  );
}
