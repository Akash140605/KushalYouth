import TrendingCourses from "./HomePage/CoursesSection.jsx";
import Navbar from "./Shared/Navbar.jsx";
import WorkingProcess from "./HomePage/WorkProcess.jsx";
import Footer from "./Shared/Footer.jsx";
import HeroSection from "./HomePage/Hero.jsx";
import BannerCarousel from "./HomePage/Banner.jsx";

const HomePage = () => {
  const slides = [
    {
      heading: "Take Your Education To",
      subheading: "The Next",
      description:
        "The ultimate online learning platform that empowers you to unlock your full potential. Our cutting-edge LMS is designed to support your educational and professional goals.",
      imgSrc:
        "../../public/CL_2.jpg", // Replace with your own hosted image
      buttons: [
        { text: "Get Started", link: "/get-started", primary: true },
        { text: "Expert Mentor", link: "/mentors", primary: false },
      ],
    },
    {
      heading: "Build Skills With",
      subheading: "Hands-On Projects",
      description:
        "Gain practical experience through guided projects, exercises, and real-world case studies designed by industry experts.",
      imgSrc:
        "../../public/CL_1.jpg",
      buttons: [
        { text: "Start Building", link: "/projects", primary: true },
        { text: "Explore Now", link: "/explore", primary: false },
      ],
    },
    {
      heading: "Achieve Success With",
      subheading: "Expert Guidance",
      description:
        "Connect with mentors, get career advice, and grow your network. Your journey to success starts with the right support.",
      imgSrc:
        "../../public/CL_3.avif",
      buttons: [
        { text: "Find a Mentor", link: "/mentors", primary: true },
        { text: "Career Help", link: "/career", primary: false },
      ],
    },
  ];
  return (
    <div>
      <Navbar />
      
      <HeroSection/>
      <WorkingProcess />
      <TrendingCourses />
      <Footer />
    </div>
  );
};

export default HomePage;
