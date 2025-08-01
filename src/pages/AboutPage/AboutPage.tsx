import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './AboutPage.module.css';

export const AboutPage: React.FC = () => {
  const { currentTheme } = useTheme();

  const getPageClass = () => {
    return `${styles.aboutPage} ${styles[currentTheme]}`;
  };

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",     role: "UI/UX Designer",
      description: "Creative mind behind our beautiful themes",
      avatar: "👩‍💻"
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "Frontend Developer", 
      description: "Brings designs to life with clean code",
      avatar: "👨‍💻"
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "Product Manager",
      description: "Ensures amazing user experience",
      avatar: "👩‍💼"
    }
  ];

  const milestones = [
    {
      year: "2023",
      title: "Company Founded",
      description: "Started with a vision to revolutionize e-commerce design"
    },
    {
      year: "2024", 
      title: "Theme System Launch",
      description: "Introduced our innovative multi-theme switcher"
    },
    {
      year: "2025",
      title: "Global Expansion",
      description: "Serving customers worldwide with localized experiences"
    }
  ];

  return (
    <div className={getPageClass()}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroContent}>
            <h1 className={styles.pageTitle}>About Our Story</h1>
            <p className={styles.heroDescription}>
              We're passionate about creating exceptional e-commerce experiences 
              that adapt to every user's unique style and preferences.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className={styles.missionSection}>
          <div className={styles.missionGrid}>
            <div className={styles.missionContent}>
              <h2 className={styles.sectionTitle}>Our Mission</h2>
              <p className={styles.missionText}>
                To revolutionize online shopping by providing personalized, 
                beautiful, and intuitive experiences that make every customer 
                feel at home. We believe that great design should be accessible, 
                customizable, and delightful.
              </p>
              <div className={styles.valuesList}>
                <div className={styles.valueItem}>
                  <span className={styles.valueIcon}>🎨</span>
                  <div>
                    <h4>Design Excellence</h4>
                    <p>Every pixel crafted with care and purpose</p>
                  </div>
                </div>
                <div className={styles.valueItem}>
                  <span className={styles.valueIcon}>🚀</span>
                  <div>
                    <h4>Innovation First</h4>
                    <p>Pushing boundaries of what's possible</p>
                  </div>
                </div>
                <div className={styles.valueItem}>
                  <span className={styles.valueIcon}>❤️</span>
                  <div>
                    <h4>User Focused</h4>
                    <p>Your experience is our top priority</p>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.missionImage}>
              <div className={styles.imageCard}>
                <div className={styles.imagePlaceholder}>
                  <span>🏢</span>
                  <p>Our Creative Workspace</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className={styles.teamSection}>
          <h2 className={styles.sectionTitle}>Meet Our Team</h2>
          <p className={styles.sectionSubtitle}>
            The talented individuals making it all possible
          </p>
          <div className={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <div 
                key={member.id} 
                className={styles.teamCard}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={styles.memberAvatar}>
                  {member.avatar}
                </div>
                <div className={styles.memberInfo}>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                  <p className={styles.memberDescription}>{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline Section */}
        <section className={styles.timelineSection}>
          <h2 className={styles.sectionTitle}>Our Journey</h2>
          <div className={styles.timeline}>
            {milestones.map((milestone, index) => (
              <div 
                key={index} 
                className={styles.timelineItem}
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                <div className={styles.timelineMarker}>
                  <span className={styles.timelineYear}>{milestone.year}</span>
                </div>
                <div className={styles.timelineContent}>
                  <h3 className={styles.timelineTitle}>{milestone.title}</h3>
                  <p className={styles.timelineDescription}>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Join Our Journey</h2>
            <p className={styles.ctaDescription}>
              Ready to experience the future of e-commerce? Start exploring our 
              themes and find your perfect shopping style.
            </p>
            <div className={styles.ctaActions}>
              <button className={styles.primaryButton}>
                Start Shopping
              </button>
              <button className={styles.secondaryButton}>
                Contact Us
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};