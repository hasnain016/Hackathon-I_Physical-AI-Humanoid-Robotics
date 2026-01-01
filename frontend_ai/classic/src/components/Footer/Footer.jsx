import React from 'react';
import clsx from 'clsx';
import styles from './Footer.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

function Footer() {
  const { siteConfig } = useDocusaurusContext();

  const footerLinks = [
    {
      category: 'navigation',
      title: 'Navigation',
      links: [
        { text: 'Home', href: '/' },
        { text: 'About', href: '/about' },
        { text: 'Courses', href: '/docs/intro' },
        { text: 'Resources', href: '/docs/intro' },
      ]
    },
    {
      category: 'legal',
      title: 'Legal',
      links: [
        { text: 'Privacy Policy', href: '#' },
        { text: 'Terms of Service', href: '#' },
        { text: 'Cookie Policy', href: '#' },
      ]
    },
    {
      category: 'support',
      title: 'Support',
      links: [
        { text: 'Help Center', href: '#' },
        { text: 'Contact Us', href: '#' },
        { text: 'Community', href: '#' },
      ]
    }
  ];

  const socialLinks = [
    { platform: 'github', url: 'https://github.com', icon: 'GH' },
    { platform: 'twitter', url: 'https://twitter.com', icon: 'TW' },
    { platform: 'linkedin', url: 'https://linkedin.com', icon: 'IN' },
    { platform: 'discord', url: 'https://discord.com', icon: 'DC' },
  ];

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.footer__container}>
        <div className={styles.footer__top}>
          {footerLinks.map((category) => (
            <div key={category.category} className={styles.footer__column}>
              <h3 className={styles.footer__columnTitle}>{category.title}</h3>
              {category.links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className={styles.footer__link}
                  aria-label={`${link.text} link`}
                >
                  {link.text}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.footer__bottom}>
          <div className={styles.footer__social} role="navigation" aria-label="Social media links">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                className={styles.footer__socialLink}
                aria-label={`${social.platform} social link`}
              >
                {social.icon}
              </a>
            ))}
          </div>
          <p className={styles.footer__copyright}>
            © {new Date().getFullYear()} AI & Robotics Education Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default React.memo(Footer);