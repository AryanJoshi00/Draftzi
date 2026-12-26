import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getDocTypesByProfession } from "../lib/documentTypes";
import { pressable } from "../lib/pressable";
import "./DocumentCardScroller.css";

// Smooth easing function for better animation feel
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const sections = [
  { id: "lawyers", title: "For Lawyers", subtitle: "Notices, deeds and agreements for everyday practice", cards: getDocTypesByProfession("lawyer") },
  { id: "cas", title: "For CAs/CSs", subtitle: "Resolutions, minutes and statutory paperwork", cards: getDocTypesByProfession("Chartered Accountant") },
  { id: "hrs", title: "For HRs", subtitle: "Letters for every stage of employment", cards: getDocTypesByProfession("HR manager") },
];

export default function DocumentCardScroller() {
  const navigate = useNavigate();
  const sectionsRef = useRef([]);
  const penRef = useRef(null);
  const labelRef = useRef(null);

  const movePen = (e) => {
    penRef.current.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`;
    labelRef.current.style.transform = `translate(${e.clientX + 15}px, ${e.clientY - 15}px)`;
  };
  const showPen = (e) => {
    movePen(e);
    penRef.current.classList.add("pen-visible");
    labelRef.current.classList.add("pen-visible");
  };
  const hidePen = () => {
    penRef.current.classList.remove("pen-visible");
    labelRef.current.classList.remove("pen-visible");
  };

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          sectionsRef.current.forEach((section) => {
            if (!section) return;
            
            const track = section.querySelector('.cards-track');
            if (!track) return;

            const rect = section.getBoundingClientRect();
            
            // Check if section is in viewport
            if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
              // Calculate progress with smoother easing
              const rawProgress = Math.max(0, Math.min(1, -rect.top / (section.offsetHeight - window.innerHeight)));
              const progress = easeOutCubic(rawProgress);
              
              const cards = track.querySelectorAll('.card');
              const cardWidth = cards.length > 0 ? cards[0].offsetWidth : 300;
              const gap = 32;
              const containerWidth = section.offsetWidth;
              const paddingWidth = containerWidth * 0.1; // 5vw on each side = 10vw total
              const visibleWidth = containerWidth - paddingWidth;
              const totalWidth = (cardWidth + gap) * cards.length;
              const maxTranslateX = Math.max(0, totalWidth - visibleWidth);
              const translateX = -(maxTranslateX * progress);
              
              // Apply smooth transform with parallax
              track.style.transform = `translateX(${translateX}px) translateZ(0)`;
            }
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Cards move with the page scroll, so tabbing to one scrolls the page until it shows
  const handleCardFocus = (e, sectionIndex, cardIndex, count) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    const section = sectionsRef.current[sectionIndex];
    const progress = 1 - Math.cbrt(1 - cardIndex / (count - 1));
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + 1 + progress * (section.offsetHeight - window.innerHeight - 2), behavior: "instant" });
  };

  return (
    <>
      {sections.map((section, sectionIndex) => (
        <div 
          key={section.id}
          className="section-wrapper" 
          data-section={section.id}
          ref={el => sectionsRef.current[sectionIndex] = el}
        >
          <div className="section-sticky">
            <div className="section-header">
              <h2 className="section-title">{section.title}</h2>
              <p className="section-subtitle">{section.subtitle}</p>
            </div>
            <div className="cards-container">
              <div className="cards-track">
                {section.cards.map((card, cardIndex) => (
                  <div 
                    key={card.name}
                    className="card"
                    {...pressable(() => navigate("/drafting", { state: { doc: card } }))}
                    aria-label={`Draft: ${card.name}`}
                    onMouseEnter={showPen}
                    onMouseMove={movePen}
                    onMouseLeave={hidePen}
                    onFocus={(e) => handleCardFocus(e, sectionIndex, cardIndex, section.cards.length)}
                  >
                    <div className="card-icon">{card.icon}</div>
                    <div className="card-title">{card.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Pen cursor and floating Draft text */}
      <div className="custom-cursor" ref={penRef} aria-hidden="true"></div>
      <div className="floating-draft-text" ref={labelRef} aria-hidden="true">Draft →</div>
    </>
  );
}