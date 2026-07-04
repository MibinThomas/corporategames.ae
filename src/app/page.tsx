"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContainer}>
          <div className={styles.logoArea}>
            <a href="https://sport7uae.com" target="_blank" rel="noopener noreferrer" className={styles.logoLink}>
              {/* Reference the Logo provided in public/assets */}
              <Image 
                src="/assets/Sport-7-logo-03.png" 
                alt="Sport 7 Logo" 
                width={170} 
                height={50} 
                className={styles.logoImage}
                priority
                onError={(e) => {
                  // Fallback in case of image load issues
                  e.currentTarget.style.display = "none";
                  const fallback = document.getElementById("logo-fallback");
                  if (fallback) fallback.style.display = "block";
                }}
              />
              <div id="logo-fallback" style={{ display: "none" }} className={styles.logoText}>
                SPORT<span className={styles.logoTextSpan}>7</span>
              </div>
            </a>
          </div>

          <nav className={styles.navigation}>
            <a href="#home" className={styles.navLink}>Home</a>
            <a href="#about" className={styles.navLink}>About Sports 7</a>
            <a href="#coming-soon" className={styles.navLink}>Coming Soon</a>
            <a href="#contact" className={styles.navLink}>Contact</a>
          </nav>

          <button 
            className={styles.menuButton} 
            onClick={toggleMobileMenu} 
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div 
        className={`${styles.overlay} ${mobileMenuOpen ? styles.overlayActive : ""}`} 
        onClick={closeMobileMenu}
      />
      <aside className={`${styles.mobileNav} ${mobileMenuOpen ? styles.mobileNavActive : ""}`}>
        <a href="#home" className={styles.mobileNavLink} onClick={closeMobileMenu}>Home</a>
        <a href="#about" className={styles.mobileNavLink} onClick={closeMobileMenu}>About Sports 7</a>
        <a href="#coming-soon" className={styles.mobileNavLink} onClick={closeMobileMenu}>Coming Soon</a>
        <a href="#contact" className={styles.mobileNavLink} onClick={closeMobileMenu}>Contact</a>
      </aside>

      {/* Hero Section */}
      <section id="home" className={`${styles.hero} ${styles.section}`}>
        {/* Background Action Video */}
        <div className={styles.heroVideoBg}>
          <iframe
            src="https://player.vimeo.com/video/953544105?autoplay=1&muted=1&background=1&loop=1&autopause=0"
            frameBorder="0"
            allow="autoplay; fullscreen"
            allowFullScreen
            title="SPORT7 Sports Agency Highlights"
          />
          <div className={styles.heroVideoOverlay} />
        </div>

        <div className={styles.heroContent}>
          <div className={`${styles.heroLeft} animate-fade-in`}>
            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              Official Domain Notice
            </div>
            <h1 className={styles.heroTitle}>
              Corporate Games <span className={styles.highlightText}>UAE</span>
            </h1>
            <h2 className={styles.heroSubtitle}>
              corporategames.ae is owned and managed by Sports 7 Group.
            </h2>
            <p className={styles.heroDescription}>
              Sports 7 Group brings companies, schools, communities, and individuals together through professionally planned sports events, active lifestyle management, and wellness experiences across the UAE.
            </p>
            <div className={styles.ctaGroup}>
              <a 
                href="https://sport7uae.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.btnPrimary}
              >
                Visit SPORT7
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a 
                href="https://sport7uae.com/contact-us/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.btnSecondary}
              >
                Contact Sports 7
              </a>
            </div>
          </div>

          <div className={`${styles.heroRight} animate-fade-in delay-1`}>
            <div className={styles.stadiumLines} />
            {/* Ownership Notice Card */}
            <div className={styles.noticeCard}>
              <div className={styles.verifiedBadgeContainer}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <polyline points="9 11 11 13 15 9"></polyline>
                </svg>
              </div>
              <h3 className={styles.noticeTitle}>Official Ownership</h3>
              <p className={styles.noticeText}>
                This domain, <span className={styles.noticeHighlight}>corporategames.ae</span>, is officially registered and owned by <span className={styles.noticeHighlight}>Sports 7 Group</span>.
              </p>
              <p className={styles.noticeText}>
                For corporate sports programs, events agency logistics, community sports bookings, and active lifestyle experiences, please reach out to SPORT7 through their official channel.
              </p>
              <div className={styles.noticeFooter}>
                <svg className={styles.noticeFooterIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <span>Verified Domain Assignment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>About Sports 7 Group</span>
          <h2 className={styles.sectionTitle}>Uniting People Through Sports</h2>
          <p className={styles.sectionDescription}>
            Founded in the UAE, Sports 7 Group is a sports events and facility management agency focused on active engagement. The group builds and supports employee wellness programs, inter-company tournaments, community sports activations, academies, and camps.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Card 1 */}
          <div className={`${styles.card} animate-fade-in`}>
            <div className={styles.cardBgImage} style={{ backgroundImage: 'url("https://sport7uae.com/wp-content/uploads/2024/06/Landing-Page-Events-Side-.jpg")' }} />
            <div className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Corporate Sports Events</h3>
            <p className={styles.cardText}>
              End-to-end planning, professional logistics, branding, and tournament execution designed to build strong corporate teamwork and employee engagement.
            </p>
          </div>

          {/* Card 2 */}
          <div className={`${styles.card} animate-fade-in delay-1`}>
            <div className={styles.cardBgImage} style={{ backgroundImage: 'url("https://sport7uae.com/wp-content/uploads/2024/06/School-Landing.jpg")' }} />
            <div className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c0 2 2.5 3 6 3s6-1 6-3v-5"></path>
              </svg>
            </div>
            <h3 className={styles.cardTitle}>School Sports Management</h3>
            <p className={styles.cardText}>
              Extracurricular activities (ECA), academy program design, facility bookings, and elite youth sports camps managed by licensed professionals.
            </p>
          </div>

          {/* Card 3 */}
          <div className={`${styles.card} animate-fade-in delay-2`}>
            <div className={styles.cardBgImage} style={{ backgroundImage: 'url("https://sport7uae.com/wp-content/uploads/2024/06/Landing-Page-Events-Side-.jpg")' }} />
            <div className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Community Engagement</h3>
            <p className={styles.cardText}>
              Dynamic sports experiences, fitness festivals, and community integration plans aimed at fostering active, healthy lifestyles across the UAE.
            </p>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section id="coming-soon" className={styles.section}>
        <div className={styles.comingSoon}>
          <div className={styles.comingSoonBgImage} style={{ backgroundImage: 'url("https://sport7uae.com/wp-content/uploads/2024/06/School-Landing.jpg")' }} />
          <div className={styles.comingSoonBadge}>
            Coming Soon
          </div>
          <h2 className={styles.comingSoonTitle}>Corporate Games UAE</h2>
          <p className={styles.comingSoonText}>
            A dedicated online hub for corporate sports leagues, workplace fitness challenges, tournament tracking, and employee sports registration is being crafted by Sports 7 Group.
          </p>
          <a 
            href="https://sport7uae.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.btnPrimary}
          >
            Explore Active Programs
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.section}>
        <div className={styles.contact}>
          <h2 className={styles.contactTitle}>Get Your Game On</h2>
          <p className={styles.contactText}>
            For domain inquiries or corporate sports collaboration opportunities across the GCC, reach out to the Sports 7 Group team directly on the main site.
          </p>
          <a 
            href="https://sport7uae.com/contact-us/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.btnPrimary}
          >
            Contact SPORT7
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <a href="https://sport7uae.com" target="_blank" rel="noopener noreferrer">
                <Image 
                  src="/assets/Sport-7-logo-03.png" 
                  alt="Sport 7 Logo" 
                  width={140} 
                  height={42} 
                  className={styles.footerLogo} 
                />
              </a>
              <p className={styles.footerBrandText}>
                Connecting companies, schools, and communities across the UAE through premium sports events and facility management.
              </p>
            </div>
            
            <div className={styles.footerLinks}>
              <div className={styles.footerLinkCol}>
                <h4 className={styles.footerLinkTitle}>Official Group Links</h4>
                <a href="https://sport7uae.com/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>SPORT7 Home</a>
                <a href="https://sport7uae.com/events/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Sports Events Agency</a>
                <a href="https://sport7uae.com/schools/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>School Management</a>
                <a href="https://sport7uae.com/contact-us/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Contact Team</a>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <div className={styles.footerBottomText}>
              <p suppressHydrationWarning>© {new Date().getFullYear()} Sports 7 Group. All rights reserved.</p>
              <p style={{ marginTop: '0.25rem', opacity: 0.8 }}>
                corporategames.ae is owned and operated by Sports 7 Group.
              </p>
            </div>
            <div>
              <a 
                href="https://sport7uae.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.footerLink}
                style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
              >
                sport7uae.com
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
