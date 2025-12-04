'use client';

import React, { useState, useRef, useEffect } from 'react';
import Footer from './components/Footer';

const CSS = `
/* Reset and base styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Arial', sans-serif;
    overflow: hidden;
    scroll-behavior: smooth;
}

/* Header */
header {
    position: fixed;
    top: 0;
    width: 100%;
    background-color: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    z-index: 10;
}

nav ul {
    list-style: none;
    display: flex;
    justify-content: center;
    padding: 1rem 0;
}

nav ul li {
    margin: 0 1rem;
}

nav a {
    color: #00ffff;
    text-decoration: none;
    text-shadow: 0 0 10px #00ffff;
    font-weight: bold;
    transition: color 0.3s;
}

nav a:hover {
    color: #00ff00;
    text-shadow: 0 0 10px #00ff00;
}

/* Sections */
section {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
}

section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(173, 216, 230, 0.3), rgba(144, 238, 144, 0.3), rgba(221, 160, 221, 0.3));
    z-index: -1;
}

/* Add subtle zen motifs */
section#service::after {
    content: '🌳';
    position: absolute;
    bottom: 10%;
    right: 10%;
    font-size: 4rem;
    opacity: 0.2;
    z-index: -1;
}

section#pricing::after {
    content: '🧘';
    position: absolute;
    bottom: 10%;
    left: 10%;
    font-size: 4rem;
    opacity: 0.2;
    z-index: -1;
}

section#booking::after {
    content: '📧';
    position: absolute;
    top: 10%;
    right: 10%;
    font-size: 4rem;
    opacity: 0.2;
    z-index: -1;
}

section#reviews::after {
    content: '⭐';
    position: absolute;
    top: 10%;
    left: 10%;
    font-size: 4rem;
    opacity: 0.2;
    z-index: -1;
}

.content {
    text-align: center;
    color: #fff;
    max-width: 800px;
    padding: 2rem;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
}

h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    text-shadow: 0 0 20px #ff00ff;
}

h2 {
    font-size: 2rem;
    margin-bottom: 1rem;
}

p, li {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
}

ul {
    list-style: none;
    padding: 0;
}

a {
    color: #00ffff;
    text-shadow: 0 0 10px #00ffff;
}

.reviews {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.review {
    margin: 1rem 0;
    padding: 1rem;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 5px;
    width: 100%;
    max-width: 600px;
}

cite {
    display: block;
    margin-top: 0.5rem;
    font-style: italic;
}

/* Footer removed from CSS as it's now a component */

/* Responsive design */
@media (max-width: 768px) {
    section {
        height: auto;
        min-height: 100vh;
        flex-direction: column;
        padding-top: 4rem;
    }

    .content {
        padding: 1rem;
        max-width: 100%;
    }

    h1 {
        font-size: 2rem;
    }

    nav ul {
        flex-direction: row;
        padding: 0.5rem 0;
    }

    nav ul li {
        margin: 0 0.5rem;
    }

    .reviews {
        padding: 0 1rem;
    }

    .review {
        max-width: 100%;
    }
}

/* Modal styles */
.modal {
    display: none;
    position: fixed;
    z-index: 1000;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(5px);
}

.modal-content {
    background: rgba(0, 0, 0, 0.9);
    margin: 15% auto;
    padding: 20px;
    border: 1px solid #00ffff;
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
    width: 80%;
    max-width: 500px;
    color: #fff;
    text-align: center;
}

.close {
    color: #aaa;
    float: right;
    font-size: 28px;
    font-weight: bold;
    cursor: pointer;
}

.close:hover,
.close:focus {
    color: #00ffff;
    text-decoration: none;
}

.modal-content h2 {
    font-size: 2rem;
    margin-bottom: 1rem;
    text-shadow: 0 0 20px #ff00ff;
}

.modal-content label {
    display: block;
    margin: 1rem 0 0.5rem 0;
    font-size: 1.1rem;
    text-align: left;
}

.modal-content input,
.modal-content textarea {
    width: 100%;
    padding: 0.5rem;
    margin-bottom: 1rem;
    border: 1px solid #00ffff;
    border-radius: 5px;
    background: rgba(255, 255, 255, 0.1);
    color: #fff;
    font-size: 1rem;
    box-sizing: border-box;
}

.modal-content input:focus,
.modal-content textarea:focus {
    outline: none;
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
}

.submit-btn {
    background: linear-gradient(45deg, #00ffff, #00ff00);
    border: none;
    color: #000;
    padding: 0.75rem 1.5rem;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 1rem;
    margin: 0.5rem 0;
    cursor: pointer;
    border-radius: 5px;
    transition: background 0.3s;
    font-weight: bold;
}

.submit-btn:hover {
    background: linear-gradient(45deg, #00ff00, #00ffff);
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
}

/* Responsive modal */
@media (max-width: 768px) {
    .modal-content {
        width: 90%;
        margin: 20% auto;
        padding: 15px;
    }
}

/* Mobile chunking */
.mobile-chunker {
    margin-top: var(--navbar-height);
    height: calc(100vh - var(--navbar-height));
    display: flex;
    flex-direction: column;
    pointer-events: auto;
}

.chunk-container {
    flex: 1;
    overflow-y: auto;
    padding: 2rem;
    color: #fff;
    max-width: 800px;
    margin: 0 auto;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
    pointer-events: auto;
}

.chunk-navigation {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    pointer-events: auto;
    z-index: 10;
}

.chunk-navigation button {
    background: linear-gradient(45deg, #00ffff, #00ff00);
    border: none;
    color: #000;
    padding: 0.5rem 1rem;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
    pointer-events: auto;
}

.chunk-navigation button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
}
`;

const MentoringApp: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', review: '' });
  
  const [isMobile, setIsMobile] = useState(false);
  const [sectionChunks, setSectionChunks] = useState<React.ReactElement[][]>([]);
  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [navbarHeight, setNavbarHeight] = useState(0);
  
  const serviceRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  useEffect(() => {
    const updateDimensions = () => {
      setViewportHeight(window.innerHeight);
      const navbar = document.getElementById('nav');
      if (navbar) {
        setNavbarHeight(navbar.offsetHeight);
        document.documentElement.style.setProperty('--navbar-height', `${navbar.offsetHeight}px`);
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);
  
  useEffect(() => {
    if (isMobile) {
      const availableHeight = viewportHeight - navbarHeight;
      const chunks: React.ReactElement[][] = [serviceContent, pricingContent, reviewsContent];
      setSectionChunks(chunks);
    } else {
      setSectionChunks([]);
    }
  }, [isMobile, viewportHeight, navbarHeight]);
  
  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    console.log('scrollToSection called, ref:', ref.current, 'isMobile:', isMobile);
    if (isMobile) {
      // Map sections to chunk indices
      if (ref === serviceRef) setCurrentChunkIndex(0);
      else if (ref === pricingRef) setCurrentChunkIndex(1);
      else if (ref === reviewsRef) setCurrentChunkIndex(2);
    } else {
      ref.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, review } = formData;
    if (!name.trim() || !email.trim() || !review.trim()) {
      alert('Please fill in all fields.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    const subject = encodeURIComponent('New Review Submission');
    const body = encodeURIComponent(`Name: ${name}\\nEmail: ${email}\\nReview: ${review}`);
    const mailtoLink = `mailto:zengodgr@zengod.gr?subject=${subject}&body=${body}`;
    window.open(mailtoLink);
    closeModal();
    setFormData({ name: '', email: '', review: '' });
  };

  const nextChunk = () => {
    console.log('nextChunk called, currentIndex:', currentChunkIndex, 'max:', sectionChunks.length - 1);
    if (currentChunkIndex < sectionChunks.length - 1) {
      setCurrentChunkIndex(currentChunkIndex + 1);
    }
  };

  const prevChunk = () => {
    console.log('prevChunk called, currentIndex:', currentChunkIndex);
    if (currentChunkIndex > 0) {
      setCurrentChunkIndex(currentChunkIndex - 1);
    }
  };

  const serviceContent = [
    <h1 key="service-title">Mentoring with a Zen Twist</h1>,
    <p key="service-p1">Experience personalized mentoring infused with zen principles for holistic growth.</p>,
    <p key="service-p2">Like paying somebody to be your friend for an hour or a day, and in the meantime ZenGodGR assists you to fully open your mindset and help you find solutions wherever there are hurdles and blockages.</p>,
    <p key="service-p3">One door closes, unlimited open.</p>,
    <p key="service-p4">Enjoy the moment, just be.</p>,
    <p key="service-p5">Plan ahead.</p>,
    <p key="service-p6">Learn from the past.</p>,
    <p key="service-p7">Live as if it is your last day and dream as if you will live forever.</p>
  ];

  const pricingContent = [
    <h1 key="pricing-title">Pricing</h1>,
    <p key="pricing-p1">5€ per hour</p>,
    <p key="pricing-p2">Affordable zen mentoring to support your journey.</p>
  ];

  const reviewsContent = [
    <h1 key="reviews-title">Reviews</h1>,
    <div key="reviews-container" className="reviews">
      <div className="review">
        <p>"This mentoring helped me find inner peace. Highly recommend!"</p>
        <cite>- John D.</cite>
      </div>
      <div className="review">
        <p>"A unique blend of zen and practical advice. Life-changing."</p>
        <cite>- Sarah M.</cite>
      </div>
      <div className="review">
        <p>"The sessions brought clarity and calm to my busy life."</p>
        <cite>- Mike R.</cite>
      </div>
    </div>,
    <button key="submit-review-btn" id="submit-review-btn" className="submit-btn" onClick={openModal}>Submit Your Review</button>
  ];

  const mobileUI = (
    <div className="mobile-chunker">
      <div className="chunk-container">
        {sectionChunks[currentChunkIndex]}
      </div>
      <div className="chunk-navigation">
        <button onClick={prevChunk} disabled={currentChunkIndex === 0}>Previous</button>
        <span>{currentChunkIndex + 1} / {sectionChunks.length}</span>
        <button onClick={nextChunk} disabled={currentChunkIndex === sectionChunks.length - 1}>Next</button>
      </div>
    </div>
  );

  const desktopUI = (
    <main>
      <section id="service" ref={serviceRef}>
        <div className="content">
          <h1>Mentoring with a Zen Twist</h1>
          <p>Experience personalized mentoring infused with zen principles for holistic growth.</p>
          <p>Like paying somebody to be your friend for an hour or a day, and in the meantime ZenGodGR assists you to fully open your mindset and help you find solutions wherever there are hurdles and blockages.</p>
          <p>One door closes, unlimited open.</p>
          <p>Enjoy the moment, just be.</p>
          <p>Plan ahead.</p>
          <p>Learn from the past.</p>
          <p>Live as if it is your last day and dream as if you will live forever.</p>
        </div>
      </section>

      <section id="pricing" ref={pricingRef}>
        <div className="content">
          <h1>Pricing</h1>
          <p>5€ per hour</p>
          <p>Affordable zen mentoring to support your journey.</p>
        </div>
      </section>

      <section id="reviews" ref={reviewsRef}>
        <div className="content">
          <h1>Reviews</h1>
          <div className="reviews">
            <div className="review">
              <p>"This mentoring helped me find inner peace. Highly recommend!"</p>
              <cite>- John D.</cite>
            </div>
            <div className="review">
              <p>"A unique blend of zen and practical advice. Life-changing."</p>
              <cite>- Sarah M.</cite>
            </div>
            <div className="review">
              <p>"The sessions brought clarity and calm to my busy life."</p>
              <cite>- Mike R.</cite>
            </div>
          </div>
          <button id="submit-review-btn" className="submit-btn" onClick={openModal}>Submit Your Review</button>
        </div>
      </section>
    </main>
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <header id="nav">
        <nav>
          <ul>
            <li><a href="#service" onClick={(e) => { e.preventDefault(); scrollToSection(serviceRef); }}>S</a></li>
            <li><a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection(pricingRef); }}>P</a></li>
            <li><a href="#reviews" onClick={(e) => { e.preventDefault(); scrollToSection(reviewsRef); }}>R</a></li>
          </ul>
        </nav>
      </header>

      {isMobile ? mobileUI : desktopUI}

      <footer>
        <Footer />
      </footer>

      {modalOpen && (
        <div className="modal" onClick={(e) => { if ((e.target as HTMLElement).className === 'modal') closeModal(); }}>
          <div className="modal-content">
            <span className="close" onClick={closeModal}>&times;</span>
            <h2>Submit Your Review</h2>
            <form id="review-form" onSubmit={handleSubmit}>
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} />
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} />
              <label htmlFor="review">Review:</label>
              <textarea id="review" name="review" value={formData.review} onChange={handleInputChange}></textarea>
              <button type="submit" className="submit-btn">Submit Review</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default MentoringApp;
