import { useState, useEffect, useRef } from "react";

const COLORS = {
  primary: "#0a6e6e",
  primaryLight: "#0d8a8a",
  primaryDark: "#074f4f",
  accent: "#e8f5f5",
  accentGold: "#f4a423",
  white: "#ffffff",
  dark: "#1a1a2e",
  gray: "#6b7280",
  lightGray: "#f8fafc",
  text: "#2d3748",
  textLight: "#718096",
};

const NAV_LINKS = [
  "Home",
  "About",
  "Services",
  "Doctors",
  "Departments",
  "Contact",
];

const SERVICES = [
  {
    icon: "🫀",
    title: "Cardiology",
    desc: "Advanced heart care with state-of-the-art diagnostics and treatment.",
  },
  {
    icon: "🧠",
    title: "Neurology",
    desc: "Expert neurological care for brain, spine, and nervous system disorders.",
  },
  {
    icon: "🦷",
    title: "Dental Care",
    desc: "Complete oral health services from checkups to complex procedures.",
  },
  {
    icon: "👁️",
    title: "Ophthalmology",
    desc: "Comprehensive eye care including LASIK and retinal treatments.",
  },
  {
    icon: "🩺",
    title: "General Medicine",
    desc: "Primary healthcare for all ages with compassionate doctors.",
  },
  {
    icon: "🦴",
    title: "Orthopedics",
    desc: "Bone, joint, and muscle care with advanced surgical options.",
  },
];

const DOCTORS = [
  {
    name: "Dr. Rafiq Ahmed",
    specialty: "Cardiologist",
    exp: "15 Yrs Exp",
    rating: "4.9",
    img: "RA",
  },
  {
    name: "Dr. Sumaiya Khan",
    specialty: "Neurologist",
    exp: "12 Yrs Exp",
    rating: "4.8",
    img: "SK",
  },
  {
    name: "Dr. Arif Hossain",
    specialty: "Orthopedic",
    exp: "10 Yrs Exp",
    rating: "4.7",
    img: "AH",
  },
  {
    name: "Dr. Nadia Islam",
    specialty: "Pediatrician",
    exp: "8 Yrs Exp",
    rating: "4.9",
    img: "NI",
  },
];

const STATS = [
  { value: "25+", label: "Years of Excellence" },
  { value: "150+", label: "Expert Doctors" },
  { value: "50K+", label: "Patients Served" },
  { value: "98%", label: "Satisfaction Rate" },
];

const TESTIMONIALS = [
  {
    name: "Karim Uddin",
    text: "Excellent care and professional staff. I fully recovered thanks to the amazing doctors here.",
    rating: 5,
  },
  {
    name: "Fatema Begum",
    text: "The hospital facilities are world-class. Doctors are very attentive and caring.",
    rating: 5,
  },
  {
    name: "Rahim Chowdhury",
    text: "Best healthcare experience I've ever had. Highly recommend to everyone.",
    rating: 5,
  },
];

const DEPARTMENTS = [
  "Emergency",
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Oncology",
  "Radiology",
  "Dermatology",
  "Gynecology",
  "ENT",
  "Urology",
  "Psychiatry",
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Nunito:wght@300;400;500;600;700&display=swap');
 
  * { margin: 0; padding: 0; box-sizing: border-box; }
 
  body { font-family: 'Nunito', sans-serif; color: #2d3748; overflow-x: hidden; }
 
  .hospital-app { min-height: 100vh; }
 
  /* NAVBAR */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    background: rgba(255,255,255,0.95); backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(10,110,110,0.1);
    transition: all 0.3s ease; padding: 0 1rem;
  }
  .navbar.scrolled { box-shadow: 0 4px 20px rgba(10,110,110,0.15); }
  .nav-inner {
    max-width: 1200px; margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between;
    height: 70px;
  }
  .logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
  .logo-icon {
    width: 42px; height: 42px; background: #0a6e6e;
    border-radius: 12px; display: flex; align-items: center; justify-content: center;
    font-size: 20px; color: white;
  }
  .logo-text { font-family: 'Playfair Display', serif; font-size: 1.3rem; color: #0a6e6e; font-weight: 700; }
  .logo-sub { font-size: 0.65rem; color: #6b7280; letter-spacing: 2px; text-transform: uppercase; }
 
  .nav-links { display: flex; gap: 2rem; list-style: none; }
  .nav-links a {
    text-decoration: none; color: #2d3748; font-weight: 500; font-size: 0.9rem;
    position: relative; padding-bottom: 4px; transition: color 0.3s;
  }
  .nav-links a::after {
    content: ''; position: absolute; bottom: 0; left: 0;
    width: 0; height: 2px; background: #0a6e6e; transition: width 0.3s;
  }
  .nav-links a:hover { color: #0a6e6e; }
  .nav-links a:hover::after { width: 100%; }
 
  .nav-cta {
    background: #0a6e6e; color: white; border: none; padding: 10px 20px;
    border-radius: 25px; font-size: 0.85rem; font-weight: 600; cursor: pointer;
    transition: all 0.3s; white-space: nowrap;
  }
  .nav-cta:hover { background: #074f4f; transform: translateY(-1px); box-shadow: 0 4px 15px rgba(10,110,110,0.3); }
 
  .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 5px; background: none; border: none; }
  .hamburger span { width: 24px; height: 2px; background: #0a6e6e; border-radius: 2px; transition: all 0.3s; }
 
  .mobile-menu {
    display: none; position: fixed; top: 70px; left: 0; right: 0;
    background: white; box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    padding: 1.5rem; z-index: 999;
  }
  .mobile-menu.open { display: block; }
  .mobile-menu ul { list-style: none; display: flex; flex-direction: column; gap: 1rem; }
  .mobile-menu a { text-decoration: none; color: #2d3748; font-weight: 500; font-size: 1rem; padding: 0.5rem 0; display: block; border-bottom: 1px solid #f0f0f0; }
  .mobile-menu .nav-cta { width: 100%; margin-top: 1rem; text-align: center; }
 
  /* HERO */
  .hero {
    min-height: 100vh; padding-top: 70px;
    background: linear-gradient(135deg, #f0fafa 0%, #e8f5f5 50%, #d4eeee 100%);
    display: flex; align-items: center; position: relative; overflow: hidden;
  }
  .hero::before {
    content: ''; position: absolute; top: -50%; right: -20%;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(10,110,110,0.08) 0%, transparent 70%);
    border-radius: 50%;
  }
  .hero-inner {
    max-width: 1200px; margin: 0 auto; padding: 4rem 1.5rem;
    display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;
  }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(10,110,110,0.1); color: #0a6e6e;
    padding: 6px 16px; border-radius: 20px; font-size: 0.8rem; font-weight: 600;
    margin-bottom: 1rem; letter-spacing: 1px; text-transform: uppercase;
  }
  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.2rem, 4vw, 3.5rem); font-weight: 700;
    color: #1a1a2e; line-height: 1.2; margin-bottom: 1.5rem;
  }
  .hero h1 span { color: #0a6e6e; }
  .hero p { color: #6b7280; font-size: 1.05rem; line-height: 1.8; margin-bottom: 2rem; }
  .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
  .btn-primary {
    background: #0a6e6e; color: white; padding: 14px 28px;
    border-radius: 30px; border: none; font-size: 0.95rem; font-weight: 600;
    cursor: pointer; transition: all 0.3s; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
  }
  .btn-primary:hover { background: #074f4f; transform: translateY(-2px); box-shadow: 0 8px 25px rgba(10,110,110,0.3); }
  .btn-outline {
    background: transparent; color: #0a6e6e; padding: 14px 28px;
    border-radius: 30px; border: 2px solid #0a6e6e; font-size: 0.95rem; font-weight: 600;
    cursor: pointer; transition: all 0.3s; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
  }
  .btn-outline:hover { background: #0a6e6e; color: white; }
 
  .hero-visual { position: relative; display: flex; justify-content: center; }
  .hero-card-main {
    background: white; border-radius: 24px; padding: 2rem;
    box-shadow: 0 20px 60px rgba(10,110,110,0.15); max-width: 340px; width: 100%;
  }
  .hero-img-circle {
    width: 120px; height: 120px; border-radius: 50%; margin: 0 auto 1rem;
    background: linear-gradient(135deg, #0a6e6e, #0d8a8a);
    display: flex; align-items: center; justify-content: center; font-size: 3.5rem;
    box-shadow: 0 10px 30px rgba(10,110,110,0.3);
  }
  .badge-floating {
    position: absolute; background: white; border-radius: 14px; padding: 10px 14px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.12); display: flex; align-items: center; gap: 8px; font-size: 0.8rem;
  }
  .badge-floating.top-right { top: 20px; right: -20px; }
  .badge-floating.bottom-left { bottom: 30px; left: -20px; }
 
  /* STATS */
  .stats-bar {
    background: #0a6e6e; padding: 2.5rem 1.5rem;
  }
  .stats-inner {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem;
  }
  .stat-item { text-align: center; padding: 1rem; }
  .stat-value { font-size: clamp(1.8rem, 3vw, 2.5rem); font-weight: 700; color: white; font-family: 'Playfair Display', serif; }
  .stat-label { color: rgba(255,255,255,0.75); font-size: 0.85rem; margin-top: 4px; }
 
  /* SECTION COMMON */
  .section { padding: 5rem 1.5rem; }
  .section-alt { background: #f8fafc; }
  .section-center { text-align: center; max-width: 600px; margin: 0 auto 3rem; }
  .section-tag {
    color: #0a6e6e; font-size: 0.8rem; font-weight: 700; letter-spacing: 2px;
    text-transform: uppercase; margin-bottom: 0.75rem;
  }
  .section-title {
    font-family: 'Playfair Display', serif; font-size: clamp(1.8rem, 3vw, 2.5rem);
    font-weight: 700; color: #1a1a2e; margin-bottom: 1rem; line-height: 1.3;
  }
  .section-title span { color: #0a6e6e; }
  .section-desc { color: #6b7280; line-height: 1.7; }
  .container { max-width: 1200px; margin: 0 auto; }
 
  /* SERVICES */
  .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
  .service-card {
    background: white; border-radius: 20px; padding: 2rem;
    border: 1px solid rgba(10,110,110,0.08); transition: all 0.3s;
    cursor: pointer;
  }
  .service-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(10,110,110,0.12); border-color: rgba(10,110,110,0.2); }
  .service-icon {
    width: 64px; height: 64px; background: linear-gradient(135deg, #e8f5f5, #d4eeee);
    border-radius: 16px; display: flex; align-items: center; justify-content: center;
    font-size: 1.8rem; margin-bottom: 1.2rem;
  }
  .service-title { font-size: 1.1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 0.5rem; }
  .service-desc { color: #6b7280; font-size: 0.9rem; line-height: 1.6; }
  .service-link { color: #0a6e6e; font-size: 0.85rem; font-weight: 600; margin-top: 1rem; display: inline-flex; align-items: center; gap: 4px; cursor: pointer; }
 
  /* DOCTORS */
  .doctors-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
  .doctor-card {
    background: white; border-radius: 20px; overflow: hidden;
    border: 1px solid rgba(10,110,110,0.08); transition: all 0.3s;
  }
  .doctor-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(10,110,110,0.12); }
  .doctor-img {
    height: 180px; background: linear-gradient(135deg, #e8f5f5, #b2dfdf);
    display: flex; align-items: center; justify-content: center;
  }
  .doctor-avatar {
    width: 80px; height: 80px; border-radius: 50%;
    background: linear-gradient(135deg, #0a6e6e, #0d8a8a);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.3rem; font-weight: 700; color: white;
    box-shadow: 0 8px 20px rgba(10,110,110,0.3);
  }
  .doctor-info { padding: 1.2rem; }
  .doctor-name { font-weight: 700; color: #1a1a2e; margin-bottom: 4px; }
  .doctor-specialty { color: #0a6e6e; font-size: 0.85rem; font-weight: 600; }
  .doctor-meta { display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #f0f0f0; }
  .doctor-exp { color: #6b7280; font-size: 0.8rem; }
  .doctor-rating { background: #f4a423; color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.78rem; font-weight: 700; }
  .book-btn { width: 100%; margin-top: 0.8rem; background: #e8f5f5; color: #0a6e6e; border: none; padding: 8px; border-radius: 10px; font-weight: 600; font-size: 0.85rem; cursor: pointer; transition: all 0.3s; }
  .book-btn:hover { background: #0a6e6e; color: white; }
 
  /* DEPARTMENTS */
  .dept-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
  .dept-item {
    background: white; border-radius: 14px; padding: 1rem 1.2rem;
    border: 1px solid rgba(10,110,110,0.1); font-weight: 600; font-size: 0.9rem;
    color: #2d3748; cursor: pointer; transition: all 0.3s; text-align: center;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .dept-item:hover { background: #0a6e6e; color: white; transform: translateY(-3px); box-shadow: 0 8px 20px rgba(10,110,110,0.2); }
 
  /* APPOINTMENT */
  .appointment-section {
    background: linear-gradient(135deg, #0a6e6e 0%, #074f4f 100%);
    padding: 5rem 1.5rem; position: relative; overflow: hidden;
  }
  .appointment-section::before {
    content: ''; position: absolute; top: -100px; right: -100px;
    width: 400px; height: 400px; background: rgba(255,255,255,0.03);
    border-radius: 50%;
  }
  .appointment-inner {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;
  }
  .apt-text h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.8rem, 3vw, 2.5rem); color: white; margin-bottom: 1rem; }
  .apt-text p { color: rgba(255,255,255,0.75); line-height: 1.7; }
  .apt-features { margin-top: 2rem; display: flex; flex-direction: column; gap: 1rem; }
  .apt-feature { display: flex; align-items: center; gap: 12px; color: rgba(255,255,255,0.9); font-size: 0.95rem; }
  .apt-feature-icon { width: 36px; height: 36px; background: rgba(255,255,255,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
 
  .apt-form { background: white; border-radius: 24px; padding: 2rem; }
  .apt-form h3 { font-size: 1.2rem; font-weight: 700; color: #1a1a2e; margin-bottom: 1.5rem; }
  .form-group { margin-bottom: 1rem; }
  .form-group label { display: block; font-size: 0.85rem; font-weight: 600; color: #374151; margin-bottom: 6px; }
  .form-group input, .form-group select {
    width: 100%; padding: 10px 14px; border: 1.5px solid #e5e7eb;
    border-radius: 10px; font-size: 0.9rem; font-family: 'Nunito', sans-serif;
    transition: border-color 0.3s; outline: none; color: #2d3748;
  }
  .form-group input:focus, .form-group select:focus { border-color: #0a6e6e; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .submit-btn {
    width: 100%; background: #0a6e6e; color: white; padding: 12px;
    border: none; border-radius: 12px; font-size: 1rem; font-weight: 700;
    cursor: pointer; transition: all 0.3s; margin-top: 0.5rem;
    font-family: 'Nunito', sans-serif;
  }
  .submit-btn:hover { background: #074f4f; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(10,110,110,0.3); }
 
  /* TESTIMONIALS */
  .testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
  .testimonial-card {
    background: white; border-radius: 20px; padding: 2rem;
    border: 1px solid rgba(10,110,110,0.08); transition: all 0.3s;
  }
  .testimonial-card:hover { box-shadow: 0 10px 30px rgba(10,110,110,0.1); }
  .stars { color: #f4a423; font-size: 1.1rem; margin-bottom: 1rem; }
  .testimonial-text { color: #4b5563; line-height: 1.7; font-size: 0.95rem; margin-bottom: 1.2rem; font-style: italic; }
  .testimonial-author { display: flex; align-items: center; gap: 12px; }
  .author-avatar { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #0a6e6e, #0d8a8a); display: flex; align-items: center; justify-content: center; font-size: 1rem; font-weight: 700; color: white; }
  .author-name { font-weight: 700; color: #1a1a2e; font-size: 0.9rem; }
  .author-role { color: #6b7280; font-size: 0.8rem; }
 
  /* FOOTER */
  .footer { background: #0d1b2a; color: rgba(255,255,255,0.8); padding: 4rem 1.5rem 0; }
  .footer-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 3rem; padding-bottom: 3rem; }
  .footer-brand { }
  .footer-logo { font-family: 'Playfair Display', serif; font-size: 1.4rem; color: white; margin-bottom: 1rem; }
  .footer-desc { font-size: 0.9rem; line-height: 1.7; color: rgba(255,255,255,0.6); margin-bottom: 1.5rem; }
  .social-links { display: flex; gap: 10px; }
  .social-btn { width: 36px; height: 36px; background: rgba(255,255,255,0.1); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 0.9rem; cursor: pointer; transition: all 0.3s; }
  .social-btn:hover { background: #0a6e6e; }
  .footer-col h4 { color: white; font-weight: 700; margin-bottom: 1.2rem; font-size: 1rem; }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; }
  .footer-links a { color: rgba(255,255,255,0.6); text-decoration: none; font-size: 0.9rem; transition: color 0.3s; }
  .footer-links a:hover { color: #0a6e6e; }
  .footer-contact { display: flex; flex-direction: column; gap: 0.8rem; }
  .contact-item { display: flex; gap: 10px; font-size: 0.9rem; color: rgba(255,255,255,0.7); }
  .contact-icon { color: #0a6e6e; flex-shrink: 0; }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding: 1.5rem 0; max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
  .footer-bottom p { font-size: 0.85rem; color: rgba(255,255,255,0.5); }
 
  /* TOAST */
  .toast {
    position: fixed; bottom: 2rem; right: 2rem; background: #0a6e6e; color: white;
    padding: 1rem 1.5rem; border-radius: 14px; box-shadow: 0 10px 30px rgba(10,110,110,0.3);
    z-index: 9999; font-weight: 600; transform: translateY(100px); opacity: 0;
    transition: all 0.4s ease;
  }
  .toast.show { transform: translateY(0); opacity: 1; }
 
  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .services-grid { grid-template-columns: repeat(2, 1fr); }
    .doctors-grid { grid-template-columns: repeat(2, 1fr); }
    .dept-grid { grid-template-columns: repeat(3, 1fr); }
    .footer-inner { grid-template-columns: 1fr 1fr; gap: 2rem; }
  }
 
  @media (max-width: 768px) {
    .nav-links, .nav-cta { display: none; }
    .hamburger { display: flex; }
    .hero-inner { grid-template-columns: 1fr; text-align: center; gap: 2rem; padding: 3rem 1rem; }
    .hero-btns { justify-content: center; }
    .hero-visual { display: none; }
    .stats-inner { grid-template-columns: repeat(2, 1fr); }
    .services-grid { grid-template-columns: 1fr; }
    .doctors-grid { grid-template-columns: 1fr 1fr; }
    .dept-grid { grid-template-columns: repeat(2, 1fr); }
    .appointment-inner { grid-template-columns: 1fr; }
    .testimonials-grid { grid-template-columns: 1fr; }
    .footer-inner { grid-template-columns: 1fr; }
    .footer-bottom { flex-direction: column; text-align: center; }
  }
 
  @media (max-width: 480px) {
    .stats-inner { grid-template-columns: repeat(2, 1fr); }
    .doctors-grid { grid-template-columns: 1fr; }
    .dept-grid { grid-template-columns: repeat(2, 1fr); }
    .form-row { grid-template-columns: 1fr; }
    .hero h1 { font-size: 1.9rem; }
    .hero-btns { flex-direction: column; }
    .btn-primary, .btn-outline { justify-content: center; }
  }
 
  @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  .fade-in { animation: fadeInUp 0.6s ease forwards; }

  /* ===== PRO ANIMATION PACK ===== */

/* Scroll Reveal */
.reveal {
  opacity: 0;
  transform: translateY(60px);
  transition: all 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger Delay */
.reveal.delay-1 { transition-delay: 0.1s; }
.reveal.delay-2 { transition-delay: 0.2s; }
.reveal.delay-3 { transition-delay: 0.3s; }

/* Hero Floating */
@keyframes floatSmooth {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-14px); }
  100% { transform: translateY(0px); }
}
.hero-card-main {
  animation: floatSmooth 5s ease-in-out infinite;
}

/* Button Premium Click */
.btn-primary {
  position: relative;
  overflow: hidden;
}
.btn-primary:active {
  transform: scale(0.96);
}

/* Card Hover Upgrade */
.service-card:hover,
.doctor-card:hover,
.testimonial-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 25px 70px rgba(10,110,110,0.25);
}

/* Navbar Smooth */
.navbar {
  transition: all 0.4s ease;
}

/* Image / Avatar Pop */
.doctor-avatar {
  transition: transform 0.3s ease;
}
.doctor-card:hover .doctor-avatar {
  transform: scale(1.1);
}
`;

export default function HospitalTemplate() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", dept: "", date: "" });

  const revealRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.12 },
    );

    revealRefs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);

    if (el) {
      window.scrollTo({
        top: el.offsetTop - 70,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="hospital-app">
        {/* NAVBAR */}
        <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
          <div className="nav-inner">
            <div
              className="logo"
              onClick={() => scrollTo("hero")}
              style={{ cursor: "pointer" }}
            >
              <div className="logo-icon">🏥</div>
              <div>
                <div className="logo-text">MediCare</div>
                <div className="logo-sub">Hospital & Diagnostics</div>
              </div>
            </div>
            <ul className="nav-links">
              {[
                "hero",
                "services",
                "doctors",
                "departments",
                "appointment",
              ].map((s, i) => (
                <li key={s}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(s);
                    }}
                  >
                    {NAV_LINKS[i]}
                  </a>
                </li>
              ))}
            </ul>
            <button className="nav-cta" onClick={() => scrollTo("appointment")}>
              Book Appointment
            </button>
            <button
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
          <ul>
            {["hero", "services", "doctors", "departments", "appointment"].map(
              (s, i) => (
                <li key={s}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(s);
                    }}
                  >
                    {NAV_LINKS[i]}
                  </a>
                </li>
              ),
            )}
          </ul>
          <button className="nav-cta" onClick={() => scrollTo("appointment")}>
            📅 Book Appointment
          </button>
        </div>

        {/* HERO */}
        <section className="hero" id="hero">
          <div className="hero-inner">
            <div
              className="fade-in reveal"
              ref={(el) => (revealRefs.current[0] = el)}
            >
              <div className="hero-badge">
                ⚕️ &nbsp;Trusted Healthcare Since 1999
              </div>
              <h1>
                Your Health Is Our <span>Top Priority</span>
              </h1>
              <p>
                Experience world-class medical care with compassionate doctors,
                modern facilities, and cutting-edge treatments — all under one
                roof.
              </p>
              <div className="hero-btns">
                <button
                  className="btn-primary"
                  onClick={() => scrollTo("appointment")}
                >
                  📅 Book Appointment
                </button>
                <button
                  className="btn-outline"
                  onClick={() => scrollTo("services")}
                >
                  🔍 Our Services
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-card-main">
                <div className="hero-img-circle">👨‍⚕️</div>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontWeight: 700,
                      color: "#1a1a2e",
                      fontSize: "1.1rem",
                    }}
                  >
                    Dr. Ahmed Rafiq
                  </div>
                  <div
                    style={{
                      color: "#0a6e6e",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      marginBottom: "0.8rem",
                    }}
                  >
                    Chief Cardiologist
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "1.5rem",
                      fontSize: "0.85rem",
                      color: "#6b7280",
                    }}
                  >
                    <span>⭐ 4.9 Rating</span>
                    <span>15+ Yrs Exp</span>
                  </div>
                </div>
              </div>
              <div className="badge-floating top-right">
                <span style={{ fontSize: "1.2rem" }}>🟢</span>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      color: "#1a1a2e",
                    }}
                  >
                    24/7 Emergency
                  </div>
                  <div style={{ color: "#6b7280", fontSize: "0.75rem" }}>
                    Always Available
                  </div>
                </div>
              </div>
              <div className="badge-floating bottom-left">
                <span style={{ fontSize: "1.2rem" }}>👥</span>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      color: "#1a1a2e",
                    }}
                  >
                    50K+ Patients
                  </div>
                  <div style={{ color: "#6b7280", fontSize: "0.75rem" }}>
                    Treated Successfully
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <div className="stats-bar">
          <div className="stats-inner">
            {STATS.map((s) => (
              <div className="stat-item" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <section className="section" id="services">
          <div className="container">
            <div
              className="section-center reveal"
              ref={(el) => (revealRefs.current[1] = el)}
            >
              <div className="section-tag">Our Services</div>
              <h2 className="section-title">
                Comprehensive <span>Medical Services</span>
              </h2>
              <p className="section-desc">
                We provide a wide range of specialized medical services with
                state-of-the-art equipment and expert physicians.
              </p>
            </div>
            <div className="services-grid">
              {SERVICES.map((s, i) => (
                <div
                  className="service-card reveal delay-1"
                  key={s.title}
                  ref={(el) => (revealRefs.current[2 + i] = el)}
                >
                  <div className="service-icon">{s.icon}</div>
                  <div className="service-title">{s.title}</div>
                  <div className="service-desc">{s.desc}</div>
                  <div className="service-link">Learn More →</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DOCTORS */}
        <section className="section section-alt" id="doctors">
          <div className="container">
            <div className="section-center">
              <div className="section-tag">Our Team</div>
              <h2 className="section-title">
                Meet Our <span>Expert Doctors</span>
              </h2>
              <p className="section-desc">
                Our team of experienced doctors are dedicated to providing you
                the best healthcare experience.
              </p>
            </div>
            <div className="doctors-grid">
              {DOCTORS.map((d, i) => (
                <div
                  className="doctor-card reveal delay-2"
                  key={d.name}
                  ref={(el) => (revealRefs.current[20 + i] = el)}
                >
                  <div className="doctor-img">
                    <div className="doctor-avatar">{d.img}</div>
                  </div>
                  <div className="doctor-info">
                    <div className="doctor-name">{d.name}</div>
                    <div className="doctor-specialty">{d.specialty}</div>
                    <div className="doctor-meta">
                      <span className="doctor-exp">📅 {d.exp}</span>
                      <span className="doctor-rating">⭐ {d.rating}</span>
                    </div>
                    <button
                      className="book-btn"
                      onClick={() => scrollTo("appointment")}
                    >
                      Book Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DEPARTMENTS */}
        <section className="section" id="departments">
          <div className="container">
            <div className="section-center">
              <div className="section-tag">Departments</div>
              <h2 className="section-title">
                Our <span>Specialized Departments</span>
              </h2>
              <p className="section-desc">
                Explore our wide range of medical departments, each staffed by
                highly qualified specialists.
              </p>
            </div>
            <div className="dept-grid">
              {DEPARTMENTS.map((d, i) => (
                <div className="dept-item" key={d}>
                  <span>🏥</span>
                  {d}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* APPOINTMENT */}
        <section className="appointment-section" id="appointment">
          <div className="appointment-inner">
            <div className="apt-text">
              <div
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "0.8rem",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: "0.75rem",
                }}
              >
                Book Appointment
              </div>
              <h2>
                Schedule Your Visit <br />
                With Our Experts
              </h2>
              <p>
                Get a consultation with our specialists. We're here to provide
                you with the best healthcare solutions.
              </p>
              <div className="apt-features">
                {[
                  "No waiting — instant booking confirmation",
                  "Choose your preferred doctor & time",
                  "Online & In-person consultation available",
                ].map((f) => (
                  <div className="apt-feature" key={f}>
                    <div className="apt-feature-icon">✓</div>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="apt-form">
              <h3>📋 Book Appointment</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      placeholder="01927-907376"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <select
                    value={form.dept}
                    onChange={(e) => setForm({ ...form, dept: e.target.value })}
                    required
                  >
                    <option value="">Select department</option>
                    {DEPARTMENTS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Preferred Date</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) =>
                        setForm({ ...form, date: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Time Slot</label>
                    <select required>
                      <option value="">Select time</option>
                      <option>09:00 AM</option>
                      <option>11:00 AM</option>
                      <option>02:00 PM</option>
                      <option>04:00 PM</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="submit-btn">
                  ✅ Confirm Appointment
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section">
          <div className="container">
            <div className="section-center">
              <div className="section-tag">Testimonials</div>
              <h2 className="section-title">
                What Our <span>Patients Say</span>
              </h2>
              <p className="section-desc">
                Thousands of patients trust us for their healthcare needs.
                Here's what they have to say.
              </p>
            </div>
            <div className="testimonials-grid">
              {TESTIMONIALS.map((t, i) => (
                <div
                  className="testimonial-card reveal delay-3"
                  key={i}
                  ref={(el) => (revealRefs.current[40 + i] = el)}
                >
                  <div className="stars">{"★".repeat(t.rating)}</div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.name[0]}</div>
                    <div>
                      <div className="author-name">{t.name}</div>
                      <div className="author-role">Verified Patient</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <div className="footer-logo">🏥 MediCare Hospital</div>
              <p className="footer-desc">
                Providing compassionate, high-quality healthcare services to our
                community since 1999. Your health, our mission.
              </p>
              <div className="social-links">
                {["📘", "📸", "🐦", "▶️"].map((s, i) => (
                  <div className="social-btn" key={i}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                {[
                  "About Us",
                  "Services",
                  "Find a Doctor",
                  "Departments",
                  "Careers",
                  "News",
                ].map((l) => (
                  <li key={l}>
                    <a href="#">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h4>Services</h4>
              <ul className="footer-links">
                {[
                  "Emergency Care",
                  "Cardiology",
                  "Neurology",
                  "Pediatrics",
                  "Diagnostics",
                  "Surgery",
                ].map((l) => (
                  <li key={l}>
                    <a href="#">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact Us</h4>
              <div className="footer-contact">
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>123 Medical Street, Dhaka, Bangladesh</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span>+880 1927 907376</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <span>info@medicare.com.bd</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🕐</span>
                  <span>24/7 Emergency Services</span>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 MediCare Hospital. All rights reserved.</p>
            <p>Privacy Policy · Terms of Service · Sitemap</p>
          </div>
        </footer>

        {/* TOAST */}
        <div className={`toast${toast ? " show" : ""}`}>
          ✅ Appointment booked successfully! We'll call you soon.
        </div>
      </div>
    </>
  );
  ospital;
  n;
}
