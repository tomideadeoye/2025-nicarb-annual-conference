  const Footer = ({ pageNumber }: { pageNumber: string }) => (
    <div className="h-20 bg-white border-t-4 border-nicarb-800 flex items-center justify-between px-8 relative mt-auto">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-600 via-white to-green-600 opacity-50"></div>
        
        <div className="text-3xl font-bold text-nicarb-900/20 font-serif">{pageNumber}</div>
        
        <div className="text-center">
            <p className="text-nicarb-900 font-bold tracking-[0.2em] text-xs md:text-sm">2025 International Arbitration and ADR Conference</p>
        </div>

        <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-nicarb-900 text-white flex items-center justify-center font-bold border-2 border-nicarb-500 shadow-sm text-sm">
                46
            </div>
        </div>
    </div>
  );
  
  export { Footer };