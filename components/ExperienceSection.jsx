import React from 'react';
import PlaceImage from './PlaceImage.jsx';

export default function ExperienceSection() {
  return (
    <section className="experience-section section-wrap" id="experiences">
      <div className="section-heading experience-heading">
        <div><p className="eyebrow"><span className="eyebrow-line" />MORE THAN A CHECKLIST</p><h2>Come for the view.<br /><em>Stay for the feeling.</em></h2></div>
        <p className="section-description">Some of the best things in India aren’t pinned on a map. They’re the moments you didn’t plan for.</p>
      </div>
      <div className="experience-grid">
        <article className="experience-card experience-large"><PlaceImage src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85" alt="Intricate Indian temple architecture" loading="lazy" /><div className="experience-overlay"><span>01 / CULTURE</span><h3>Stories carved<br />in stone.</h3><p>Temples, forts and old cities—with a thousand years in the details.</p></div></article>
        <article className="experience-card"><PlaceImage src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1000&q=85" alt="Colorful Indian cuisine served on a traditional plate" loading="lazy" /><div className="experience-overlay"><span>02 / AT THE TABLE</span><h3>Follow your<br />appetite.</h3><p>Every region has a flavor worth traveling for.</p></div></article>
        <article className="experience-card"><PlaceImage src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85" alt="A scenic mountain landscape at golden hour" loading="lazy" /><div className="experience-overlay"><span>03 / OUT THERE</span><h3>Take the<br />long way.</h3><p>From high mountain passes to palm-lined backwaters.</p></div></article>
      </div>
    </section>
  );
}
