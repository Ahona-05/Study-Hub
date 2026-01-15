import React, { useState } from 'react';
import './HomePage.css';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('students');

  return (
    <div>
      {/* Hero Section - Original Design */}
      <div className="home-hero">
        <h1 className="home-title">Welcome to StudyHub</h1>
        <p className="home-sub">
          All-in-one learning companion for university students.
        </p>
        <div className="home-cta">
          <a href="/register" className="btn-primary">Register</a>
          <a href="/login" className="btn-ghost">Login</a>
        </div>
        <div className="features-grid">
          <div className="feature-card">Connect with Seniors</div>
          <div className="feature-card">Mentorship</div>
          <div className="feature-card">Study Resources</div>
          <div className="feature-card">Events & Workshops</div>
          <div className="feature-card">Collaborative Projects</div>
          <div className="feature-card">Achievements</div>
          <div className="feature-card">Community Challenges</div>
          <div className="feature-card">Developers</div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="info-banner">
        <div className="banner-container">
          <h3 className="banner-title">More Than Just a Study Platform</h3>
          <p className="banner-text">
            StudyHub is a comprehensive ecosystem designed to support every aspect of your university journey. From your first day on campus to your graduation ceremony, we provide the tools, connections, and resources you need to thrive academically and personally.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="section-title">
          <h2>Everything You Need in One Place</h2>
          <p>Comprehensive tools and features designed specifically for university students</p>
        </div>

        <div className="features-layout">
          <div className="feature-box">
            <div className="feature-icon-box">
              <svg viewBox="0 0 24 24">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3>Senior Mentorship</h3>
            <p>Connect with experienced students who understand your challenges. Get personalized guidance on courses, career planning, and campus life from those who've been there.</p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-box">
              <svg viewBox="0 0 24 24">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
              </svg>
            </div>
            <h3>Study Resources</h3>
            <p>Access a vast library of study materials including lecture notes, past exam papers, textbook solutions, and subject guides curated by top-performing students.</p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-box">
              <svg viewBox="0 0 24 24">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
            </div>
            <h3>Collaborative Projects</h3>
            <p>Find team members for assignments, research projects, or personal initiatives. Build your portfolio while developing essential teamwork and leadership skills.</p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-box">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <h3>Events & Workshops</h3>
            <p>Stay informed about academic seminars, skill-building workshops, career fairs, and networking events. Never miss an opportunity to learn and grow.</p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-box">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3>Progress Tracking</h3>
            <p>Monitor your academic journey with achievement badges, skill tracking, and goal setting features. Visualize your growth and stay motivated throughout your studies.</p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-box">
              <svg viewBox="0 0 24 24">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <h3>Community Forum</h3>
            <p>Engage in discussions, ask questions, and share knowledge with fellow students. Get quick answers and build lasting connections with your academic community.</p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="how-section">
        <div className="how-container">
          <div className="section-title">
            <h2>How StudyHub Works</h2>
            <p>Getting started is simple. Follow these steps to unlock your full potential</p>
          </div>

          <div className="steps-grid">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Create Your Profile</h3>
                <p>Sign up with your university email and build your academic profile. Tell us about your major, interests, and goals so we can personalize your experience.</p>
                <p>Set your preferences for mentorship, study groups, and the types of resources you're most interested in.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Explore & Connect</h3>
                <p>Browse through available mentors, study groups, and resources. Use our smart matching system to find seniors who share your academic interests.</p>
                <p>Join subject-specific communities, participate in discussions, and start building your network from day one.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Learn & Collaborate</h3>
                <p>Access curated study materials, attend virtual or in-person events, and work on collaborative projects with your peers.</p>
                <p>Schedule mentorship sessions, get feedback on your work, and continuously improve your academic performance.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Track Your Growth</h3>
                <p>Monitor your progress through our achievement system. Earn badges for completing courses, helping others, and reaching your academic milestones.</p>
                <p>Build a comprehensive portfolio that showcases your skills, projects, and contributions to the community.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Tabs */}
      <div className="benefits-section">
        <div className="section-title">
          <h2>Benefits for Everyone</h2>
          <p>Whether you're a freshman or a senior, StudyHub has something valuable for you</p>
        </div>

        <div className="tabs-container">
          <div className="tab-buttons">
            <button 
              className={`tab-btn ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => setActiveTab('students')}
            >
              For Students
            </button>
            <button 
              className={`tab-btn ${activeTab === 'mentors' ? 'active' : ''}`}
              onClick={() => setActiveTab('mentors')}
            >
              For Mentors
            </button>
            <button 
              className={`tab-btn ${activeTab === 'community' ? 'active' : ''}`}
              onClick={() => setActiveTab('community')}
            >
              For Community
            </button>
          </div>

          {activeTab === 'students' && (
            <div className="tab-content">
              <div className="benefits-grid">
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Better Academic Performance</h4>
                    <p>Access quality resources and guidance to improve your grades and understanding of subjects</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Build Strong Networks</h4>
                    <p>Connect with peers, seniors, and mentors who can support your academic and career journey</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Save Time</h4>
                    <p>Find study materials, answers, and guidance quickly without spending hours searching</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Career Preparation</h4>
                    <p>Develop skills through projects and workshops that prepare you for your future career</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mentors' && (
            <div className="tab-content">
              <div className="benefits-grid">
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Give Back</h4>
                    <p>Share your knowledge and experience to help the next generation of students succeed</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Develop Leadership</h4>
                    <p>Enhance your leadership and communication skills through mentoring others</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Earn Recognition</h4>
                    <p>Build your reputation and portfolio by contributing to the academic community</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Stay Connected</h4>
                    <p>Maintain meaningful relationships with your university community even after graduation</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'community' && (
            <div className="tab-content">
              <div className="benefits-grid">
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Stronger Academic Culture</h4>
                    <p>Foster a collaborative learning environment where knowledge sharing is celebrated</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Improved Student Success</h4>
                    <p>Higher retention rates and better academic outcomes through peer support systems</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Knowledge Preservation</h4>
                    <p>Build a lasting repository of institutional knowledge passed down through generations</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
                  </div>
                  <div className="benefit-text">
                    <h4>Enhanced Engagement</h4>
                    <p>More active and involved student body through community-driven initiatives</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Why Choose */}
      <div className="why-section">
        <div className="why-container">
          <div className="section-title">
            <h2>Why Choose StudyHub?</h2>
            <p>What makes us different from other platforms</p>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <h3>Built by Students, For Students</h3>
              <p>We understand your challenges because we've lived them. StudyHub is created by university students who know exactly what you need to succeed.</p>
            </div>
            <div className="why-card">
              <h3>Completely Free to Use</h3>
              <p>Access all features without any subscription fees. We believe quality education resources should be accessible to everyone.</p>
            </div>
            <div className="why-card">
              <h3>Privacy & Security First</h3>
              <p>Your data is protected with industry-standard security. We never share your information with third parties.</p>
            </div>
            <div className="why-card">
              <h3>Active & Growing Community</h3>
              <p>Join students already benefiting from peer support, mentorship, and collaborative learning.</p>
            </div>
            <div className="why-card">
              <h3>Quality-Verified Content</h3>
              <p>All study materials are reviewed and verified by top-performing students and academic mentors.</p>
            </div>
            <div className="why-card">
              <h3>Continuous Improvement</h3>
              <p>We regularly update features based on student feedback to ensure the platform evolves with your needs.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="team-section">
        <div className="team-container">
          <div className="team-title">
            <h2>Meet Our Developers</h2>
            <p>Passionate students dedicated to transforming university education</p>
          </div>

          <div className="team-grid">
            <div className="team-card">
              <div className="team-avatar">SA</div>
              <h4>Sayeda Farah Jabin Ahona</h4>
              <h3>mail:farahjabinahona@gmail.com</h3>
              <p>Frontend & Backend Developer</p>
            </div>
            <div className="team-card">
              <div className="team-avatar">AP</div>
              <h4>Anzuman Ara Prity</h4>
              <h3>mail:anzumprity56@gmail.com</h3>
              <p>Frontend Developer</p>
            </div>
            <div className="team-card">
              <div className="team-avatar">MT</div>
              <h4>Moriom Akther Tonni</h4>
              <h3>mail:moriomtonni084@gmail.com</h3>
              <p>Backend Developer.MySQL expertise</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your University Experience?</h2>
          <p>Join students who are already achieving more through collaborative learning and peer support</p>
          <a href="/register" className="btn-primary" style={{ fontSize: '18px', padding: '16px 40px' }}>Get Started Today</a>
        </div>
      </div>
    </div>
  );
}