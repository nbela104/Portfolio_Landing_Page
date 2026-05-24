import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import nameBackgroundImg from '../../imports/Name_Letters_Backround.png';

export default function OptionTwelve() {
  const caseStudies = [
    { id: 1, title: 'Service Site', subtitle: 'Coming Soon', category: 'Design 1' },
    { id: 2, title: 'Memory Game', subtitle: 'Coming Soon', category: 'Design 2' },
    { id: 3, title: 'E-Commerce', subtitle: 'Coming Soon', category: 'Design 3' },
    { id: 4, title: 'Analytics Dashboard', subtitle: 'Coming Soon', category: 'Design 4' },
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Animated Squiggle Background Elements */}
      <style>{`
        @keyframes drift-horizontal-right {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(120px, 0);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        @keyframes drift-diagonal-down-right {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(90px, 70px);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        @keyframes drift-vertical-up {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(0, -100px);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        @keyframes drift-diagonal-up-left {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-70px, -90px);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        @keyframes drift-diagonal-down-left {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-80px, 60px);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        @keyframes drift-wave-horizontal {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(110px, -20px);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        .animate-drift-horizontal-right {
          animation: drift-horizontal-right 26s ease-in-out infinite;
        }

        .animate-drift-diagonal-down-right {
          animation: drift-diagonal-down-right 32s ease-in-out infinite;
        }

        .animate-drift-vertical-up {
          animation: drift-vertical-up 29s ease-in-out infinite;
        }

        .animate-drift-diagonal-up-left {
          animation: drift-diagonal-up-left 27s ease-in-out infinite;
        }

        .animate-drift-diagonal-down-left {
          animation: drift-diagonal-down-left 31s ease-in-out infinite;
        }

        .animate-drift-wave-horizontal {
          animation: drift-wave-horizontal 24s ease-in-out infinite;
        }

        @keyframes drift-diagonal-up-right {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(85px, -95px);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        @keyframes drift-horizontal-left {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-110px, 0);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        .animate-drift-diagonal-up-right {
          animation: drift-diagonal-up-right 28s ease-in-out infinite;
        }

        .animate-drift-horizontal-left {
          animation: drift-horizontal-left 30s ease-in-out infinite;
        }

        .portrait-text {
          position: relative;
          display: inline-block;
          background-image: url(${nameBackgroundImg});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }
      `}</style>

      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Orange Squiggle 1 - Top Right - Horizontal wave, drifts right */}
        <svg
          className="absolute -top-20 -right-32 w-[600px] h-[600px] opacity-[0.12] animate-drift-horizontal-right"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M 50 200 Q 100 100, 150 150 T 250 120 T 350 180"
            stroke="#FF6B35"
            strokeWidth="80"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Orange Squiggle 2 - Middle Right - Diagonal, drifts down-right */}
        <svg
          className="absolute top-[50vh] right-1/3 w-[520px] h-[520px] opacity-[0.11] animate-drift-diagonal-down-right"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M 80 250 Q 130 200, 180 220 T 280 180 T 350 230"
            stroke="#FF6B35"
            strokeWidth="75"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Orange Squiggle 3 - Lower Content - Wave horizontal, drifts horizontally */}
        <svg
          className="absolute top-[100vh] -right-16 w-[400px] h-[400px] opacity-[0.10] animate-drift-wave-horizontal"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M 50 150 Q 100 200, 150 180 T 250 220 T 350 200"
            stroke="#FF6B35"
            strokeWidth="70"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Blue Squiggle 1 - Middle Left - Diagonal down, drifts down-left */}
        <svg
          className="absolute top-[60vh] -left-24 w-[500px] h-[500px] opacity-[0.10] animate-drift-diagonal-down-left"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M 100 50 Q 150 120, 180 180 T 220 280 T 300 350"
            stroke="#5B7C99"
            strokeWidth="70"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Blue Squiggle 2 - Bottom Right - Vertical-ish, drifts up */}
        <svg
          className="absolute top-[80vh] right-1/4 w-[450px] h-[450px] opacity-[0.12] animate-drift-vertical-up"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M 50 100 Q 120 150, 180 140 T 280 200 T 350 250"
            stroke="#5B7C99"
            strokeWidth="65"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Blue Squiggle 3 - Bottom Left - Diagonal, drifts up-left */}
        <svg
          className="absolute top-[140vh] -left-32 w-[480px] h-[480px] opacity-[0.09] animate-drift-diagonal-up-left"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M 120 80 Q 170 140, 200 200 T 250 300 T 320 370"
            stroke="#5B7C99"
            strokeWidth="68"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Blue Squiggle 4 - Top Center - Horizontal, drifts left */}
        <svg
          className="absolute top-[30vh] left-1/2 w-[420px] h-[420px] opacity-[0.09] animate-drift-horizontal-left"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M 100 120 Q 160 180, 200 160 T 290 200 T 350 240"
            stroke="#5B7C99"
            strokeWidth="65"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Orange Squiggle 4 - Lower Right - Diagonal, drifts up-right */}
        <svg
          className="absolute top-[110vh] right-1/3 w-[460px] h-[460px] opacity-[0.11] animate-drift-diagonal-up-right"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M 60 280 Q 110 220, 160 250 T 260 200 T 340 260"
            stroke="#FF6B35"
            strokeWidth="72"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Hero Section - Massive Name */}
      <section className="relative max-w-[1800px] mx-auto px-12 pt-24 pb-16">
        <div className="mb-20">
          <h1 className="text-[300px] leading-[0.85] portrait-text font-black tracking-tighter">
            Nicolas
            <br />
            Béland
          </h1>
        </div>

        {/* Subtitle and Contact - Constrained Width */}
        <div className="max-w-5xl ml-2">
          <p className="text-3xl text-neutral-600 mb-10 font-light">
            Data Scientist × UX/UI Designer
          </p>

          <div className="flex items-center gap-6 mb-16">
            <a
              href="mailto:nbela104@uottawa.ca"
              className="text-neutral-700 hover:text-[#FF6B35] transition-colors group"
              title="Email: nbela104@uottawa.ca"
            >
              <div className="w-12 h-12 border-2 border-neutral-300 group-hover:border-[#FF6B35] rounded-full flex items-center justify-center transition-all">
                <Mail className="w-5 h-5" />
              </div>
            </a>
            <a
              href="#"
              className="text-neutral-700 hover:text-[#FF6B35] transition-colors group"
              title="LinkedIn"
            >
              <div className="w-12 h-12 border-2 border-neutral-300 group-hover:border-[#FF6B35] rounded-full flex items-center justify-center transition-all">
                <Linkedin className="w-5 h-5" />
              </div>
            </a>
            <a
              href="#"
              className="text-neutral-700 hover:text-[#FF6B35] transition-colors group"
              title="GitHub"
            >
              <div className="w-12 h-12 border-2 border-neutral-300 group-hover:border-[#FF6B35] rounded-full flex items-center justify-center transition-all">
                <Github className="w-5 h-5" />
              </div>
            </a>
          </div>

          <p className="text-xl text-neutral-600 leading-relaxed">
            A multidisciplinary designer and data scientist with a background in civil
            engineering and architecture. I blend analytical thinking with creative
            problem-solving to craft meaningful digital experiences.
          </p>
        </div>
      </section>

      {/* How I Work Section */}
      <section className="relative py-16 z-10">
        <div className="relative max-w-[1800px] mx-auto px-12">
          <div className="max-w-5xl">
            <h2 className="text-3xl text-[#FF6B35] font-light mb-8">How I Work</h2>

            <div className="space-y-6 text-neutral-700 leading-relaxed text-lg">
              <p>
                Currently enrolled in <strong>SEG3125 – Analysis and Design of User Interfaces</strong> at the
                University of Ottawa, where I'm deepening my understanding of user-centered
                design principles, visual communication, and modern UI development.
              </p>
              <p>
                My approach combines the precision of engineering with the creativity of
                design. I focus on building interfaces that are not only functional but also
                elegant and intuitive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="relative py-16 z-10">
        <div className="relative max-w-[1800px] mx-auto px-12">
          <div className="max-w-5xl">
            <h2 className="text-3xl text-[#FF6B35] font-light mb-12">Key Capabilities</h2>

            <div className="grid grid-cols-3 gap-6">
              {['Visual Communication', 'User-Centered Design', 'Iterative Design', 'Data-Driven Decisions', 'Data-Analytics', 'Data-Engineering'].map(
                (capability) => (
                  <div
                    key={capability}
                    className="border-2 border-neutral-200 bg-white/80 backdrop-blur-sm px-6 py-8 text-center"
                  >
                    <span className="text-sm text-neutral-700">{capability}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="relative py-16 z-10">
        <div className="relative max-w-[1800px] mx-auto px-12">
          <div className="max-w-5xl">
            <h2 className="text-3xl text-[#FF6B35] font-light mb-12">Sample Work</h2>
            <div className="grid grid-cols-2 gap-10">
            {caseStudies.map((study) => (
              <a
                key={study.id}
                href="#"
                className="group block border-2 border-neutral-200 hover:border-[#FF6B35] transition-all bg-white/80 backdrop-blur-sm"
              >
                <div className="aspect-[4/3] bg-white/60 flex items-center justify-center relative overflow-hidden">
                  <div className="text-center">
                    <div className="text-7xl font-bold text-neutral-200 group-hover:text-[#FF6B35]/20 transition-colors">
                      0{study.id}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-[#FF6B35]/0 group-hover:bg-[#FF6B35]/5 transition-colors" />
                </div>
                <div className="p-8">
                  <div className="text-xs uppercase tracking-wider text-neutral-400 mb-2">{study.category}</div>
                  <h3 className="text-2xl text-neutral-900 mb-2">{study.title}</h3>
                  <p className="text-sm text-neutral-600 mb-4">{study.subtitle}</p>
                  <div className="flex items-center gap-2 text-[#FF6B35] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">View Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
