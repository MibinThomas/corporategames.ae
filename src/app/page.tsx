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
            <a href="https://s7group.ae" target="_blank" rel="noopener noreferrer" className={styles.logoLink}>
              <Image 
                src="/assets/S7group.svg" 
                alt="S7 Group Logo" 
                width={140} 
                height={42} 
                className={styles.logoImage}
                priority
              />
            </a>
          </div>

          <nav className={styles.navigation}>
            <a href="#ownership" className={styles.navLink}>Ownership</a>
            <a href="#about" className={styles.navLink}>About S7</a>
            <a href="#coming-soon" className={styles.navLink}>Coming Soon</a>
            <a href="#contact" className={styles.navLink}>Contact</a>
          </nav>

          <div className={styles.headerCta}>
            <a 
              href="https://s7group.ae/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.btnHeader}
            >
              Visit S7 Group
            </a>
          </div>

          <button 
            className={styles.menuButton} 
            onClick={toggleMobileMenu} 
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <a href="#ownership" className={styles.mobileNavLink} onClick={closeMobileMenu}>Ownership</a>
        <a href="#about" className={styles.mobileNavLink} onClick={closeMobileMenu}>About S7</a>
        <a href="#coming-soon" className={styles.mobileNavLink} onClick={closeMobileMenu}>Coming Soon</a>
        <a href="#contact" className={styles.mobileNavLink} onClick={closeMobileMenu}>Contact</a>
        <a 
          href="https://s7group.ae/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className={styles.mobileCtaLink} 
          onClick={closeMobileMenu}
        >
          Visit S7 Group
        </a>
      </aside>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroVideoBg}>
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className={styles.heroVideo}
            src="https://s7group.ae/assets/video/s7_video.mp4"
          />
          <div className={styles.heroVideoOverlay} />
        </div>
        <div className={styles.heroContent}>
          <div className={`${styles.heroLeft} animate-fade-in`}>
            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              OFFICIAL DOMAIN NOTICE
            </div>
            <h1 className={styles.heroTitle}>
              Corporate Games <span className={styles.highlightText}>UAE</span>
            </h1>
            <h2 className={styles.heroSubtitle}>
              Owned by S7 Group
            </h2>
            <p className={styles.heroDescription}>
              corporategames.ae is officially owned by S7 Group — a Dubai-based group creating culture-led experiences across sport, communities, corporates, education, lifestyle, and events.
            </p>
            <div className={styles.ctaGroup}>
              <a 
                href="https://s7group.ae/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.btnPrimary}
              >
                Visit S7 Group
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a 
                href="https://s7group.ae/contact/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.btnSecondary}
              >
                Contact S7
              </a>
            </div>
          </div>

          <div className={`${styles.heroRight} animate-fade-in delay-1`}>
            <div className={styles.glowOverlay} />
            <div className={styles.heroBrandCard}>
              <div className={styles.brandTagline}>We Create Culture</div>
              <div className={styles.brandTaglineSub}>It Moves Everything We Do.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Repeating Brand Line Marquee */}
      <section className={styles.marqueeSection}>
        <div className={styles.marqueeWrapper}>
          <div className={styles.marqueeContent}>
            <span>WE CREATE CULTURE. IT MOVES EVERYTHING WE DO. ✦&nbsp;</span>
            <span>WE CREATE CULTURE. IT MOVES EVERYTHING WE DO. ✦&nbsp;</span>
            <span>WE CREATE CULTURE. IT MOVES EVERYTHING WE DO. ✦&nbsp;</span>
            <span>WE CREATE CULTURE. IT MOVES EVERYTHING WE DO. ✦&nbsp;</span>
          </div>
          <div className={styles.marqueeContent} aria-hidden="true">
            <span>WE CREATE CULTURE. IT MOVES EVERYTHING WE DO. ✦&nbsp;</span>
            <span>WE CREATE CULTURE. IT MOVES EVERYTHING WE DO. ✦&nbsp;</span>
            <span>WE CREATE CULTURE. IT MOVES EVERYTHING WE DO. ✦&nbsp;</span>
            <span>WE CREATE CULTURE. IT MOVES EVERYTHING WE DO. ✦&nbsp;</span>
          </div>
        </div>
      </section>

      {/* Official Ownership Section */}
      <section id="ownership" className={styles.section}>
        <div className={styles.ownershipContainer}>
          <div className={styles.noticeCard}>
            <div className={styles.verifiedBadgeContainer}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 11 11 13 15 9"></polyline>
              </svg>
            </div>
            <h2 className={styles.noticeTitle}>Official Ownership</h2>
            <p className={styles.noticeText}>
              This domain, <span className={styles.noticeHighlight}>corporategames.ae</span>, is officially owned and managed by <span className={styles.noticeHighlight}>S7 Group</span>.
            </p>
            <p className={styles.noticeText}>
              Any future platform, campaign, or initiative launched under this domain will be connected to S7 Group’s wider mission of creating culture-led experiences through sport, community, and corporate engagement.
            </p>
            <div className={styles.noticeFooter}>
              <svg className={styles.noticeFooterIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              <span>Verified Domain Assignment &bull; S7 Group Legal</span>
            </div>
          </div>
        </div>
      </section>

      {/* About S7 Group Section */}
      <section id="about" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Brand Philosophy</span>
          <h2 className={styles.sectionTitle}>We Create Culture</h2>
          <p className={styles.sectionDescription}>
            S7 Group brings governments, corporates, and communities together through purpose-led projects that shape experiences, build connection, and support the UAE’s future. The group works across culture, sport, sustainability, space, education, lifestyle, production, and active community experiences.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Card 1 */}
          <div className={styles.card}>
            <div className={styles.cardBgImage} style={{ backgroundImage: 'url("https://s7group.ae/assets/images/our-services/service-culture.png")' }} />
            <div className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                <path d="M2 12h20"></path>
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Culture & Experience</h3>
            <p className={styles.cardText}>
              Corporate and community experiences designed to build connection, loyalty, and lasting impact.
            </p>
          </div>

          {/* Card 2 */}
          <div className={styles.card}>
            <div className={styles.cardBgImage} style={{ backgroundImage: 'url("https://s7group.ae/assets/images/our-services/service-sports-facility.png")' }} />
            <div className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Sports & Active Communities</h3>
            <p className={styles.cardText}>
              Sports-led initiatives, events, and programs that bring people together through movement and participation.
            </p>
          </div>

          {/* Card 3 */}
          <div className={styles.card}>
            <div className={styles.cardBgImage} style={{ backgroundImage: 'url("https://s7group.ae/assets/images/our-services/service-product-house.png")' }} />
            <div className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                <line x1="7" y1="2" x2="7" y2="22"></line>
                <line x1="17" y1="2" x2="17" y2="22"></line>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <line x1="2" y1="7" x2="7" y2="7"></line>
                <line x1="2" y1="17" x2="7" y2="17"></line>
                <line x1="17" y1="17" x2="22" y2="17"></line>
                <line x1="17" y1="7" x2="22" y2="7"></line>
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Production & Brand Experiences</h3>
            <p className={styles.cardText}>
              Creative production, storytelling, and activation support for memorable cultural and sports experiences.
            </p>
          </div>
        </div>
      </section>

      {/* S7 Divisions Section */}
      <section id="divisions" className={styles.section}>
        <div className={styles.sectionHeaderCenter}>
          <span className={styles.sectionTag}>Brand Ecosystem</span>
          <h2 className={styles.sectionTitle}>Divisions of S7</h2>
          <p className={styles.sectionDescription} style={{ maxWidth: "600px", margin: "0 auto" }}>
            Corporate Games UAE operates within S7 Group’s wider ecosystem of specialized divisions creating culture across the region.
          </p>
        </div>

        <div className={styles.divisionsGrid}>
          {/* Div 1 */}
          <div className={styles.divisionItem}>
            <div className={styles.divisionIcon}>
              <Image 
                src="/assets/S7-Corporate-logo.svg" 
                alt="Culture & Experience Logo" 
                width={120} 
                height={34} 
                className={styles.divisionLogoImage}
              />
            </div>
            <h4>Culture & Experience</h4>
          </div>
          {/* Div 2 */}
          <div className={styles.divisionItem}>
            <div className={styles.divisionIcon}>
              <Image 
                src="/assets/S7-Facility-logo.svg" 
                alt="Sports Facility Management Logo" 
                width={120} 
                height={34} 
                className={styles.divisionLogoImage}
              />
            </div>
            <h4>Sports Facility Management</h4>
          </div>
          {/* Div 3 */}
          <div className={styles.divisionItem}>
            <div className={styles.divisionIcon}>
              <Image 
                src="/assets/S7-Production-logo.svg" 
                alt="Production House Logo" 
                width={120} 
                height={34} 
                className={styles.divisionLogoImage}
              />
            </div>
            <h4>Production House</h4>
          </div>
          {/* Div 4 */}
          <div className={styles.divisionItem}>
            <div className={styles.divisionIcon}>
              <Image 
                src="/assets/s7-active-logo.svg" 
                alt="Active Logo" 
                width={120} 
                height={34} 
                className={styles.divisionLogoImage}
              />
            </div>
            <h4>Active</h4>
          </div>
          {/* Div 5 */}
          <div className={styles.divisionItem}>
            <div className={styles.divisionIcon}>
              <Image 
                src="/assets/s7-play-logo.svg" 
                alt="Play Logo" 
                width={120} 
                height={34} 
                className={styles.divisionLogoImage}
              />
            </div>
            <h4>Play</h4>
          </div>
          {/* Div 6 */}
          <div className={styles.divisionItem}>
            <div className={styles.divisionIcon}>
              <Image 
                src="/assets/s7-edu-logo.svg" 
                alt="Education Logo" 
                width={120} 
                height={34} 
                className={styles.divisionLogoImage}
              />
            </div>
            <h4>Education</h4>
          </div>
          {/* Div 7 */}
          <div className={styles.divisionItem}>
            <div className={styles.divisionIcon}>
              <Image 
                src="/assets/s7-life-logo.svg" 
                alt="Lifestyle Logo" 
                width={120} 
                height={34} 
                className={styles.divisionLogoImage}
              />
            </div>
            <h4>Lifestyle</h4>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section id="coming-soon" className={styles.section}>
        <div className={styles.comingSoon}>
          <div className={styles.comingSoonBgImage} style={{ backgroundImage: 'url("https://s7group.ae/assets/images/works/work-dpworld.webp")' }} />
          <div className={styles.comingSoonBadge}>
            Coming Soon
          </div>
          <h2 className={styles.comingSoonTitle}>Corporate Games UAE</h2>
          <p className={styles.comingSoonText}>
            A dedicated platform for corporate sports participation, employee engagement, tournaments, wellness activations, and culture-driven workplace experiences is being prepared under S7 Group.
          </p>
          <a 
            href="https://s7group.ae/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.btnPrimary}
          >
            Follow S7 Group
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.section}>
        <div className={styles.contact}>
          <h2 className={styles.contactTitle}>Start the Conversation</h2>
          <p className={styles.contactText}>
            For enquiries related to corporategames.ae, corporate sports events, partnerships, or S7 Group initiatives, please contact the official S7 Group team.
          </p>
          <a 
            href="https://s7group.ae/contact/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.btnPrimary}
          >
            Contact S7 Group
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
              <a href="https://s7group.ae" target="_blank" rel="noopener noreferrer">
                <Image 
                  src="/assets/S7group.svg" 
                  alt="S7 Group Logo" 
                  width={120} 
                  height={36} 
                  className={styles.footerLogo} 
                />
              </a>
              <p className={styles.footerBrandText}>
                Connecting governments, corporates, and communities across the UAE through premium culture, sport, and lifestyle experiences.
              </p>
            </div>
            
            <div className={styles.footerLinks}>
              <div className={styles.footerLinkCol}>
                <h4 className={styles.footerLinkTitle}>Official S7 Group</h4>
                <a href="https://s7group.ae/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>S7 Home</a>
                <a href="https://s7group.ae/about/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>About Us</a>
                <a href="https://s7group.ae/contact/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Contact Team</a>
              </div>
              <div className={styles.footerLinkCol}>
                <h4 className={styles.footerLinkTitle}>Socials</h4>
                <a href="https://www.instagram.com/s7culture?igsh=azR5anNiNm5rMWc%3D" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Instagram</a>
                <a href="https://www.linkedin.com/company/s7group/?originalSubdomain=ae" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>LinkedIn</a>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <div className={styles.footerBottomText}>
              <p suppressHydrationWarning>© {new Date().getFullYear()} S7 Group. All rights reserved.</p>
              <p style={{ marginTop: '0.25rem', opacity: 0.8 }}>
                corporategames.ae is officially owned and operated by S7 Group.
              </p>
            </div>
            <div>
              <a 
                href="https://s7group.ae" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.footerLink}
                style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
              >
                s7group.ae
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2 2V8a2 2 0 0 1 2-2h6"></path>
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
