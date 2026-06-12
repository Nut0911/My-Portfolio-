import React from 'react';

export default function Contact() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-12 text-center">
            <div className="max-w-2xl mx-auto">
                <span className="text-3xl uppercase tracking-widest font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    Contact Me
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 mb-4">                    
                    Are you ready to work together?
                </h1>
                <p className="text-slate-600 mb-12 leading-relaxed">
                    If you have a project in mind or just want to say hi, feel free to reach out! I am always open to new opportunities and collaborations. Let us create something amazing together.
                </p>

                <div className="grid md:grid-cols-2 gap-6 max-w-xl mx-auto text-left">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <span className="text-slate-400 block text-xs uppercase tracking-wider mb-1 font-semibold ">
                            Email for work inquiries
                        </span>
                        <a href="mailto:Anousone.nut@gmail.com" className="text-lg text-indigo-600 hover:underline font-medium break-all">
                            Anousone.nut@gmail.com
                        </a>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <span className="text-slate-400 block text-xs uppercase tracking-wider mb-1 font-semibold">
                            Github Repository
                        </span>
                        <a href="https://github.com/Nut0911" target="_blank" rel="noreferrer" className="text-lg text-indigo-600 hover:underline font-medium font-mono">
                            github.com/Nut0911
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}