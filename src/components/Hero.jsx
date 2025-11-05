// import React from 'react'
// import { FiArrowRight } from 'react-icons/fi'

// const HERO_BG = '/hero.jpg'

// export default function Hero({
//   bg = HERO_BG,
//   badge = 'BELIEVE IN QUALITY',
//   titleLine1 = 'Quality Trust :',
//   titleLine2 = 'Direct to the Farm',
//   subtitle = 'Organic vegetables, fresh dairy, and ethically raised livestock—delivered from our fields to your table.',
//   ctaLabel = 'contact us',
// }) {
//   return (
//     <section className="relative overflow-hidden rounded-b-[40px] rounded-tl-[40px] bg-black/60 text-white">
//       <style>{`
//         @keyframes bgZoom { from { transform: scale(1); } to { transform: scale(1.06); } }
//         @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
//       `}</style>
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{ backgroundImage: `url(${bg})` }}
//         aria-hidden="true"
//       />
//       <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" aria-hidden="true" />

//       <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-center px-6 py-32 sm:px-10 md:flex-row md:py-40">
//         <div
//           className="max-w-xl space-y-6 md:mr-auto"
//           style={{ fontFamily: "'Signika', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial" }}
//         >
//           {badge && (
//             <span
//               className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-[1px]"
//               style={{ animation: 'fadeUp 700ms ease-out 60ms both' }}
//             >
//               {badge}
//             </span>
//           )}
//           <h1
//             className="mt-2 text-4xl font-semibold leading-tight sm:text-6xl"
//             style={{ animation: 'fadeUp 800ms ease-out 140ms both' }}
//           >
//             {titleLine1}
//             {titleLine2 && (
//               <>
//                 <br />
//                 {titleLine2}
//               </>
//             )}
//           </h1>
//           {subtitle && (
//             <>
//               <div
//                 className="h-px w-24 bg-white/90"
//                 style={{ animation: 'fadeUp 700ms ease-out 220ms both' }}
//               ></div>
//               <p
//                 className="text-base text-white/90 sm:text-lg"
//                 style={{ animation: 'fadeUp 800ms ease-out 260ms both' }}
//               >
//                 {subtitle}
//               </p>
//             </>
//           )}
//           {ctaLabel && (
//             <div
//               className="pt-4"
//               style={{ animation: 'fadeUp 800ms ease-out 320ms both' }}
//             >
//               <a
//                 href="#contact"
//                 className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition-transform hover:-translate-y-0.5"
//               >
//                 {ctaLabel}{' '}
//                 <FiArrowRight size={18} aria-hidden />
//               </a>
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   )
// }


import React from 'react'
import { FiArrowRight } from 'react-icons/fi'

const HERO_BG = '/hero.jpg'

export default function Hero({
  bg = HERO_BG,
  badge = 'BELIEVE IN QUALITY',
  titleLine1 = 'Quality Trust :',
  titleLine2 = 'Direct to the Farm',
  subtitle = 'Organic vegetables, fresh dairy, and ethically raised livestock—delivered from our fields to your table.',
  ctaLabel = 'contact us',
}) {
  return (
    // ✅ Added margin-left and margin-right of 15px
    <section className="relative overflow-hidden rounded-b-[40px] rounded-tl-[40px] bg-black/60 text-white mx-[15px]">
      <style>{`
        @keyframes bgZoom { from { transform: scale(1); } to { transform: scale(1.06); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" aria-hidden="true" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-center px-6 py-32 sm:px-10 md:flex-row md:py-40">
        <div
          className="max-w-xl space-y-6 md:mr-auto"
          style={{
            fontFamily:
              "'Signika', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial",
          }}
        >
          {badge && (
            <span
              className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-[1px]"
              style={{ animation: 'fadeUp 700ms ease-out 60ms both' }}
            >
              {badge}
            </span>
          )}
          <h1
            className="mt-2 text-4xl font-semibold leading-tight sm:text-6xl"
            style={{ animation: 'fadeUp 800ms ease-out 140ms both' }}
          >
            {titleLine1}
            {titleLine2 && (
              <>
                <br />
                {titleLine2}
              </>
            )}
          </h1>
          {subtitle && (
            <>
              <div
                className="h-px w-24 bg-white/90"
                style={{ animation: 'fadeUp 700ms ease-out 220ms both' }}
              ></div>
              <p
                className="text-base text-white/90 sm:text-lg"
                style={{ animation: 'fadeUp 800ms ease-out 260ms both' }}
              >
                {subtitle}
              </p>
            </>
          )}
          {ctaLabel && (
            <div
              className="pt-4"
              style={{ animation: 'fadeUp 800ms ease-out 320ms both' }}
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition-transform hover:-translate-y-0.5"
              >
                {ctaLabel}{' '}
                <FiArrowRight size={18} aria-hidden />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
