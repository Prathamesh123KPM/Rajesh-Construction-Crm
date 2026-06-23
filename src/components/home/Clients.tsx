import { motion } from "motion/react";

function ZudioLogo() {
  return (
    <svg viewBox="0 0 120 40" className="h-8 w-auto fill-current text-slate-800" xmlns="http://www.w3.org/2000/svg">
      <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" className="font-sans font-black tracking-[0.25em] text-2xl">ZUDIO</text>
    </svg>
  );
}

function RelianceLogo() {
  return (
    <svg viewBox="0 0 150 40" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 28 L8 10 L16 10 C21 10 23 11.5 23 14 C23 16.5 21 18 16 18 L12 18 L22 28" stroke="#E31E24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 18 H16" stroke="#E31E24" strokeWidth="3.5" />
      <text x="32" y="27" fill="#E31E24" className="font-sans font-black text-xl tracking-tight">Reliance</text>
    </svg>
  );
}

function WalkwayLogo() {
  return (
    <svg viewBox="0 0 150 40" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 26 L20 14" stroke="#E53E3E" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M18 28 L28 16" stroke="#3182CE" strokeWidth="4.5" strokeLinecap="round" />
      <text x="36" y="26" fill="#1A202C" className="font-sans font-black text-base tracking-[0.15em]">WALKWAY</text>
    </svg>
  );
}

function MrDiyLogo() {
  return (
    <svg viewBox="0 0 150 40" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="14" fill="#FFD800" />
      <path d="M14 24 L14 18 L19 18 L19 24 Z" fill="#E53E3E" />
      <rect x="11" y="14" width="12" height="4" fill="#4A5568" rx="0.5" />
      <text x="42" y="27" fill="#1A202C" className="font-sans font-black text-lg tracking-tight">MR. DIY</text>
    </svg>
  );
}

function LenskartLogo() {
  return (
    <svg viewBox="0 0 160 40" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="20" r="9" stroke="#00BAC6" strokeWidth="3" />
      <circle cx="36" cy="20" r="9" stroke="#FF9E1B" strokeWidth="3" />
      <path d="M25 20 H27" stroke="#4A5568" strokeWidth="3" strokeLinecap="round" />
      <text x="54" y="27" fill="#1A202C" className="font-sans font-bold text-xl tracking-tighter">lenskart</text>
    </svg>
  );
}

function CantabilLogo() {
  return (
    <svg viewBox="0 0 150 40" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="20" r="10" stroke="#0A2342" strokeWidth="2.5" />
      <path d="M18 14 A 6.5 6.5 0 1 0 18 26" stroke="#D4A017" strokeWidth="3" strokeLinecap="round" />
      <text x="36" y="26" fill="#0A2342" className="font-sans font-extrabold text-sm tracking-[0.2em]">CANTABIL</text>
    </svg>
  );
}

export function Clients() {
  const baseBrands = [
    { id: "zudio", element: <ZudioLogo /> },
    { id: "reliance", element: <RelianceLogo /> },
    { id: "walkway", element: <WalkwayLogo /> },
    { id: "mrdiy", element: <MrDiyLogo /> },
    { id: "lenskart", element: <LenskartLogo /> },
    { id: "cantabil", element: <CantabilLogo /> }
  ];

  // Repeat the logos list to cover screen width for seamless looping
  const brands = [...baseBrands, ...baseBrands, ...baseBrands];

  return (
    <section className="py-16 bg-white overflow-hidden border-b border-gray-100">
      <div className="container mx-auto px-6 max-w-7xl mb-10 text-center">
        <h4 className="text-primary font-display font-semibold text-lg">Trusted by Leading Retail Brands</h4>
      </div>

      <div className="relative overflow-x-hidden">
        <div className="flex w-max">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4 shrink-0">
            {brands.map((brand, idx) => (
              <div key={`${brand.id}-${idx}`} className="flex items-center text-gray-400 grayscale hover:grayscale-0 transition-all duration-300">
                {brand.element}
              </div>
            ))}
          </div>
          
          <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4 shrink-0">
            {brands.map((brand, idx) => (
              <div key={`copy-${brand.id}-${idx}`} className="flex items-center text-gray-400 grayscale hover:grayscale-0 transition-all duration-300">
                {brand.element}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
