"use client";
import Image from "next/image";
import { Outfit } from "next/font/google";
import { Mail, Linkedin, PhoneCall } from "lucide-react";

const outfit = Outfit({ subsets: ["latin"], weight: "700" });

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white px-8 py-7">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold"></h1>
        <div className="flex gap-4">
          <a href="/meetings" className="bg-white text-black px-5 py-2 rounded-full font-medium hover:opacity-80">
            Let’s Talk
          </a>
          {/* <button className="bg-white/10 px-5 py-2 rounded-full border border-white/20 font-medium hover:bg-white/20">
            Menu
          </button> */}
        </div>
      </div>


      <div className="flex flex-wrap mb-10">
        <div className="w-full md:w-full">
          <h2
            className={`${outfit.className} text-[50px] md:text-[120px] font-bold stroke-text text-center`}
          >
            Haris Iqbal
          </h2>
        </div>
      </div>


<div className="flex flex-col md:flex-row items-center justify-center  bg-black text-white">
  {/* Left – Biography */}
  <div className="order-2 md:order-1 w-full md:w-1/3 flex justify-center md:justify-end mb-8 md:mb-0">
    <div className="space-y-6 max-w-md px-6 md:px-0 text-center md:text-left">
      <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
        👋 Hey there! I’m a Full-Stack Web Developer with 5 years of experience building fast, modern, and user-friendly digital solutions — from front-end design to back-end development.  
        <br /><br />
        💡 Have a project in mind? Let’s connect and bring it to life!
      </p>



      <div>
        
          <div className="flex justify-center md:justify-start gap-3">
            {/* Upwork */}
            <a
              href="https://www.upwork.com/freelancers/~0143a88f88af0ddeb6"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
            >
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v5a3 3 0 0 0 6 0V7h1l4 6c.824 1.319 1.945 2 3.5 2a3.5 3.5 0 0 0 0-7c-2.027 0-3.137 1.006-3.5 3c-.242 1.33-.908 3.996-2 8"></path></svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/haris-iqbal-4337461bb/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
            >
              <Linkedin size={20} />
            </a>

            {/* Email */}
            <a
              href="mailto:ranaharisiqbal951@gmail.com"
              className="bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
            >
              <Mail size={20} />
            </a>

            {/* Book a Call */}
            <a
              href="/meetings"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full font-medium transition transform hover:scale-105 whitespace-nowrap"
            >
              <PhoneCall size={18} className="text-white" />
              <span>Book a Call</span>
            </a>


          </div>
      </div>
    </div>
  </div>

  {/* Middle – Profile Picture */}
  <div className="order-1 md:order-2 w-full md:w-1/3 flex justify-center mb-8 md:mb-0">
    <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden shadow-lg">
      <Image
        src="/images/profile.jpeg"
        alt="Haris Iqbal"
        fill
        className="object-cover"
      />
    </div>
  </div>

  {/* Right – Skills */}
  <div className="order-3 md:w-1/3 flex justify-center md:justify-start">
    <div className="max-w-md px-6 md:px-0 text-center md:text-left">
      <h3 className="font-bold uppercase text-sm mb-4 tracking-wide">Skills</h3>
      <div className="flex flex-wrap justify-center md:justify-start gap-3">
        {[
          ".NET MVC",
          ".NET Core",
          "SilverStripe CMS",
          "WordPress",
          "Next.js",
          "Angular.js",
          "React.js",
          "MySQL",
          "SQL Server"
        ].map((skill) => (
          <span
            key={skill}
            className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  </div>
</div>

{/* Featured Work Section */}
<section className="mt-16  py-12">
  <h2 className="text-3xl font-bold mb-10 text-center text-white">
    Featured Work
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {/* Project 1 */}
    <div className="bg-white/10 shadow-lg rounded-2xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:bg-gray-700">
      <img
        src="/images/logofosroc-cropped.svg"
        alt="Project 1 Logo"
        className="w-20 h-20 mx-auto mb-4 transition-transform duration-300 hover:rotate-6"
      />
      <h3 className="text-xl font-semibold mb-2 text-white">Fosroc</h3>
      <p className="text-sm text-gray-300 mb-3">
        A professional corporate website for Fosroc, showcasing their construction chemicals, solutions, and projects with a modern, responsive design.
      </p>
      <p className="text-sm font-medium text-blue-400 mb-4">
        Built with: SilverStripe CMS, MySQL
      </p>
      <a
        href="https://www.fosroc.com/"
        target="_blank"
        className="inline-block text-blue-400 font-semibold hover:text-blue-500 transition-colors duration-300"
      >
        Visit Project →
      </a>
    </div>

    {/* Project 2 */}
    <div className="bg-white/10 shadow-lg rounded-2xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:bg-gray-700">
      <img
        src="/images/SK-logo.webp"
        alt="Project 2 Logo"
        className="w-20 h-20 mx-auto mb-4 transition-transform duration-300 hover:rotate-6"
      />
      <h3 className="text-xl font-semibold mb-2 text-white">SK Motors</h3>
      <p className="text-sm text-gray-300 mb-3">
        SK Motors UAE’s website enables users to explore new and used cars with multiple filters, submit inquiries, and access a range of automotive services.
      </p>
      <p className="text-sm font-medium text-blue-400 mb-4">
        Built with: Wordpress CMS, MySQL
      </p>
      <a
        href="https://skmotorsdubai.com/"
        target="_blank"
        className="inline-block text-blue-400 font-semibold hover:text-blue-500 transition-colors duration-300"
      >
        Visit Project →
      </a>
    </div>

    {/* Project 3 */}
<div className="bg-white/10 shadow-lg rounded-2xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:bg-gray-700">
      <img
        src="/images/HoneyLogo.png"
        alt="Project 3 Logo"
        className="w-15d h-15 mx-auto mb-4 transition-transform duration-300 hover:rotate-6"
      />
      <h3 className="text-xl font-semibold mb-2 text-white">Honey Motors</h3>
      <p className="text-sm text-gray-300 mb-3">
        Honey Motors lets users browse new and used cars with full specifications, download all images, and send inquiries easily.
      </p>
      <p className="text-sm font-medium text-blue-400 mb-4">
        Built with: ASP .NET MVC, SQL Server
      </p>
      <a
        href="https://honeymotors.ae/"
        target="_blank"
        className="inline-block text-blue-400 font-semibold hover:text-blue-500 transition-colors duration-300"
      >
        Visit Project →
      </a>
    </div>




    {/* Project 4 */}
    <div className="bg-white/10 shadow-lg rounded-2xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:bg-gray-700">
      <img
        src="/images/PhilippineEmbassylogo.webp"
        alt="Project 3 Logo"
        className="w-20d h-20 mx-auto mb-4 transition-transform duration-300 hover:rotate-6"
      />
      <h3 className="text-xl font-semibold mb-2 text-white">Philippine Embassy POS</h3>
      <p className="text-sm text-gray-300 mb-3">
        Philippine Embassy POS UAE helps manage embassy services efficiently, allowing staff to add new services, process sales, and generate reports.
      </p>
      <p className="text-sm font-medium text-blue-400 mb-4">
        Built with: .NET WinForms , SQL Server
      </p>
      {/* <a
        href="https://example.com"
        target="_blank"
        className="inline-block text-blue-400 font-semibold hover:text-blue-500 transition-colors duration-300"
      >
        Visit Project →
      </a> */}
    </div>


        {/* Project 5 */}
    <div className="bg-white/10 shadow-lg rounded-2xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:bg-gray-700">
      <img
        src="/images/dealersollogo.png"
        alt="Project 3 Logo"
        className="w-20d h-20 mx-auto mb-4 transition-transform duration-300 hover:rotate-6"
      />
      <h3 className="text-xl font-semibold mb-2 text-white">DealerSol ERP</h3>
      <p className="text-sm text-gray-300 mb-3">
        DealerSol is an ERP platform for the UAE automotive sector, helping businesses manage car inventory, sales, and customer inquiries efficiently.
      </p>
      <p className="text-sm font-medium text-blue-400 mb-4">
        Built with: .NET Core MVC, SQL Server
      </p>
      {/* <a
        href="https://example.com"
        target="_blank"
        className="inline-block text-blue-400 font-semibold hover:text-blue-500 transition-colors duration-300"
      >
        Visit Project →
      </a> */}
    </div>
  </div>



  
</section>


 {/* Footer directly here */}
      <footer className="relative  text-gray-300 mt-16 overflow-hidden">

      <div className="flex flex-wrap items-center">
        {/* Left Section */}
        <div className="w-1/3 p-2 text-left">
          <p className="text-sm">© 2025, Haris</p>
        </div>

        {/* Center Section */}
        <div className="w-1/3 p-2 text-center">
          <p className="text-sm">
            Made with <span className="text-red-500">♥</span> in Next.js, Tailwind & Sanity
          </p>
        </div>

        {/* Right Section */}
        <div className="w-1/3 p-2 flex justify-end">
          <div className="relative z-10 animate-float">
            <span className="text-2xl">👻</span>
          </div>
        </div>
      </div>






        {/* Inline animation styles */}
        <style jsx>{`
          @keyframes float {
            0% {
              transform: translate(-50%, 0);
            }
            50% {
              transform: translate(-50%, -15px);
            }
            100% {
              transform: translate(-50%, 0);
            }
          }

          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
        `}</style>
      </footer>
    </main>
  );
}
