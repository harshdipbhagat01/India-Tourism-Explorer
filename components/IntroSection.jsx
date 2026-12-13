import React from 'react';

export default function IntroSection() {
  return (
    <section className="intro section-wrap" id="about">
      <p className="eyebrow"><span className="eyebrow-line" />THE ART OF GETTING LOST</p>
      <div className="intro-content">
        <h2>One country.<br /><em>A million ways to feel.</em></h2>
        <div className="intro-aside"><p>India doesn’t ask you to choose between ancient and alive, quiet and colorful, mountains and sea. It gives you all of it—often on the same day.</p><a className="text-link" href="#experiences">Get to know India <span>↗</span></a></div>
      </div>
      <div className="stats-row">
        <div><strong>40+</strong><span>UNESCO World Heritage Sites</span></div>
        <div><strong>28</strong><span>States, each a world of its own</span></div>
        <div><strong>1,000s</strong><span>Of stories waiting to be found</span></div>
      </div>
    </section>
  );
}
