import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function About(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title={`About - ${siteConfig.title}`}
      description="Learn about this project and its creator">
      <main className="container padding-vert--lg">
        <div className="row">
          <div className="col col--12">

            {/* Hero Section */}
            <div className="text--center margin-bottom--lg padding-horiz--md">
              <h1 className="hero__title" style={{fontSize: '2.8rem', fontWeight: '700', color: '#2c184b', marginBottom: '1rem'}}>
                About This Project
              </h1>
              <div style={{height: '4px', width: '80px', background: '#8a5ac5', margin: '0 auto 1.5rem', borderRadius: '2px'}}>
              </div>
              <p className="hero__subtitle" style={{fontSize: '1.3rem', color: '#555', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6'}}>
                A comprehensive educational resource for AI Engineering Students, Robotics Learners, and Developers exploring Physical AI & Humanoid Robotics
              </p>
            </div>

            {/* Project Overview Card */}
            <div className="row margin-bottom--lg padding-horiz--md">
              <div className="col col--12 col--6">
                <div className="card" style={{height: '100%', border: '1px solid #e0d6f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(138, 90, 197, 0.1)'}}>
                  <div className="card__header" style={{background: 'linear-gradient(135deg, #8a5ac5 0%, #6a3a9c 100%)', borderTopLeftRadius: '11px', borderTopRightRadius: '11px', padding: '1.2rem 1.5rem'}}>
                    <h2 className="card__title" style={{color: 'white', fontWeight: '600', margin: 0}}>Project Overview</h2>
                  </div>
                  <div className="card__body" style={{padding: '1.5rem'}}>
                    <p style={{lineHeight: '1.7', color: '#444', marginBottom: '1rem'}}>
                      This AI Robotics Book project was created as my first major project using SpecKit Plus,
                      a powerful framework for specification-driven development. The goal is to provide a
                      comprehensive guide to AI and Robotics technologies.
                    </p>
                    <p style={{lineHeight: '1.7', color: '#444'}}>
                      Built with Docusaurus, this platform combines technical documentation with interactive
                      learning experiences to make complex AI and robotics concepts accessible to learners of all levels.
                    </p>
                  </div>
                </div>
              </div>

              {/* Technology Stack Card */}
              <div className="col col--12 col--6">
                <div className="card" style={{height: '100%', border: '1px solid #e0d6f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(138, 90, 197, 0.1)'}}>
                  <div className="card__header" style={{background: 'linear-gradient(135deg, #8a5ac5 0%, #6a3a9c 100%)', borderTopLeftRadius: '11px', borderTopRightRadius: '11px', padding: '1.2rem 1.5rem'}}>
                    <h2 className="card__title" style={{color: 'white', fontWeight: '600', margin: 0}}>Technology Stack</h2>
                  </div>
                  <div className="card__body" style={{padding: '1.5rem'}}>
                    <ul style={{listStyle: 'none', padding: 0, margin: 0}}>
                      <li style={{padding: '0.5rem 0', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center'}}>
                        <span style={{color: '#8a5ac5', fontWeight: 'bold', marginRight: '0.75rem'}}>•</span>
                        <span>Docusaurus v3 for documentation</span>
                      </li>
                      <li style={{padding: '0.5rem 0', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center'}}>
                        <span style={{color: '#8a5ac5', fontWeight: 'bold', marginRight: '0.75rem'}}>•</span>
                        <span>React and TypeScript</span>
                      </li>
                      <li style={{padding: '0.5rem 0', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center'}}>
                        <span style={{color: '#8a5ac5', fontWeight: 'bold', marginRight: '0.75rem'}}>•</span>
                        <span>Docusaurus/Infima CSS for styling</span>
                      </li>
                      <li style={{padding: '0.5rem 0', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center'}}>
                        <span style={{color: '#8a5ac5', fontWeight: 'bold', marginRight: '0.75rem'}}>•</span>
                        <span>SpecKit Plus for project structure</span>
                      </li>
                      <li style={{padding: '0.5rem 0', display: 'flex', alignItems: 'center'}}>
                        <span style={{color: '#8a5ac5', fontWeight: 'bold', marginRight: '0.75rem'}}>•</span>
                        <span>Modern development practices</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* About the Creator Card */}
            <div className="margin-bottom--lg padding-horiz--md">
              <div className="card" style={{border: '1px solid #e0d6f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(138, 90, 197, 0.1)'}}>
                <div className="card__header" style={{background: 'linear-gradient(135deg, #8a5ac5 0%, #6a3a9c 100%)', borderTopLeftRadius: '11px', borderTopRightRadius: '11px', padding: '1.2rem 1.5rem'}}>
                  <h2 className="card__title" style={{color: 'white', fontWeight: '600', margin: 0}}>About the Creator</h2>
                </div>
                <div className="card__body" style={{padding: '1.5rem'}}>
                  <div className="row">
                    <div className="col col--12 col--2" style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                      <div className="avatar avatar--vertical" style={{textAlign: 'center', margin: '0 auto', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#f0e6f7', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <div className="avatar__intro">
                          <h3 className="avatar__name" style={{fontSize: '2.5rem', color: '#8a5ac5', margin: 0, fontFamily: "'Arial', sans-serif", fontWeight: '700'}}>H</h3>
                        </div>
                      </div>
                    </div>
                    <div className="col col--12 col--10">
                      <h3 style={{color: '#2c184b', fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: '600'}}>Hasnain</h3>
                      <p style={{marginBottom: '1rem', color: '#666', fontStyle: 'italic', fontSize: '1.1rem'}}>
                        Frontend Developer & Agentic AI Engineer
                      </p>
                      <p style={{lineHeight: '1.7', color: '#555', margin: 0}}>
                        I'm a passionate developer focused on creating beautiful, functional user interfaces
                        and implementing advanced AI systems. This project represents my first major endeavor
                        using SpecKit Plus and showcases my commitment to learning and building with cutting-edge technologies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Focus Areas Cards */}
            <div className="row margin-bottom--lg padding-horiz--md">
              <div className="col col--12 col--4">
                <div className="card" style={{height: '100%', border: '1px solid #e0d6f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(138, 90, 197, 0.1)', textAlign: 'center', padding: '1.5rem', background: 'linear-gradient(135deg, #f8f5ff 0%, #f0ebff 100%)'}}>
                  <h3 style={{color: '#2c184b', fontSize: '1.3rem', fontWeight: '600', marginBottom: '1rem'}}>Learning Focus</h3>
                  <p style={{color: '#555', fontSize: '1.1rem', margin: 0}}>AI & Robotics Education</p>
                </div>
              </div>
              <div className="col col--12 col--4">
                <div className="card" style={{height: '100%', border: '1px solid #e0d6f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(138, 90, 197, 0.1)', textAlign: 'center', padding: '1.5rem', background: 'linear-gradient(135deg, #f8f5ff 0%, #f0ebff 100%)'}}>
                  <h3 style={{color: '#2c184b', fontSize: '1.3rem', fontWeight: '600', marginBottom: '1rem'}}>Development</h3>
                  <p style={{color: '#555', fontSize: '1.1rem', margin: 0}}>Modern Web Technologies</p>
                </div>
              </div>
              <div className="col col--12 col--4">
                <div className="card" style={{height: '100%', border: '1px solid #e0d6f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(138, 90, 197, 0.1)', textAlign: 'center', padding: '1.5rem', background: 'linear-gradient(135deg, #f8f5ff 0%, #f0ebff 100%)'}}>
                  <h3 style={{color: '#2c184b', fontSize: '1.3rem', fontWeight: '600', marginBottom: '1rem'}}>AI Systems</h3>
                  <p style={{color: '#555', fontSize: '1.1rem', margin: 0}}>Agentic AI Engineering</p>
                </div>
              </div>
            </div>

            {/* Project Goals Card */}
            <div className="padding-horiz--md">
              <div className="card" style={{border: '1px solid #e0d6f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(138, 90, 197, 0.1)'}}>
                <div className="card__header" style={{background: 'linear-gradient(135deg, #8a5ac5 0%, #6a3a9c 100%)', borderTopLeftRadius: '11px', borderTopRightRadius: '11px', padding: '1.2rem 1.5rem'}}>
                  <h2 className="card__title" style={{color: 'white', fontWeight: '600', margin: 0}}>Project Goals</h2>
                </div>
                <div className="card__body" style={{padding: '1.5rem'}}>
                  <p style={{lineHeight: '1.7', color: '#555', marginBottom: '1rem'}}>
                    This project aims to bridge the gap between theoretical knowledge and practical application
                    in AI and robotics. By using SpecKit Plus for the first time, I've learned the importance
                    of structured development and specification-driven approaches.
                  </p>
                  <p style={{lineHeight: '1.7', color: '#555', margin: 0}}>
                    The goal is to create an accessible, comprehensive resource that helps others learn about
                    these fascinating technologies while demonstrating modern development practices and tools.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}