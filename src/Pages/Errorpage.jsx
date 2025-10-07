import React from 'react';

export default function ErrorPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-base-200 to-base-100 text-center p-6 font-serif">
      <div className="bg-base-100 shadow-xl rounded-2xl p-10 border border-base-300 max-w-2xl">
        <h1 className="text-7xl font-bold text-error mb-3 tracking-wider drop-shadow">404</h1>
        <h2 className="text-3xl mb-4 text-primary font-semibold">Lost in the Library</h2>
        <p className="text-base-content/80 mb-6 leading-relaxed">
          Seems like the page you were looking for has wandered off the shelf. <br />
          Maybe it’s hiding between the dusty old classics or taking a nap in the poetry section.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <button onClick={() => window.location.href = '/'} className="btn btn-primary rounded-xl px-6 normal-case">Return Home</button>
          <button onClick={() => window.location.href = '/books'} className="btn btn-outline rounded-xl px-6 normal-case">Explore Library</button>
        </div>

        <div className="mt-10">
          <div className="w-48 h-48 mx-auto">
            <svg viewBox="0 0 200 200" className="w-full h-full opacity-90">
              <defs>
                <linearGradient id="bookGradient" x1="0" x2="1">
                  <stop offset="0" stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#F472B6" />
                </linearGradient>
              </defs>
              <rect x="20" y="30" width="160" height="120" rx="10" fill="url(#bookGradient)" opacity="0.2" />

              {/* Open Book */}
              <path d="M40 40 h50 a10 10 0 0 1 10 10 v80 a10 10 0 0 1 -10 10 h-50 z" fill="#fff8f2" stroke="#e5d3b3" strokeWidth="2" />
              <path d="M110 40 h50 a10 10 0 0 1 10 10 v80 a10 10 0 0 1 -10 10 h-50 z" fill="#fff8f2" stroke="#e5d3b3" strokeWidth="2" />

              {/* Pages */}
              <path d="M65 50 q10 5 0 10 q10 5 0 10 q10 5 0 10" stroke="#d6bfa0" fill="none" strokeWidth="1.5" />
              <path d="M135 50 q-10 5 0 10 q-10 5 0 10 q-10 5 0 10" stroke="#d6bfa0" fill="none" strokeWidth="1.5" />

              {/* Feather pen */}
              <path d="M100 70 q30 -40 50 -10 q-15 30 -50 10" fill="#fde68a" stroke="#facc15" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        <p className="mt-8 text-sm text-base-content/60 italic">
          “Every lost page is just waiting to be found again.”
        </p>
      </div>
    </div>
  );
}
