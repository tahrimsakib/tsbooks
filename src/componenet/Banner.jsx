import React from "react";

const Banner = () => {
  return (
    <div>
      <div
        className="hero min-h-screen"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1470&q=80)",
        }}
      >
        <div className="hero-overlay bg-[#2e1f18]/60 backdrop-blur-sm"></div>
        <div className="hero-content text-center text-amber-50 font-serif">
          <div className="max-w-md">
            <h1 className="mb-5 text-6xl font-bold text-amber-200 drop-shadow-lg">
              Lost in Pages
            </h1>
            <p className="mb-6 text-lg text-amber-100/90 leading-relaxed italic">
              Every story whispers your name, every chapter waits for your
              touch. Let’s find the magic tucked between the lines ✨
            </p>
            <button className="btn btn-outline btn-accent rounded-xl border-amber-300 text-amber-100 hover:bg-amber-300 hover:text-[#2e1f18] transition-all">
              Back to Library
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
