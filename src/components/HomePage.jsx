// src/pages/HomePage.jsx
import TrendingCourses from "./HomePage/CoursesSection.jsx";
import Navbar from "./Shared/Navbar.jsx";
import WorkingProcess from "./HomePage/WorkProcess.jsx";
import Footer from "./Shared/Footer.jsx";
import HeroSection from "./HomePage/Hero.jsx";
import BannerCarousel from "./Banner.jsx";
import HomeQuizBanner from "../components/HomePage/HomeQuizBanner.jsx";
import PastQuizzes from "../components/PastQuizzes.jsx";
import QuizPostersCarousel from "../components/HomePage/QuizPostersCarousel.jsx";
import HomeQuizBanner1 from "./HomePage/HomeQuizBanner1.jsx";
import l1 from '../assets/log.png';
import l2 from '../assets/logo.png';
const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Top: Quiz banner + Hero together */}
        <section className="bg-slate-950 border-b border-slate-800">
          <div className="w-full px-3 sm:px-4 lg:px-8 pt-3 pb-6 space-y-4">
            <HomeQuizBanner />
            <HomeQuizBanner1 />
            <HeroSection />
          </div>
        </section>

        {/* Highlight/banner strip */}
        <section className="bg-slate-950 border-b border-slate-800">
          <div className="w-full px-3 sm:px-4 lg:px-8 py-8">
            <BannerCarousel />
          </div>
        </section>

        {/* Past quizzes + posters carousel */}
        <section className="bg-slate-950 border-b border-slate-800">
          <div className="w-full px-3 sm:px-4 lg:px-8 py-10 md:py-14 space-y-8">
            <PastQuizzes />
            <QuizPostersCarousel />
          </div>
        </section>

        {/* Our Associations */}
        <section className="bg-slate-950 border-b border-slate-800">
          <div className="w-full px-3 sm:px-4 lg:px-8 py-10 md:py-14">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-10 md:mb-12 bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                Our Associations
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {/* Ownsite Technology & Consultancy */}
                <div className="group flex flex-col items-center justify-center p-6 md:p-8 bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 hover:border-emerald-400/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.25)] hover:-translate-y-1">
                  <div className="w-24 h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center bg-slate-800/50 rounded-xl border border-slate-700 group-hover:border-emerald-400/50 transition-all overflow-hidden">
                    {/* ✅ LOGO UPLOAD KARKE YAHAN PATH DO */}
                    <img 
                      src={l2} 
                      alt="Ownsite Technology Logo" 
                      className="w-full h-full object-contain p-3"
                    />
                    {/* Agar logo nahi hai to ye fallback text rahega */}
                    {/* <div className="text-4xl md:text-5xl font-bold text-emerald-400">O</div> */}
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-slate-100 text-center">
                    Ownsite Technology
                  </h3>
                  <p className="text-xs md:text-sm text-slate-400 text-center mt-1">
                    & Consultancy
                  </p>
                </div>

                {/* NaacHelios */}
                <div className="group flex flex-col items-center justify-center p-6 md:p-8 bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 hover:border-sky-400/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(56,189,248,0.25)] hover:-translate-y-1">
                  <div className="w-24 h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center bg-slate-800/50 rounded-xl border border-slate-700 group-hover:border-sky-400/50 transition-all overflow-hidden">
                    {/* ✅ LOGO UPLOAD KARKE YAHAN PATH DO */}
                    <img 
                      src={l1}
                      alt="NaacHelios Logo" 
                      className="w-full h-full object-contain p-3"
                    />
                    {/* Agar logo nahi hai to ye fallback text rahega */}
                    {/* <div className="text-4xl md:text-5xl font-bold text-sky-400">NH</div> */}
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-slate-100 text-center">
                    NaacHelios
                  </h3>
                  <p className="text-xs md:text-sm text-slate-400 text-center mt-1">
                    Educational Services
                  </p>
                </div>

                {/* ✅ Add More Associations - Template */}
                {/* 
                <div className="group flex flex-col items-center justify-center p-6 md:p-8 bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 hover:border-purple-400/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)] hover:-translate-y-1">
                  <div className="w-24 h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center bg-slate-800/50 rounded-xl border border-slate-700 group-hover:border-purple-400/50 transition-all overflow-hidden">
                    <img 
                      src="/path/to/partner-logo.png" 
                      alt="Partner Logo" 
                      className="w-full h-full object-contain p-3"
                    />
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-slate-100 text-center">
                    Partner Name
                  </h3>
                  <p className="text-xs md:text-sm text-slate-400 text-center mt-1">
                    Partner Description
                  </p>
                </div>
                */}
              </div>

              {/* Optional: Description text */}
              <p className="text-center text-slate-400 text-sm md:text-base mt-8 md:mt-10 max-w-3xl mx-auto">
                We collaborate with leading organizations to provide the best educational experience and opportunities for our students.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-slate-950 border-b border-slate-800">
          <div className="w-full px-3 sm:px-4 lg:px-8 py-10 md:py-14">
            <WorkingProcess />
          </div>
        </section>

        {/* Trending courses */}
        <section className="bg-slate-950">
          <div className="w-full px-3 sm:px-4 lg:px-8 pb-12 md:pb-16">
            <TrendingCourses />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
