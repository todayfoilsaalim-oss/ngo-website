// ================= Smooth Scroll for Navigation =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// ================= Contact Form Submission Handler =================
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const formObject = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: formData
      });

      if (response.ok) {
        alert("✅ Thank you! Your message has been sent successfully.");
        contactForm.reset();
      } else {
        alert("⚠️ There was an issue sending your message. Please try again.");
      }
    } catch (error) {
      alert("❌ Network error! Please check your internet connection.");
    }
  });
}

// Navbar toggle script
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu on link click (mobile)
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// ================= Notice Data =================
const notices = [
  {
    id: "notice1",
    date: "31 Oct 2025",
    title: "Women Empowerment Workshop Organized",
    short: "HopeRise Foundation conducted an inspiring workshop for women's self-employment and digital literacy in Rampur...",
    contentEn: "HopeRise Foundation organized a Women Empowerment Workshop in Rampur to promote self-employment and digital literacy among rural women. More than 150 women participated and learned essential computer, stitching, and marketing skills. This event was supported by local volunteers and corporate sponsors.",
    contentHi: "होप राइज फाउंडेशन ने ग्रामीण महिलाओं में आत्मनिर्भरता और डिजिटल साक्षरता को बढ़ावा देने के लिए रामपुर में महिला सशक्तिकरण कार्यशाला आयोजित की। 150 से अधिक महिलाओं ने भाग लिया और कंप्यूटर, सिलाई और मार्केटिंग के आवश्यक कौशल सीखे। इस कार्यक्रम को स्थानीय स्वयंसेवकों और कॉर्पोरेट सहयोगियों का सहयोग प्राप्त हुआ।",
    lang: "English / Hindi",
    isNew: true
  },
  {
    id: "notice2",
    date: "10 Oct 2025",
    title: "Education Awareness Drive",
    short: "Our NGO has launched an education awareness program in rural Uttar Pradesh to encourage school enrollment...",
    contentEn: "HopeRise Foundation initiated an awareness drive to encourage rural families to send their children to school. The team visited multiple villages, conducted sessions, and distributed stationery kits.",
    contentHi: "होप राइज फाउंडेशन ने ग्रामीण परिवारों को अपने बच्चों को स्कूल भेजने के लिए प्रेरित करने हेतु जागरूकता अभियान शुरू किया। टीम ने कई गांवों का दौरा किया, जागरूकता सत्र आयोजित किए और स्टेशनरी किट वितरित की।",
    lang: "English / Hindi",
    isNew: false
  },
  {
    id: "notice3",
    date: "01 Sep 2025",
    title: "Health Checkup Camp Conducted",
    short: "Free health camp organized for rural families with doctors and medical tests...",
    contentEn: "HopeRise Foundation conducted a free health checkup camp in rural Rampur with participation of 200+ people. The camp included blood pressure, sugar, and dental checkups.",
    contentHi: "होप राइज फाउंडेशन ने ग्रामीण रामपुर में निःशुल्क स्वास्थ्य जांच शिविर आयोजित किया, जिसमें 200 से अधिक लोगों ने भाग लिया। शिविर में ब्लड प्रेशर, शुगर और डेंटल जांच की गई।",
    lang: "English / Hindi",
    isNew: false
  }
];

const homeGrid = document.getElementById("homeGrid");
const allGrid = document.getElementById("allGrid");
const modalContainer = document.getElementById("modalContainer");

// Render 2 latest on home
function renderHome() {
  homeGrid.innerHTML = "";
  const latest = notices.slice(0, 2);
  latest.forEach(n => homeGrid.innerHTML += createCard(n));
}

// Render all on all updates
function renderAll() {
  allGrid.innerHTML = "";
  notices.forEach(n => allGrid.innerHTML += createCard(n));
}

function createCard(n) {
  return `
    <div class="notice-card ${n.isNew ? 'new-update' : ''}">
      <div class="notice-header">
        <span class="notice-date">${n.date}</span>
        <span class="${n.isNew ? 'notice-badge' : 'notice-lang'}">
          ${n.isNew ? '🆕 New' : n.lang}
        </span>
      </div>
      <h3>${n.title}</h3>
      <p class="notice-short">${n.short}</p>
      <button class="read-btn" onclick="openNotice('${n.id}')">Read More</button>
    </div>`;
}

// Modals
function createModals() {
  modalContainer.innerHTML = "";
  notices.forEach(n => {
    modalContainer.innerHTML += `
      <div id="${n.id}" class="notice-modal">
        <div class="modal-content">
          <span class="close-btn" onclick="closeNotice('${n.id}')">&times;</span>
          <h2>${n.title}</h2>
          <p><strong>English:</strong><br>${n.contentEn}<br><br><strong>Hindi:</strong><br>${n.contentHi}</p>
        </div>
      </div>`;
  });
}

function openNotice(id){document.getElementById(id).style.display="block";}
function closeNotice(id){document.getElementById(id).style.display="none";}

function showAll(){
  document.getElementById("notices").style.display="none";
  document.getElementById("allUpdates").classList.add("active");
}
function hideAll(){
  document.getElementById("notices").style.display="block";
  document.getElementById("allUpdates").classList.remove("active");
}

// ================= Dropdown Fix =================
document.addEventListener("DOMContentLoaded", () => {
  const dropdownBtn = document.getElementById("dropdownBtn");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const dropdown = document.querySelector(".dropdown");

  if (dropdownBtn && dropdownMenu) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle("show");
      dropdownBtn.classList.toggle("active");
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!dropdownMenu.contains(e.target) && !dropdownBtn.contains(e.target)) {
        dropdownMenu.classList.remove("show");
        dropdownBtn.classList.remove("active");
      }
    });
  }

  // ✅ Mobile Fix: Keep dropdown clickable inside nav menu
  const navDropdowns = document.querySelectorAll(".dropdown .dropbtn");
  navDropdowns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const parent = btn.parentElement;
      parent.classList.toggle("active");

      // Hide other open dropdowns
      document.querySelectorAll(".dropdown").forEach(d => {
        if (d !== parent) d.classList.remove("active");
      });
    });
  });

  // Close dropdown if clicked outside
  window.addEventListener("click", (e) => {
    document.querySelectorAll(".dropdown").forEach(d => {
      if (!d.contains(e.target)) d.classList.remove("active");
    });
    
  });
});

  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


// Initial render
renderHome();
renderAll();
createModals();
