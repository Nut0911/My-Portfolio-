import React from 'react';
import Link from 'next/link';

export default function Home() {
  const skills: string[] = [
    "HTML / CSS", "JavaScript" , "React / Next.js" , "Tailwind CSS", "C++", "Python", 
    "GIt / GitHub" , "Supabase / Firebase"
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-20 bg-slate-50">

      {/* Hero Section */}
      <header className="text-center md:text-left md:flex md:items-center md:justify-between gap-8 mb-16 bg-slate-50">
        <div className="md:w-2/3">
          <p className="text-indigo-600 font-bold text-base mb-2">Chos!, My name is Anousone Singsomphou</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
            Junior Software Developer
          </h1>
          <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl">
            I am dedicated to deverloping efficient, visually appealing web applications that meet real-world usage needs.
            I bring a continous learning approach to my work, collaborating with teams to create impactful solutions.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <Link href="/projectt" className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold shadow-sm hover:bg-indigo-700 transition">
              View My Projects
            </Link>

            <Link href="/contact" className="border border-slate-300 bg-white text-slate-700 px-6 py-3 rounded-lg shadow-sm hover:bg-slate-50 transition">
              Contact Me
            </Link>
          </div>
        </div>
        <div className="mt-8 md:mt-0 md:w-1/3 flex justify-center">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl bg-gradient-to-tr from-indigo-500 to-indigo-600 shadow-md flex items-center justify-center text-white text-base font-bold p-4 text-center">
            <img src="/1.jpeg" alt="proflie" className="w-full h-full rounded-2xl object-cover"/>
          </div>
        </div>
      </header>

      {/* Skills Section */}
      <section className="bg-white border border-slate-200 rounded-2xl p-8 md:p-10 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Skill and Expertise</h2>
        <p className="text-slate-600 mb-8 max-w-3xl leading-relaxed">
          I enjoy studying new technologies constantly, especially in managing efficirnt database structures
            and writing clean code to ensure systems can grow and be maintained easily over the long term.
        </p>
        <div className="flex flex-wrap gap-3">
          {skills.map((skil, index) => (
            <span key={index} className="bg-slate-50 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold border-slate-200 shadow-sm">
              {skil}
            </span>
          ))}
        </div>
      </section>

    </div>
  );
}