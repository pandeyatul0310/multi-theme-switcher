import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { FormData } from '../../types';
import styles from './ContactPage.module.css';

export const ContactPage: React.FC = () => {
  const { currentTheme } = useTheme();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitMessage, setSubmitMessage] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitMessage('Thank you! Your message has been sent successfully.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitMessage('Sorry, there was an error sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getPageClass = () => {
    return `${styles.contactPage} ${styles[currentTheme]}`;
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Us',
      details: 'contact@themestore.com',
      description: 'Drop us a line anytime'
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: '+1 (555) 123-4567',
      description: 'Mon-Fri 9AM-6PM EST'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      details: '123 Theme Street, Design City, DC 12345',
      description: 'Come say hello'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      details: 'Available 24/7',
      description: 'Instant support'
    }
  ];

  const faqs = [
    {
      question: 'How do I switch between themes?',
      answer: 'Simply use the dropdown menu in the header to select your preferred theme. Your choice will be saved automatically.'
    },
    {
      question: 'Are the themes mobile-friendly?',
      answer: 'Yes! All our themes are fully responsive and optimized for mobile, tablet, and desktop devices.'
    },
    {
      question: 'Can I customize the themes?',
      answer: 'Currently, we offer three carefully crafted themes. Custom theme options are planned for future releases.'
    }
  ];

  return (
    <div className={getPageClass()}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroContent}>
            <h1 className={styles.pageTitle}>Get In Touch</h1>
            <p className={styles.heroDescription}>
              Have questions, feedback, or just want to say hello? 
              We'd love to hear from you!
            </p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className={styles.contactMethodsSection}>
          <div className={styles.contactGrid}>
            {contactInfo.map((info, index) => (
              <div 
                key={index} 
                className={styles.contactCard}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.contactIcon}>{info.icon}</div>
                <div className={styles.contactDetails}>
                  <h3 className={styles.contactTitle}>{info.title}</h3>
                  <p className={styles.contactInfo}>{info.details}</p>
                  <p className={styles.contactDescription}>{info.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Main Content Grid */}
        <div className={styles.mainGrid}>
          {/* Contact Form */}
          <section className={styles.formSection}>
            <div className={styles.formContainer}>
              <h2 className={styles.sectionTitle}>Send us a Message</h2>
              <p className={styles.sectionDescription}>
                Fill out the form below and we'll get back to you within 24 hours.
              </p>
              
              <form onSubmit={handleSubmit} className={styles.contactForm}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.formLabel}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.formLabel}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={styles.formTextarea}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className={styles.submitSpinner}></span>
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>

                {submitMessage && (
                  <div className={`${styles.submitMessage} ${
                    submitMessage.includes('error') ? styles.errorMessage : styles.successMessage
                  }`}>
                    {submitMessage}
                  </div>
                )}
              </form>
            </div>
          </section>

          {/* FAQ Section */}
          <section className={styles.faqSection}>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            <div className={styles.faqList}>
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={styles.faqItem}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <h3 className={styles.faqQuestion}>{faq.question}</h3>
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className={styles.additionalInfo}>
              <h3>Need More Help?</h3>
              <p>
                Check out our documentation or reach out to our support team. 
                We're here to make your experience amazing!
              </p>
              <div className={styles.infoActions}>
                <button className={styles.infoButton}>View Documentation</button>
                <button className={styles.infoButton}>Join Community</button>
              </div>
            </div>
          </section>
        </div>

        {/* Map Section (Placeholder) */}
        <section className={styles.mapSection}>
          <div className={styles.mapContainer}>
            <div className={styles.mapPlaceholder}>
              <span className={styles.mapIcon}>🗺️</span>
              <h3>Find Us Here</h3>
              <p>123 Theme Street, Design City, DC 12345</p>
              <button className={styles.mapButton}>Get Directions</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};