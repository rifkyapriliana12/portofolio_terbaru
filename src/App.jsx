import { useState, useEffect, useRef, useCallback } from 'react';

const textData = {
  id: {
    nav: ["BERANDA", "TENTANG", "PENDIDIKAN", "KEAHLIAN", "PROYEK", "KONTAK"],
    subtitle: "WEBSITE & RPA DEVELOPER",
    aboutTitle: "Tentang Saya",
    aboutDesc: "Lulusan S1 Teknik Informatika Universitas Muhammadiyah Cirebon dengan spesialisasi di bidang Web Development dan Robotic Process Automation (RPA). Berpengalaman membangun full-stack e-commerce platform menggunakan Laravel, Tailwind CSS, dan Bun runtime dengan integrasi dual payment gateway (Midtrans & Xendit). Juga berhasil merancang aplikasi desktop drag & drop otomatisasi berbasis Python Selenium untuk mengotomatiskan operasional warehouse di Infor LN dan proses HR di Sunfish — mereduksi pekerjaan manual hingga 70%. Terbiasa dengan deployment dan manajemen server di lingkungan Linux Cloud VPS.",
    expTitle: "Pengalaman Kerja",
    exp1Role: "RPA Developer Intern - PT GS Battery (2025)",
    exp1Desc: "Membangun aplikasi desktop drag & drop otomatisasi berbasis Python Selenium dari nol. Mengotomatiskan proses warehouse, adjustment inventory di Infor LN, serta cuti & reimbursement di Sunfish — mengurangi pekerjaan manual hingga ~70%.",
    exp2Role: "Website Developer - PT Buana Sinergi Integrasi (2024)",
    exp2Desc: "Mengembangkan sistem manajemen inventaris berbasis web untuk memantau stok dan mencatat barang masuk/keluar.",
    eduTitle: "Pendidikan",
    edu1Role: "S1 Teknik Informatika",
    edu1Place: "Universitas Muhammadiyah Cirebon",
    edu1Year: "2021 - 2025",
    edu1Desc: "Memfokuskan studi pada Web Development dan Robotic Process Automation (RPA). Aktif dalam organisasi mahasiswa dan pengembangan diri di bidang teknologi.",
    certTitle: "Sertifikat & Pelatihan",
    cert1Role: "Sertifikat Magang RPA Developer",
    cert1Place: "PT GS Battery",
    cert1Year: "2025",
    cert2Role: "Sertifikat Kompetensi BNSP",
    cert2Place: "Badan Nasional Sertifikasi Profesi (BNSP)",
    cert2Year: "",
    btnDownload: "Unduh",
    skillsTitle: "Organisasi & Keahlian",
    orgTitle: "Pengalaman Organisasi",
    org1Role: "Ketua HIMASANTIKA (2022-2023)",
    org1Desc: "Memimpin himpunan mahasiswa Informatika dan mengoordinasikan kegiatan akademik serta non-akademik.",
    org2Role: "Kepala Divisi OSIS & MPK (2019-2020)",
    org2Desc: "Membantu penyelenggaraan program sekolah dan kegiatan siswa.",
    techTitle: "Keahlian Teknis",
    skillsList: ["Python", "PHP", "JavaScript", "HTML/CSS", "Laravel", "Tailwind CSS", "Python Selenium", "RPA", "MySQL/SQL", "Git/GitHub", "Bun", "Linux Cloud VPS", "Postman", "VS Code"],
    softSkillsList: ["Komunikasi", "Kerja Tim", "Problem Solving", "Manajemen Waktu"],
    skillCategories: {
      "Programming": ["Python", "PHP", "JavaScript"],
      "Web": ["HTML/CSS", "Laravel", "Tailwind CSS"],
      "Automation": ["Python Selenium", "RPA"],
      "Database": ["MySQL/SQL"],
      "Tools": ["Git/GitHub", "Bun", "Linux Cloud VPS", "Postman", "VS Code"]
    },
    projTitle: "Proyek Terpilih",
    proj1Title: "Kenz Perfume Custom E-Commerce (2026)",
    proj1Desc: "Full-stack e-commerce platform berbasis Laravel dengan Tailwind CSS dan Bun runtime. Integrasi dual payment gateway (Midtrans & Xendit) serta real-time webhook callback engine. Deployment dan manajemen server di Linux Cloud VPS.",
    proj1Tech: ["Laravel", "Tailwind CSS", "JavaScript", "MySQL/SQL", "Git/GitHub"],
    proj2Title: "Sunfish HR Automation System (2026)",
    proj2Desc: "Skrip otomatisasi untuk memproses pengajuan cuti dan reimbursement di sistem Sunfish HR. Mengurangi input data manual secara signifikan menggunakan Python Selenium.",
    proj2Tech: ["Python", "Python Selenium", "RPA"],
    proj3Title: "SITANGGA - Koperasi Petani Mangga (2025)",
    proj3Desc: "Sistem manajemen koperasi simpan pinjam petani mangga berbasis Web & Mobile. Manajemen transaksi, laporan keuangan, dan multi-platform menggunakan PHP, MySQL, dan Flutter.",
    proj3Tech: ["PHP", "MySQL/SQL", "JavaScript", "HTML/CSS"],
    proj4Title: "Warehouse Order Automation (2025)",
    proj4Desc: "Sistem otomatisasi pemrosesan data pesanan gudang menggunakan Python Selenium. Mengurangi pekerjaan manual hingga 70% dengan drag & drop file Excel.",
    proj4Tech: ["Python", "Python Selenium", "RPA"],
    proj5Title: "Inventory Management System (2024)",
    proj5Desc: "Sistem manajemen inventaris berbasis web untuk PT Buana Sinergi Integrasi. Memantau stok barang, mencatat barang masuk/keluar, dan menghasilkan laporan secara real-time.",
    proj5Tech: ["PHP", "Laravel", "MySQL/SQL", "HTML/CSS"],
    contactTitle: "Mari Bekerja Sama!",
    contactDesc: "Tertarik untuk berkolaborasi dalam proyek Web Development atau merancang efisiensi sistem melalui otomatisasi RPA? Jangan ragu untuk menghubungi saya.",
    btnEmail: "Email Saya",
    btnGithub: "GitHub",
    btnLinkedin: "LinkedIn",
    btnWhatsapp: "WhatsApp",
    btnSourceCode: "Source Code"
  },
  en: {
    nav: ["HOME", "ABOUT", "EDUCATION", "SKILLS", "PROJECTS", "CONTACT"],
    subtitle: "WEBSITE & RPA DEVELOPER",
    aboutTitle: "About Me",
    aboutDesc: "Informatics Engineering graduate from Universitas Muhammadiyah Cirebon with a specialization in Web Development and Robotic Process Automation (RPA). Experienced in building full-stack e-commerce platforms using Laravel, Tailwind CSS, and Bun runtime with dual payment gateway integration (Midtrans & Xendit). Also designed a drag & drop desktop automation application using Python Selenium to automate warehouse operations in Infor LN and HR processes in Sunfish — reducing manual work by up to 70%. Proficient in deployment and server management on Linux Cloud VPS environments.",
    expTitle: "Work Experience",
    exp1Role: "RPA Developer Intern - PT GS Battery (2025)",
    exp1Desc: "Built a drag & drop desktop automation app using Python Selenium from scratch. Automated warehouse operations, inventory adjustments in Infor LN, and leave & reimbursement processes in Sunfish — reducing manual work by ~70%.",
    exp2Role: "Website Developer - PT Buana Sinergi Integrasi (2024)",
    exp2Desc: "Developed a web-based inventory management system to monitor stock and record incoming/outgoing goods.",
    eduTitle: "Education",
    edu1Role: "Bachelor of Informatics Engineering",
    edu1Place: "Universitas Muhammadiyah Cirebon",
    edu1Year: "2021 - 2025",
    edu1Desc: "Focused studies on Web Development and Robotic Process Automation (RPA). Actively involved in student organizations and technology self-development.",
    certTitle: "Certificates & Training",
    cert1Role: "RPA Developer Internship Certificate",
    cert1Place: "PT GS Battery",
    cert1Year: "2025",
    cert2Role: "BNSP Competency Certificate",
    cert2Place: "National Professional Certification Board (BNSP)",
    cert2Year: "",
    btnDownload: "Download",
    skillsTitle: "Organizations & Skills",
    orgTitle: "Organizational Experience",
    org1Role: "Chairperson of HIMASANTIKA (2022-2023)",
    org1Desc: "Led the Informatics student organization and coordinated academic and non-academic activities.",
    org2Role: "Head of Division OSIS & MPK (2019-2020)",
    org2Desc: "Assisted in organizing school programs and student activities.",
    techTitle: "Technical Skills",
    skillsList: ["Python", "PHP", "JavaScript", "HTML/CSS", "Laravel", "Tailwind CSS", "Python Selenium", "RPA", "MySQL/SQL", "Git/GitHub", "Bun", "Linux Cloud VPS", "Postman", "VS Code"],
    softSkillsList: ["Communication", "Teamwork", "Problem Solving", "Time Management"],
    skillCategories: {
      "Programming": ["Python", "PHP", "JavaScript"],
      "Web": ["HTML/CSS", "Laravel", "Tailwind CSS"],
      "Automation": ["Python Selenium", "RPA"],
      "Database": ["MySQL/SQL"],
      "Tools": ["Git/GitHub", "Bun", "Linux Cloud VPS", "Postman", "VS Code"]
    },
    projTitle: "Selected Projects",
    proj1Title: "Kenz Perfume Custom E-Commerce (2026)",
    proj1Desc: "Full-stack e-commerce platform built with Laravel, Tailwind CSS, and Bun runtime. Integrated dual payment gateway (Midtrans & Xendit) with real-time webhook callback engine. Deployed and managed on Linux Cloud VPS.",
    proj1Tech: ["Laravel", "Tailwind CSS", "JavaScript", "MySQL/SQL", "Git/GitHub"],
    proj2Title: "Sunfish HR Automation System (2026)",
    proj2Desc: "Automation script to streamline employee leave and reimbursement processing in the Sunfish HR system. Significantly reduced manual data entry using Python Selenium.",
    proj2Tech: ["Python", "Python Selenium", "RPA"],
    proj3Title: "SITANGGA - Mango Farmers Cooperative (2025)",
    proj3Desc: "Web & mobile cooperative management system for mango farmers. Manages savings & loans, transaction records, and financial reports using PHP, MySQL, and Flutter.",
    proj3Tech: ["PHP", "MySQL/SQL", "JavaScript", "HTML/CSS"],
    proj4Title: "Warehouse Order Automation (2025)",
    proj4Desc: "Automated warehouse order data processing system using Python Selenium. Reduces manual work by up to 70% with drag & drop Excel file processing.",
    proj4Tech: ["Python", "Python Selenium", "RPA"],
    proj5Title: "Inventory Management System (2024)",
    proj5Desc: "Web-based inventory management system for PT Buana Sinergi Integrasi. Tracks stock, records incoming/outgoing goods, and generates real-time reports.",
    proj5Tech: ["PHP", "Laravel", "MySQL/SQL", "HTML/CSS"],
    contactTitle: "Let's Work Together!",
    contactDesc: "Interested in collaborating on a Web Development project or streamlining systems through RPA? Feel free to contact me.",
    btnEmail: "Email Me",
    btnGithub: "GitHub",
    btnLinkedin: "LinkedIn",
    btnWhatsapp: "WhatsApp",
    btnSourceCode: "Source Code"
  }
};

const skillColors = {
  "Python": "#3776AB", "PHP": "#777BB4", "JavaScript": "#F7DF1E",
  "HTML/CSS": "#E34F26", "Laravel": "#FF2D20", "Tailwind CSS": "#06B6D4",
  "Python Selenium": "#43B02A", "RPA": "#FF6C37", "MySQL/SQL": "#4479A1",
  "Git/GitHub": "#F05032", "Bun": "#F9F9F9", "Linux Cloud VPS": "#FF6C37",
  "Postman": "#FF6C37", "VS Code": "#007ACC"
};

const projects = [
  { key: "proj1", gradient: "linear-gradient(135deg, #f59e0b, #f43f5e)", category: "E-COMMERCE", group: 0, images: ["/projects/kenz1.png","/projects/kenz2.png","/projects/kenz3.png","/projects/kenz4.png","/projects/kenz5.png","/projects/kenz6.png"] },
  { key: "proj2", gradient: "linear-gradient(135deg, #6366f1, #06b6d4)", category: "RPA", group: 1, images: ["/projects/dashboard.png"] },
  { key: "proj4", gradient: "linear-gradient(135deg, #f43f5e, #f59e0b)", category: "RPA", group: 1, images: ["/projects/fitur.png"] },
  { key: "proj3", gradient: "linear-gradient(135deg, #10b981, #6366f1)", category: "WEB", group: 2, images: ["/projects/sitangga1.jpg","/projects/sitangga2.jpg","/projects/sitangga3.jpg","/projects/sitangga4.jpg","/projects/sitangga5.jpg","/projects/sitangga6.jpg"] },
  { key: "proj5", gradient: "linear-gradient(135deg, #06b6d4, #10b981)", category: "WEB", group: 2 },
];

const galleryGroups = [
  { label: "E-Commerce / Marketplace", icon: "🛒", gradient: "linear-gradient(135deg, #f59e0b, #f43f5e)" },
  { label: "RPA Automation", icon: "⚡", gradient: "linear-gradient(135deg, #6366f1, #06b6d4)" },
  { label: "Web Development", icon: "🌐", gradient: "linear-gradient(135deg, #10b981, #6366f1)" },
];

function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0, isMobile: false });
  useEffect(() => {
    const handle = () => setSize({
      width: window.innerWidth,
      height: window.innerHeight,
      isMobile: window.innerWidth <= 768,
    });
    window.addEventListener("resize", handle);
    handle();
    return () => window.removeEventListener("resize", handle);
  }, []);
  return size;
}

function TypewriterEffect({ text, speed = 80, delay = 0 }) {
  const textRef = useRef(null);
  const [isDone, setIsDone] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let id;
    let start = null;
    const el = textRef.current;
    if (!el) return;
    el.textContent = "";
    setIsDone(false);
    const type = (ts) => {
      if (cancelled) return;
      if (!start) start = ts;
      const elapsed = ts - start;
      if (elapsed > delay) {
        const chars = Math.floor((elapsed - delay) / speed);
        if (chars <= text.length) {
          el.textContent = text.substring(0, chars);
          id = requestAnimationFrame(type);
        } else {
          el.textContent = text;
          setIsDone(true);
        }
      } else {
        id = requestAnimationFrame(type);
      }
    };
    id = requestAnimationFrame(type);
    return () => { cancelled = true; cancelAnimationFrame(id); };
  }, [text, speed, delay]);
  return (
    <>
      <span ref={textRef}></span>
      <span style={{
        animation: isDone ? 'none' : 'blink 1s infinite step-end',
        borderRight: isDone ? 'none' : '3px solid var(--accent)',
        marginLeft: '3px', opacity: isDone ? 0 : 1,
      }}></span>
    </>
  );
}

function RevealSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setVisible(true), delay);
        obs.disconnect();
      }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
      {children}
    </div>
  );
}

function Navbar({ items, activeSection, onNavClick, isMobile, isMenuOpen, setIsMenuOpen, theme }) {
  if (isMobile) {
    return (
      <>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            position: 'fixed', top: '20px', left: '20px', zIndex: 1100,
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', gap: '5px', padding: '5px',
          }}
        >
          {[0,1,2].map(i => (
            <div key={i} style={{
              width: '26px', height: '2.5px', background: theme.text,
              borderRadius: '2px', transition: 'all 0.3s ease',
              transform: isMenuOpen && i === 0 ? 'rotate(45deg) translate(5px, 5px)' :
                         isMenuOpen && i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
              opacity: isMenuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: theme.bg, zIndex: 1050,
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          alignItems: 'center', gap: '40px',
          opacity: isMenuOpen ? 1 : 0,
          visibility: isMenuOpen ? 'visible' : 'hidden',
          transition: 'all 0.4s ease',
        }}>
          {items.map((item, i) => (
            <button key={i} onClick={() => { onNavClick(i); setIsMenuOpen(false); }}
              style={{
                background: 'none', border: 'none',
                color: activeSection === i ? 'var(--accent)' : theme.text,
                fontSize: '1.8rem', fontWeight: '700', cursor: 'pointer',
                letterSpacing: '2px', transition: 'color 0.3s',
                fontFamily: 'Inter, sans-serif',
              }}
            >{item}</button>
          ))}
        </div>
      </>
    );
  }
  return (
    <nav style={{
      position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)',
      zIndex: 1000, padding: '12px 28px', borderRadius: '50px',
      background: theme.navBg, backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: `1px solid ${theme.border}`,
      display: 'flex', gap: '32px', alignItems: 'center',
    }}>
      {items.map((item, i) => (
        <button key={i} onClick={() => onNavClick(i)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: activeSection === i ? 'var(--accent)' : theme.subtext,
            fontSize: '0.85rem', fontWeight: activeSection === i ? '700' : '500',
            letterSpacing: '1px', transition: 'all 0.3s',
            fontFamily: 'Inter, sans-serif', padding: '4px 0',
            borderBottom: activeSection === i ? '2px solid var(--accent)' : '2px solid transparent',
          }}
          onMouseEnter={e => { if (activeSection !== i) e.target.style.color = theme.text; }}
          onMouseLeave={e => { if (activeSection !== i) e.target.style.color = theme.subtext; }}
        >{item}</button>
      ))}
    </nav>
  );
}

function SectionHeading({ title, gradient, isMobile }) {
  return (
    <>
          <h2 style={{
            fontSize: isMobile ? '2rem' : '2.8rem', fontWeight: '800', marginBottom: '8px',
            background: gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>{title}</h2>
          <div style={{
            width: '60px', height: '4px', borderRadius: '2px',
            background: gradient, marginBottom: isMobile ? '24px' : '32px',
          }} />
    </>
  );
}

function SkillBadge({ name }) {
  const color = skillColors[name] || '#6366f1';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '6px',
      padding: '5px 14px', borderRadius: '50px',
      fontSize: '0.78rem', fontWeight: '600',
      background: `${color}15`, color: color,
      border: `1px solid ${color}25`,
      transition: 'all 0.3s ease', cursor: 'default',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
      e.currentTarget.style.boxShadow = `0 8px 25px ${color}30`;
      e.currentTarget.style.background = `${color}25`;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.background = `${color}15`;
    }}
    >
      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: color, display: 'inline-block' }} />
      {name}
    </span>
  );
}

function GalleryItem({ title, desc, techs, images, gradient, category, theme, isMobile, onImageClick, projectUrl, viewText }) {
  const [slide, setSlide] = useState(0);
  const [hovered, setHovered] = useState(false);
  const imgs = images || [];
  const hasImage = imgs.length > 0;
  const currentImg = imgs[slide] || null;

  return (
    <div style={{
      width: '100%', borderRadius: '16px', overflow: 'hidden',
      background: theme.cardBg, border: `1px solid ${theme.border}`,
      transition: 'all 0.4s ease', display: 'flex', flexDirection: 'column',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.15)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div style={{
        position: 'relative', height: '240px', overflow: 'hidden',
        background: gradient, cursor: hasImage ? 'pointer' : 'default',
      }}
      onClick={() => { if (hasImage) onImageClick?.(imgs, slide); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      >
        {hasImage ? (
          <>
            <img src={currentImg} alt={title}
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                transition: 'transform 0.5s ease', pointerEvents: 'none',
              }}
            />
            {imgs.length > 1 && (
              <>
                <button onClick={e => { e.stopPropagation(); setSlide(s => (s - 1 + imgs.length) % imgs.length); }}
                  style={{
                    position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.45)', border: 'none', color: '#fff', cursor: 'pointer',
                    width: '30px', height: '30px', borderRadius: '50%', fontSize: '16px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
                    opacity: hovered ? 1 : 0.5, transition: 'opacity 0.3s',
                  }}
                >‹</button>
                <button onClick={e => { e.stopPropagation(); setSlide(s => (s + 1) % imgs.length); }}
                  style={{
                    position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.45)', border: 'none', color: '#fff', cursor: 'pointer',
                    width: '30px', height: '30px', borderRadius: '50%', fontSize: '16px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
                    opacity: hovered ? 1 : 0.5, transition: 'opacity 0.3s',
                  }}
                >›</button>
                <div style={{
                  position: 'absolute', bottom: '8px', left: '50%', transform: 'translateX(-50%)',
                  display: 'flex', gap: '5px', zIndex: 2,
                }}>
                  {imgs.map((_, i) => (
                    <div key={i} onClick={e => { e.stopPropagation(); setSlide(i); }}
                      style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: i === slide ? '#fff' : 'rgba(255,255,255,0.4)',
                        cursor: 'pointer', transition: 'all 0.3s',
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div style={{
            width: '100%', height: '100%', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '3rem', opacity: 0.25,
          }}>📁</div>
        )}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
          pointerEvents: 'none',
        }} />
        <span style={{
          position: 'absolute', top: '14px', right: '14px',
          fontSize: '0.6rem', fontWeight: '700', letterSpacing: '1px',
          padding: '4px 12px', borderRadius: '20px', color: '#fff', zIndex: 2,
          background: category === 'RPA' ? 'rgba(99,102,241,0.85)' : category === 'E-COMMERCE' ? 'rgba(245,158,11,0.85)' : 'rgba(16,185,129,0.85)',
        }}>{category}</span>
        <h3 style={{
          position: 'absolute', bottom: hasImage && imgs.length > 1 ? '28px' : '16px', left: '16px', right: '16px',
          fontSize: '1rem', fontWeight: '700', color: '#fff', lineHeight: '1.3', margin: 0, zIndex: 2,
        }}>{title}</h3>
      </div>
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <p style={{
          fontSize: '0.8rem', lineHeight: '1.6', color: theme.subtext,
          margin: 0, marginBottom: '12px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1,
        }}>{desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
          {techs.slice(0, 4).map((tech, i) => (
            <span key={i} style={{
              fontSize: '0.6rem', fontWeight: '600', padding: '2px 8px',
              borderRadius: '12px', background: 'rgba(99,102,241,0.08)', color: '#818cf8',
            }}>{tech}</span>
          ))}
        </div>
        {projectUrl && (
          <a href={projectUrl} target="_blank" rel="noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              padding: '7px 14px', borderRadius: '50px',
              background: 'rgba(99,102,241,0.1)', color: '#818cf8',
              fontSize: '0.7rem', fontWeight: '600', textDecoration: 'none',
              transition: 'all 0.2s ease', alignSelf: 'flex-start', marginTop: '12px',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.2)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; e.currentTarget.style.transform = 'none'; }}
          >🔗 {viewText}</a>
        )}
      </div>
    </div>
  );
}

function CertCard({ role, place, year, href, downloadText, images, theme, isLast, onImageClick }) {
  const [slide, setSlide] = useState(0);
  const imgs = images || [];
  const currentImg = imgs[slide] || null;
  return (
    <div style={{
      borderRadius: '14px', overflow: 'hidden',
      background: theme.cardBg2, border: `1px solid ${theme.border}`,
      marginBottom: isLast ? 0 : '16px',
    }}>
      <div style={{
        position: 'relative', height: '220px', overflow: 'hidden',
        cursor: currentImg ? 'pointer' : 'default', background: 'rgba(245,158,11,0.06)',
      }}
      onClick={() => { if (currentImg) onImageClick?.(imgs, slide); }}>
        {currentImg ? (
          <img src={currentImg} alt={role}
            style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
          />
        ) : (
          <div style={{
            width: '100%', height: '100%', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '3rem', opacity: 0.25,
          }}>🏅</div>
        )}
        {imgs.length > 1 && (
          <div style={{
            position: 'absolute', bottom: '8px', left: '50%', transform: 'translateX(-50%)',
            display: 'flex', gap: '5px',
          }}>
            {imgs.map((_, i) => (
              <div key={i} onClick={e => { e.stopPropagation(); setSlide(i); }}
                style={{
                  width: '6px', height: '6px', borderRadius: '50%',
                  background: i === slide ? '#fff' : 'rgba(255,255,255,0.45)',
                  cursor: 'pointer', transition: 'all 0.3s',
                }}
              />
            ))}
          </div>
        )}
      </div>
      <div style={{ padding: '16px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          gap: '8px', flexWrap: 'wrap', marginBottom: '3px',
        }}>
          <h4 style={{ color: theme.text, fontWeight: '600', fontSize: '0.85rem' }}>{role}</h4>
          <span style={{ fontSize: '1rem' }}>🏅</span>
        </div>
        <p style={{ color: theme.subtext, fontSize: '0.8rem', lineHeight: '1.5', margin: 0, marginBottom: '12px' }}>
          {place}{year ? ` • ${year}` : ''}
        </p>
        <a href={href} target="_blank" download
          style={{
            padding: '7px 14px', borderRadius: '50px', background: 'rgba(245,158,11,0.1)',
            color: 'var(--amber)', fontSize: '0.7rem', fontWeight: '600', textDecoration: 'none',
            transition: 'all 0.2s ease', whiteSpace: 'nowrap',
            display: 'inline-flex', alignItems: 'center', gap: '5px',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.25)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.1)'; e.currentTarget.style.transform = 'none'; }}
        >⬇ {downloadText}</a>
      </div>
    </div>
  );
}

function ExpCard({ role, desc, icon, theme, isLast }) {
  return (
    <div style={{
      display: 'flex', gap: '14px', padding: '16px', borderRadius: '14px',
      background: theme.cardBg2, border: `1px solid ${theme.border}`,
      borderLeft: '3px solid var(--accent)', marginBottom: isLast ? 0 : '10px',
    }}>
      <div style={{
        width: '36px', height: '36px', borderRadius: '10px',
        background: 'rgba(99,102,241,0.12)', display: 'flex',
        alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0,
      }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h4 style={{ color: theme.text, fontWeight: '600', fontSize: '0.85rem', marginBottom: '3px' }}>{role}</h4>
        <p style={{ color: theme.subtext, fontSize: '0.8rem', lineHeight: '1.55', margin: 0 }}>{desc}</p>
      </div>
    </div>
  );
}

export default function App() {
  const { isMobile } = useWindowSize();
  const [lang, setLang] = useState('id');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [navTrigger, setNavTrigger] = useState(0);
  const containerRef = useRef(null);

  const t = textData[lang];

  const theme = isDarkMode ? {
    bg: 'linear-gradient(135deg, #0a0a0f 0%, #12121a 50%, #0f0f1a 100%)',
    cardBg: 'rgba(255, 255, 255, 0.04)',
    cardBg2: 'rgba(255, 255, 255, 0.06)',
    cardBg3: 'rgba(255, 255, 255, 0.02)',
    text: '#f1f1f7',
    subtext: '#8888a0',
    navBg: 'rgba(15, 15, 25, 0.8)',
    border: 'rgba(255, 255, 255, 0.08)',
  } : {
    bg: 'linear-gradient(135deg, #fafafa 0%, #f1f5f9 50%, #f8fafc 100%)',
    cardBg: 'rgba(255, 255, 255, 0.7)',
    cardBg2: 'rgba(255, 255, 255, 0.85)',
    cardBg3: 'rgba(255, 255, 255, 0.5)',
    text: '#0f172a',
    subtext: '#64748b',
    navBg: 'rgba(255, 255, 255, 0.7)',
    border: 'rgba(0, 0, 0, 0.06)',
  };

  const scrollTo = useCallback((index) => {
    const els = document.querySelectorAll('.section-snap');
    if (els[index]) {
      els[index].scrollIntoView({ behavior: 'smooth' });
    }
    setNavTrigger(prev => prev + 1);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.index);
          if (!isNaN(idx)) setActiveSection(idx);
        }
      });
    }, { threshold: 0.4 });
    const sections = el.querySelectorAll('.section-snap');
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, [lang, isDarkMode]);

  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight' && lightbox.images.length > 1) {
        setLightbox(prev => prev && { ...prev, index: (prev.index + 1) % prev.images.length });
      }
      if (e.key === 'ArrowLeft' && lightbox.images.length > 1) {
        setLightbox(prev => prev && { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox]);

  return (
    <>
    <div ref={containerRef} style={{
      width: '100vw', height: '100vh', overflow: 'auto',
      background: theme.bg, transition: 'background 0.5s ease',
      scrollSnapType: 'y mandatory', scrollBehavior: 'smooth',
      position: 'relative',
    }}>
      <Navbar
        items={t.nav} activeSection={activeSection}
        onNavClick={scrollTo} isMobile={isMobile}
        isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}
        theme={theme}
      />

      <div style={{
        position: 'fixed', top: '20px', right: '20px', zIndex: 1100,
        display: 'flex', gap: '8px',
      }}>
        <button onClick={() => { setLang(lang === 'id' ? 'en' : 'id'); setNavTrigger(p => p + 1); }}
          style={{
            padding: '8px 14px', borderRadius: '50px', border: `1px solid ${theme.border}`,
            background: theme.navBg, color: theme.text, cursor: 'pointer',
            fontWeight: '600', fontSize: '0.78rem', backdropFilter: 'blur(10px)',
            fontFamily: 'Inter, sans-serif', transition: 'all 0.3s', letterSpacing: '0.5px',
          }}
        >{lang === 'id' ? 'EN' : 'ID'}</button>
        <button onClick={() => setIsDarkMode(!isDarkMode)}
          style={{
            width: '38px', height: '38px', borderRadius: '50%', border: `1px solid ${theme.border}`,
            background: theme.navBg, color: theme.text, cursor: 'pointer',
            fontSize: '1rem', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.3s',
          }}
        >{isDarkMode ? '☀️' : '🌙'}</button>
      </div>

      {/* HERO */}
      <section data-index={0} className="section-snap" style={{
        minHeight: '100vh', width: '100%', display: 'flex',
        flexDirection: 'column', justifyContent: 'center',
        padding: isMobile ? '80px 24px 40px' : '80px 10vw',
        scrollSnapAlign: 'start', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', width: '600px', height: '600px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
          top: '-150px', right: '-100px', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', width: '400px', height: '400px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
          bottom: '-100px', left: '-80px', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', width: '200px', height: '200px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(244,63,94,0.05) 0%, transparent 70%)',
          top: '30%', right: '20%', pointerEvents: 'none',
        }} />

        <div style={{
          display: 'flex', flexDirection: isMobile ? 'column' : 'row',
          alignItems: 'center', gap: isMobile ? '30px' : '60px',
          width: '100%',
        }}>
          {/* PHOTO */}
          <RevealSection>
            <div style={{
              position: 'relative', flexShrink: 0,
              width: isMobile ? '140px' : '200px',
              height: isMobile ? '140px' : '200px',
            }}>
              <div style={{
                width: '100%', height: '100%', borderRadius: '50%',
                overflow: 'hidden', border: '3px solid var(--accent)',
                boxShadow: '0 0 40px rgba(99,102,241,0.3), 0 0 80px rgba(99,102,241,0.1)',
                position: 'relative', zIndex: 2,
              }}>
                <img src="/profile.jpg" alt="Rifky Apriliana"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{
                position: 'absolute', inset: '-6px', borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent), var(--accent2), var(--rose))',
                opacity: 0.5, animation: 'shimmer 4s linear infinite',
                backgroundSize: '200% auto', zIndex: 1,
              }} />
            </div>
          </RevealSection>

          {/* TEXT */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <RevealSection>
              <p style={{
                color: 'var(--accent)', fontWeight: '600', fontSize: '0.9rem',
                letterSpacing: '3px', marginBottom: '16px', textTransform: 'uppercase',
              }}>Welcome to my portfolio</p>
            </RevealSection>

            <RevealSection delay={200}>
              <h1 style={{
                fontSize: isMobile ? '2.2rem' : '4.5rem',
                fontWeight: '900', lineHeight: '1.05', marginBottom: '20px',
                background: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 50%, #818cf8 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'shimmer 4s linear infinite',
              }}>
                Rifky Apriliana<br />Arya Putra
              </h1>
            </RevealSection>

            <RevealSection delay={400}>
              <div style={{
                display: 'inline-block', padding: '10px 24px',
                borderRadius: '50px', background: 'var(--accent)',
                color: 'white', fontWeight: '700', fontSize: isMobile ? '0.85rem' : '1rem',
                marginBottom: '28px', boxShadow: '0 8px 30px rgba(99, 102, 241, 0.35)',
              }}>
                <TypewriterEffect key={`hero-sub-${navTrigger}`} text={t.subtitle} speed={60} delay={300} />
              </div>
            </RevealSection>

            <RevealSection delay={600}>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button onClick={() => scrollTo(5)}
                  style={{
                    padding: '12px 28px', borderRadius: '50px', border: 'none',
                    background: 'linear-gradient(135deg, var(--accent), #4f46e5)',
                    color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem',
                    boxShadow: '0 8px 25px rgba(99, 102, 241, 0.35)',
                    transition: 'all 0.3s ease', fontFamily: 'Inter, sans-serif',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 35px rgba(99, 102, 241, 0.5)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(99, 102, 241, 0.35)'; }}
                >{t.btnEmail} →</button>
                <div style={{ position: 'relative' }}>
                  <button onClick={() => setCvMenuOpen(!cvMenuOpen)}
                    style={{
                      padding: '12px 28px', borderRadius: '50px',
                      border: `1px solid ${theme.border}`,
                      background: theme.cardBg, color: theme.text, cursor: 'pointer',
                      fontWeight: '600', fontSize: '0.9rem', textDecoration: 'none',
                      backdropFilter: 'blur(10px)', fontFamily: 'Inter, sans-serif',
                      transition: 'all 0.3s ease', display: 'inline-flex', alignItems: 'center', gap: '6px',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = theme.cardBg2; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = theme.cardBg; }}
                  >📄 {lang === 'id' ? 'Download CV' : 'Download Resume'} <span style={{ fontSize: '0.6rem', opacity: 0.6 }}>▼</span></button>
                  {cvMenuOpen && (
                    <>
                      <div onClick={() => setCvMenuOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 1150 }} />
                      <div style={{
                        position: 'absolute', top: 'calc(100% + 8px)', left: 0, zIndex: 1200,
                        minWidth: '280px', padding: '8px', borderRadius: '14px',
                        background: theme.navBg, backdropFilter: 'blur(20px)',
                        WebkitBackdropFilter: 'blur(20px)',
                        border: `1px solid ${theme.border}`,
                        boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
                      }}>
                        <a href="/CV_ATS_Professional_Final_Rifky_Apriliana_Arya_Putra_Dengan_Foto.pdf" download
                          onClick={() => setCvMenuOpen(false)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '10px',
                            padding: '10px 12px', borderRadius: '10px',
                            color: theme.text, fontSize: '0.8rem', fontWeight: '600',
                            textDecoration: 'none', transition: 'all 0.2s ease',
                          }}
                          onMouseEnter={e => { e.currentTarget.style.background = theme.cardBg2; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                        >
                          <span style={{ fontSize: '1rem' }}>📸</span>
                          <span>{lang === 'id' ? 'CV dengan Foto' : 'CV with Photo'}</span>
                        </a>
                        <a href="/CV_ATS_Professional_Final_Rifky_Apriliana_Arya_Putra_Tanpa_Foto_ATS.pdf" download
                          onClick={() => setCvMenuOpen(false)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '10px',
                            padding: '10px 12px', borderRadius: '10px',
                            color: theme.text, fontSize: '0.8rem', fontWeight: '600',
                            textDecoration: 'none', transition: 'all 0.2s ease',
                          }}
                          onMouseEnter={e => { e.currentTarget.style.background = theme.cardBg2; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                        >
                          <span style={{ fontSize: '1rem' }}>📄</span>
                          <span>{lang === 'id' ? 'CV tanpa Foto (ATS)' : 'CV without Photo (ATS)'}</span>
                        </a>
                      </div>
                    </>
                  )}
                </div>
                <a href="https://wa.me/6282118791740" target="_blank" rel="noreferrer"
                  style={{
                    padding: '12px 28px', borderRadius: '50px',
                    border: `1px solid ${theme.border}`,
                    background: theme.cardBg, color: theme.text, cursor: 'pointer',
                    fontWeight: '600', fontSize: '0.9rem', textDecoration: 'none',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease', display: 'inline-flex', alignItems: 'center',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = theme.cardBg2; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = theme.cardBg; }}
            >{t.btnWhatsapp} →</a>
                <a href="https://github.com/rifkyapriliana12" target="_blank" rel="noreferrer"
                  style={{
                    padding: '12px 28px', borderRadius: '50px',
                    border: `1px solid ${theme.border}`,
                    background: theme.cardBg, color: theme.text, cursor: 'pointer',
                    fontWeight: '600', fontSize: '0.9rem', textDecoration: 'none',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease', display: 'inline-flex', alignItems: 'center',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = theme.cardBg2; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = theme.cardBg; }}
            >{t.btnGithub} →</a>
            <a href="https://linkedin.com/in/rifky-apriliana" target="_blank" rel="noreferrer"
              style={{
                padding: '12px 28px', borderRadius: '50px',
                border: `1px solid ${theme.border}`,
                background: theme.cardBg, color: theme.text, cursor: 'pointer',
                fontWeight: '600', fontSize: '0.9rem', textDecoration: 'none',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease', display: 'inline-flex', alignItems: 'center',
                fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = theme.cardBg2; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = theme.cardBg; }}
            >{t.btnLinkedin} →</a>
              </div>
            </RevealSection>
          </div>
        </div>

        <RevealSection delay={800}>
          <div style={{
            position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
            color: theme.subtext, fontSize: '0.7rem', letterSpacing: '3px',
            textTransform: 'uppercase', opacity: 0.6,
          }}>
            <span>Scroll</span>
            <div style={{
              width: '1px', height: '40px',
              background: `linear-gradient(to bottom, ${theme.subtext}, transparent)`,
              animation: 'float 2s ease-in-out infinite',
            }} />
          </div>
        </RevealSection>
      </section>

      {/* ABOUT */}
      <section data-index={1} className="section-snap" style={{
        minHeight: '100vh', width: '100%', display: 'flex',
        flexDirection: 'column', justifyContent: 'center',
        padding: isMobile ? '80px 24px' : '60px 10vw',
        scrollSnapAlign: 'start', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', width: '400px', height: '400px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
          top: '50%', right: '-80px', transform: 'translateY(-50%)', pointerEvents: 'none',
        }} />

        <RevealSection>
          <SectionHeading
            title={t.aboutTitle}
            gradient="linear-gradient(135deg, var(--accent), var(--accent2))"
            isMobile={isMobile}
          />
        </RevealSection>

        <RevealSection delay={200}>
          <div style={{
            maxWidth: '700px', width: '100%',
            background: theme.cardBg, borderRadius: '20px', padding: '28px',
            backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
            border: `1px solid ${theme.border}`,
            transition: 'all 0.3s ease',
          }}>
            <p style={{
              color: theme.subtext, fontSize: '0.95rem', lineHeight: '1.85',
              marginBottom: '24px',
            }}>{t.aboutDesc}</p>

            <h3 style={{
              color: 'var(--accent)', fontWeight: '700', fontSize: '0.9rem',
              marginBottom: '16px', letterSpacing: '1px',
            }}>
              <span style={{ marginRight: '8px' }}>▌</span>{t.expTitle}
            </h3>

            <ExpCard role={t.exp1Role} desc={t.exp1Desc} icon="⚡" theme={theme} />
            <ExpCard role={t.exp2Role} desc={t.exp2Desc} icon="🌐" theme={theme} isLast />
          </div>
        </RevealSection>
      </section>

      {/* EDUCATION */}
      <section data-index={2} className="section-snap" style={{
        minHeight: '100vh', width: '100%', display: 'flex',
        flexDirection: 'column', justifyContent: 'center',
        padding: isMobile ? '80px 24px' : '60px 10vw',
        scrollSnapAlign: 'start', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', width: '400px', height: '400px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
          bottom: '-80px', right: '-80px', pointerEvents: 'none',
        }} />

        <RevealSection>
          <SectionHeading
            title={t.eduTitle}
            gradient="linear-gradient(135deg, var(--accent2), var(--emerald))"
            isMobile={isMobile}
          />
        </RevealSection>

        <RevealSection delay={200}>
          <div style={{
            maxWidth: '700px', width: '100%',
            background: theme.cardBg, borderRadius: '20px', padding: '28px',
            backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
            border: `1px solid ${theme.border}`,
          }}>
            <div style={{
              display: 'flex', gap: '14px', padding: '16px', borderRadius: '14px',
              background: theme.cardBg2, border: `1px solid ${theme.border}`,
              borderLeft: '3px solid var(--accent2)',
            }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'rgba(6,182,212,0.12)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0,
              }}>
                🎓
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  gap: '8px', flexWrap: 'wrap',
                }}>
                  <h4 style={{ color: theme.text, fontWeight: '600', fontSize: '0.9rem' }}>{t.edu1Role}</h4>
                  <span style={{
                    fontSize: '0.65rem', fontWeight: '600', color: 'var(--accent2)',
                    background: 'rgba(6,182,212,0.1)', padding: '3px 10px',
                    borderRadius: '12px', whiteSpace: 'nowrap',
                  }}>{t.edu1Year}</span>
                </div>
                <p style={{ color: 'var(--accent2)', fontSize: '0.8rem', fontWeight: '500', margin: '2px 0 6px' }}>{t.edu1Place}</p>
                <p style={{ color: theme.subtext, fontSize: '0.8rem', lineHeight: '1.55', margin: 0 }}>{t.edu1Desc}</p>
              </div>
            </div>

            <h3 style={{
              color: 'var(--amber)', fontWeight: '700', fontSize: '0.85rem',
              margin: '24px 0 16px', letterSpacing: '1px',
            }}>
              <span style={{ marginRight: '8px' }}>▌</span>{t.certTitle}
            </h3>
            <CertCard role={t.cert1Role} place={t.cert1Place} year={t.cert1Year}
              href="/Sertifikat_Magang_RPA_GS_Battery.pdf" downloadText={t.btnDownload}
              images={['/certificates/magang1.png']}
              onImageClick={(images, index) => setLightbox({ images, index })} theme={theme} />
            <CertCard role={t.cert2Role} place={t.cert2Place} year={t.cert2Year}
              href="/Sertifikat_BNSP.pdf" downloadText={t.btnDownload}
              images={['/certificates/bnsp1.png', '/certificates/bnsp2.png']}
              onImageClick={(images, index) => setLightbox({ images, index })} theme={theme} isLast />
          </div>
        </RevealSection>
      </section>

      {/* SKILLS */}
      <section data-index={3} className="section-snap" style={{
        minHeight: '100vh', width: '100%', display: 'flex',
        flexDirection: 'column', justifyContent: 'center',
        padding: isMobile ? '80px 24px' : '60px 10vw',
        scrollSnapAlign: 'start', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', width: '400px', height: '400px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
          top: '-80px', left: '-80px', pointerEvents: 'none',
        }} />

        <RevealSection>
          <SectionHeading
            title={t.skillsTitle}
            gradient="linear-gradient(135deg, var(--emerald), var(--accent))"
            isMobile={isMobile}
          />
        </RevealSection>

        <RevealSection delay={200}>
          <div style={{
            maxWidth: '700px', width: '100%',
            background: theme.cardBg, borderRadius: '20px', padding: '28px',
            backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
            border: `1px solid ${theme.border}`, marginBottom: '20px',
          }}>
            <h3 style={{
              color: 'var(--emerald)', fontWeight: '700', fontSize: '0.85rem',
              marginBottom: '16px', letterSpacing: '1px',
            }}>
              <span style={{ marginRight: '8px' }}>▌</span>{t.orgTitle}
            </h3>
            <div style={{
              padding: '16px', borderRadius: '12px',
              background: theme.cardBg2, border: `1px solid ${theme.border}`,
              borderLeft: '3px solid var(--emerald)', marginBottom: '10px',
            }}>
              <h4 style={{ color: theme.text, fontWeight: '600', fontSize: '0.85rem', marginBottom: '3px' }}>{t.org1Role}</h4>
              <p style={{ color: theme.subtext, fontSize: '0.8rem', lineHeight: '1.55', margin: 0 }}>{t.org1Desc}</p>
            </div>
            <div style={{
              padding: '16px', borderRadius: '12px',
              background: theme.cardBg2, border: `1px solid ${theme.border}`,
              borderLeft: '3px solid var(--emerald)',
            }}>
              <h4 style={{ color: theme.text, fontWeight: '600', fontSize: '0.85rem', marginBottom: '3px' }}>{t.org2Role}</h4>
              <p style={{ color: theme.subtext, fontSize: '0.8rem', lineHeight: '1.55', margin: 0 }}>{t.org2Desc}</p>
            </div>
          </div>
        </RevealSection>

        <RevealSection delay={300}>
          <div style={{
            maxWidth: '700px', width: '100%',
            background: theme.cardBg, borderRadius: '20px', padding: '28px',
            backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
            border: `1px solid ${theme.border}`,
          }}>
            <h3 style={{
              color: 'var(--emerald)', fontWeight: '700', fontSize: '0.85rem',
              marginBottom: '20px', letterSpacing: '1px',
            }}>
              <span style={{ marginRight: '8px' }}>▌</span>{t.techTitle}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
            {Object.entries(t.skillCategories || {}).map(([cat, skills]) => (
              <div key={cat}>
                <p style={{
                  fontSize: '0.65rem', fontWeight: '700', letterSpacing: '1px',
                  color: theme.subtext, textTransform: 'uppercase', marginBottom: '8px',
                  opacity: 0.5,
                }}>{cat}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {skills.map((skill, i) => (
                    <SkillBadge key={i} name={skill} />
                  ))}
                </div>
              </div>
            ))}
            </div>
            <div style={{
              marginTop: '24px', paddingTop: '20px',
              borderTop: `1px solid ${theme.border}`,
            }}>
              <p style={{
                fontSize: '0.65rem', fontWeight: '700', letterSpacing: '1px',
                color: theme.subtext, textTransform: 'uppercase', marginBottom: '10px',
                opacity: 0.5,
              }}>Soft Skills</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {t.softSkillsList.map((skill, i) => (
                  <span key={i} style={{
                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                    padding: '5px 14px', borderRadius: '50px',
                    fontSize: '0.78rem', fontWeight: '500',
                    background: 'rgba(99,102,241,0.08)', color: theme.subtext,
                    border: '1px solid rgba(99,102,241,0.15)',
                  }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', opacity: 0.5 }} />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* PROJECTS */}
      <section data-index={4} className="section-snap" style={{
        minHeight: '100vh', width: '100%', display: 'flex',
        flexDirection: 'column', justifyContent: 'center',
        padding: isMobile ? '80px 24px' : '60px 10vw',
        scrollSnapAlign: 'start', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', width: '500px', height: '500px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(244,63,94,0.06) 0%, transparent 70%)',
          bottom: '-100px', right: '-100px', pointerEvents: 'none',
        }} />

        <RevealSection>
          <SectionHeading
            title={t.projTitle}
            gradient="linear-gradient(135deg, var(--rose), var(--amber))"
            isMobile={isMobile}
          />
        </RevealSection>

        {galleryGroups.map((group, gi) => {
          const groupProjects = projects.filter(p => p.group === gi);
          if (groupProjects.length === 0) return null;
          return (
            <div key={gi} style={{ width: '100%', maxWidth: '1000px', marginBottom: gi < galleryGroups.length - 1 ? '40px' : 0 }}>
              <RevealSection delay={gi * 100}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px',
                }}>
                  <span style={{ fontSize: '1.5rem' }}>{group.icon}</span>
                  <h3 style={{
                    fontSize: '1.4rem', fontWeight: '700', color: theme.text,
                    background: group.gradient,
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>{group.label}</h3>
                  <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, ${theme.border}, transparent)` }} />
                </div>
              </RevealSection>
              <div style={{
                display: 'flex', flexWrap: 'wrap', gap: '24px',
                justifyContent: 'center',
              }}>
                {groupProjects.map((proj, i) => (
                  <RevealSection key={i} delay={200 + i * 100}>
                    <div style={{ width: isMobile ? '100%' : '300px' }}>
                      <GalleryItem
                      title={t[`${proj.key}Title`]}
                      desc={t[`${proj.key}Desc`]}
                      techs={t[`${proj.key}Tech`]}
                      images={proj.images}
                      gradient={proj.gradient}
                      category={proj.category}
                      theme={theme}
                      isMobile={isMobile}
                      onImageClick={(images, index) => setLightbox({ images, index })}
                      projectUrl="https://github.com/rifkyapriliana12"
                      viewText={t.btnSourceCode}
                    />
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* CONTACT */}
      <section data-index={5} className="section-snap" style={{
        minHeight: '100vh', width: '100%', display: 'flex',
        flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        padding: isMobile ? '80px 24px' : '60px 10vw',
        scrollSnapAlign: 'start', position: 'relative', textAlign: 'center',
      }}>
        <div style={{
          position: 'absolute', width: '600px', height: '600px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none',
        }} />

        <RevealSection>
          <h2 style={{
            fontSize: isMobile ? '2.6rem' : '4rem', fontWeight: '900', marginBottom: '8px',
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>{t.contactTitle}</h2>
        </RevealSection>

        <RevealSection delay={200}>
          <p style={{
            color: theme.subtext, fontSize: isMobile ? '0.95rem' : '1.1rem',
            maxWidth: '500px', lineHeight: '1.8', marginBottom: '36px', marginTop: '4px',
          }}>{t.contactDesc}</p>
        </RevealSection>

        <RevealSection delay={400}>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="mailto:rifkiapriliana12@gmail.com"
              style={{
                padding: '15px 36px', borderRadius: '50px', border: 'none',
                background: 'linear-gradient(135deg, var(--rose), #e11d48)',
                color: 'white', cursor: 'pointer', fontWeight: '700', fontSize: '0.95rem',
                textDecoration: 'none', display: 'inline-block',
                boxShadow: '0 8px 30px rgba(244, 63, 94, 0.35)',
                transition: 'all 0.3s ease', fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(244, 63, 94, 0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(244, 63, 94, 0.35)'; }}
            >{t.btnEmail} →</a>
            <a href="https://github.com/rifkyapriliana12" target="_blank" rel="noreferrer"
              style={{
                padding: '15px 36px', borderRadius: '50px',
                border: `1px solid ${theme.border}`,
                background: theme.cardBg, color: theme.text, cursor: 'pointer',
                fontWeight: '700', fontSize: '0.95rem', textDecoration: 'none',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease', display: 'inline-block',
                fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = theme.cardBg2; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = theme.cardBg; }}
            >{t.btnGithub} →</a>
            <a href="https://wa.me/6282118791740" target="_blank" rel="noreferrer"
              style={{
                padding: '15px 36px', borderRadius: '50px', border: 'none',
                background: 'linear-gradient(135deg, #25d366, #128c7e)',
                color: 'white', cursor: 'pointer', fontWeight: '700', fontSize: '0.95rem',
                textDecoration: 'none', display: 'inline-block',
                boxShadow: '0 8px 30px rgba(37, 211, 102, 0.35)',
                transition: 'all 0.3s ease', fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(37, 211, 102, 0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(37, 211, 102, 0.35)'; }}
            >{t.btnWhatsapp} →</a>
          </div>
        </RevealSection>

        <RevealSection delay={600}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '24px', marginTop: '60px',
            color: theme.subtext, fontSize: '0.8rem', opacity: 0.6,
          }}>
            <span>© {new Date().getFullYear()} Rifky Apriliana Arya Putra</span>
            <span style={{ width: '1px', height: '12px', background: theme.subtext }} />
            <span>{lang === 'id' ? 'Siap untuk wawancara' : 'Ready for interview'}</span>
          </div>
        </RevealSection>
      </section>
    </div>

    {lightbox && (
      <div onClick={() => setLightbox(null)}
        style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          zIndex: 9999, background: 'rgba(0,0,0,0.85)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        <button onClick={() => setLightbox(null)}
          style={{
            position: 'absolute', top: '20px', right: '20px', zIndex: 10001,
            width: '38px', height: '38px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
            color: '#fff', fontSize: '1.1rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.25)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
        >✕</button>

        {lightbox.images.length > 1 && (
          <>
            <button onClick={e => { e.stopPropagation(); setLightbox(prev => prev && { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }); }}
              style={{
                position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
                width: '46px', height: '46px', borderRadius: '50%', zIndex: 10001,
                background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
                color: '#fff', fontSize: '1.6rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.25)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
            >‹</button>
            <button onClick={e => { e.stopPropagation(); setLightbox(prev => prev && { ...prev, index: (prev.index + 1) % prev.images.length }); }}
              style={{
                position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
                width: '46px', height: '46px', borderRadius: '50%', zIndex: 10001,
                background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
                color: '#fff', fontSize: '1.6rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.25)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
            >›</button>
            <span style={{
              position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
              color: '#fff', fontSize: '0.8rem', fontWeight: '600', zIndex: 10001,
              background: 'rgba(255,255,255,0.12)', padding: '5px 14px', borderRadius: '20px',
            }}>{lightbox.index + 1} / {lightbox.images.length}</span>
          </>
        )}

        <img src={lightbox.images[lightbox.index]}
          style={{
            maxWidth: '90vw', maxHeight: '90vh', borderRadius: '12px',
            objectFit: 'contain', boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          }}
        />
      </div>
    )}
    </>
  );
}
