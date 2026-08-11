import {
  ArrowUpRight,
  Trophy,
  Flame,
  Award,
  TrendingUp
} from 'lucide-react'
import { CardCanvas, Card } from './ui/animated-glow-card'

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="w-full py-16 sm:py-24 text-white relative overflow-hidden"
    >
      {/* Smooth Top & Bottom Section Color Blend Overlays */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-blue-950/30 via-cyan-950/15 to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-indigo-950/20 to-blue-950/30 pointer-events-none z-0" />

      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-[-10%] w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-[90%] sm:w-[85%] lg:w-[75%] mx-auto relative z-10 space-y-12">

        {/* Section Header */}
        <div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-2">
            My <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent
">Achievements</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full mb-4" />

          <p className="text-gray-400 text-sm sm:text-base">
            Problem solving milestones across competitive programming platforms.
          </p>
        </div>

        {/* 4-Card Grid with Static Card Elements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

          {/* Card 1: LeetCode */}
          <CardCanvas>
            <Card>
              <div className="p-6 sm:p-7 h-full flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 flex items-center justify-center rounded p-1">
                      <img src="/pngaaa.com-6749427.png" alt="LeetCode Logo" loading="lazy" decoding="async" className="w-full h-full object-contain" />
                    </div>
                    <Flame className="w-6 h-6 text-amber-400" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-300 uppercase tracking-wider font-mono">
                      LeetCode
                    </h3>

                    <h4 className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-yellow-600 via-yellow-700 to-yellow-800 bg-clip-text text-transparent  tracking-tighter mt-1">
                      450+
                    </h4>

                    <p className="text-xs font-extrabold text-slate-200 uppercase tracking-widest mt-1">
                      PROBLEMS SOLVED
                    </p>

                    <div className="mt-3 px-3 py-1.5 text-amber-300 text-xs font-mono font-bold flex items-center justify-between shadow-inner">
                      <span className="text-white text-[11px]">MAX RATING:</span>
                      <span className="text-sm font-extrabold text-amber-400">1559</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-yellow-500/40 mt-6">
                  <a
                    href="https://leetcode.com/u/Shubham-k-yadav6369/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded bg-yellow-950 text-yellow-300 font-bold text-xs sm:text-sm hover:bg-gradient-to-r hover:from-yellow-500 hover:to-yellow-600 hover:text-white transition-all duration-300 cursor-pointer"
                  >
                    <span>VIEW LEETCODE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Card>
          </CardCanvas>

          {/* Card 2: CodeChef */}
          <CardCanvas>
            <Card>
              <div className="p-6 sm:p-7 h-full flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded flex items-center justify-center ">
                      <img src="/icons8-codechef-96.png" alt="codechef" loading="lazy" decoding="async" />
                    </div>
                    <Trophy className="w-6 h-6 text-red-800" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-300 uppercase tracking-wider font-mono">
                      CodeChef
                    </h3>

                    <h4 className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-red-700 via-red-800 to-red-900 text-transparent bg-clip-text tracking-tighter mt-1">
                      1277
                    </h4>

                    <p className="text-xs font-extrabold text-slate-300 uppercase tracking-widest mt-1">
                      MAX RATING
                    </p>

                    <p className="text-xs text-slate-200 font-mono mt-3 leading-relaxed">
                      Competitive programming & algorithm solving.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-red-800/80 mt-6">
                  <a
                    href="https://www.codechef.com/users/shubham_k_y"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded bg-red-950/80  text-red-300 font-bold text-xs sm:text-sm hover:bg-gradient-to-r hover:from-red-500 hover:to-red-600 hover:text-white hover:border-red-400 transition-all duration-300  cursor-pointer"
                  >
                    <span>VIEW CODECHEF</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Card>
          </CardCanvas>

          {/* Card 3: Codeforces */}
          <CardCanvas>
            <Card>
              <div className="p-6 sm:p-7 h-full flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded flex items-center justify-center text-indigo-300 font-extrabold text-base">
                      <img src="https://img.icons8.com/?size=100&id=YSy0lU4Y0X4z&format=png&color=000000" alt="codeforces" loading="lazy" decoding="async" className="w-11 h-11" />
                    </div>
                    <TrendingUp className="w-6 h-6 text-indigo-400" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-300 uppercase tracking-wider font-mono">
                      Codeforces
                    </h3>

                    <h4 className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-indigo-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent  tracking-tighter mt-1">
                      CP
                    </h4>

                    <p className="text-xs font-extrabold text-slate-200 uppercase tracking-widest mt-1">
                      CONTESTANT
                    </p>

                    <p className="text-xs text-slate-200 font-mono mt-3 leading-relaxed">
                      Active in algorithmic problem solving & contests.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800/80 mt-6">
                  <a
                    href="https://codeforces.com/profile/shubhamyk6369"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded bg-blue-950/80 text-blue-300 font-bold text-xs sm:text-sm hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 hover:text-white transition-all duration-300 cursor-pointer"
                  >
                    <span>VIEW CODEFORCES</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Card>
          </CardCanvas>

          {/* Card 4: HackerRank */}
          <CardCanvas>
            <Card>
              <div className="p-6 sm:p-7 h-full flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-13 h-13 rounded flex items-center justify-center text-emerald-300 font-extrabold text-base ">
                      <svg height="2500" width="2500" xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 582 486.999"><path d="M-1-1h582v402H-1z" fill="none" /><path d="M454.843 141.001c-13.019-22.417-172.832-115-198.859-115-26.019 0-185.895 92.351-198.84 115-12.947 22.649-13.019 207.358 0 230.009 13.018 22.639 172.839 114.989 198.84 114.989 26 0 185.841-92.466 198.851-114.999 13.007-22.533 13.016-207.583.008-229.999zM309.862 398.15c-3.559 0-36.756-32.137-34.141-34.762.781-.78 5.625-1.328 15.768-1.644 0-23.564.53-61.622.844-77.553.038-1.814-.395-3.081-.395-5.256h-71.812c0 6.379-.412 32.523 1.232 65.479.205 4.078-1.42 5.353-5.158 5.335-9.102-.025-18.211-.099-27.321-.071-3.683.009-5.274-1.374-5.157-5.488.826-30.043 2.66-75.488-.134-191.07v-2.849c-8.688-.314-14.717-.862-15.508-1.652-2.624-2.624 31.032-34.76 34.581-34.76 3.558 0 36.989 32.145 34.383 34.76-.782.781-7.098 1.338-15.067 1.652v2.84c-2.174 23.135-1.823 71.506-2.362 94.686h72.107c0-4.089.351-31.212-1.077-75.145-.091-3.047.853-4.646 3.781-4.672 9.945-.072 19.9-.117 29.855-.055 3.108.019 4.105 1.546 4.043 4.834-3.28 171.861-.594 159.867-.594 188.975 7.97.315 15.112.864 15.895 1.655 2.588 2.615-30.205 34.761-33.763 34.761z" fill="#2ec866" /></svg>
                    </div>
                    <Award className="w-6 h-6 text-emerald-400" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-300 uppercase tracking-wider font-mono">
                      HackerRank
                    </h3>

                    <div className="flex items-center gap-2 mt-1">
                      <h4 className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-green-500 via-green-600 to-green-700 bg-clip-text text-transparent tracking-tighter">
                        4★
                      </h4>

                    </div>

                    <p className="text-xs font-extrabold text-slate-200 uppercase tracking-widest mt-1">
                      JAVA BADGE
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-950/90 text-[13px] text-white font-mono ">
                        3 ★ Problem Solving
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-950/90 text-[13px] text-white font-mono ">
                        3 ★ C++
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-950/90 text-[13px] text-white font-mono ">
                        3 ★ C
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800/80 mt-6">
                  <a
                    href="https://www.hackerrank.com/profile/shubhamyk6369"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded bg-emerald-950/80  text-emerald-300 font-bold text-xs sm:text-sm hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-500 hover:text-white transition-all duration-300 cursor-pointer"
                  >
                    <span>VIEW HACKERRANK</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Card>
          </CardCanvas>

        </div>

        {/* Ending Statement Card */}
        <CardCanvas>
          <Card>
            <div className="p-4 sm:p-5 w-full flex flex-row sm:flex-row  items-center justify-center sm:justify-around gap-2.5 sm:gap-4 text-xs sm:text-base lg:text-xl font-black tracking-wider sm:tracking-widest text-slate-100 leading-tight text-center">
              <p className="">STILL SOLVING</p>
              <span className="hidden sm:inline text-cyan-400 font-normal opacity-60">•</span>
              <p className="">STILL BUILDING</p>
              <span className="hidden sm:inline text-cyan-400 font-normal opacity-60">•</span>
              <p className="">STILL LEARNING</p>
            </div>
          </Card>
        </CardCanvas>

      </div>
    </section>
  )
}

export default Achievements
