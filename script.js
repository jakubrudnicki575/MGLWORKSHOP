function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  const icon = document.getElementById("hamburger");
  menu.classList.toggle("show");
  if (menu.classList.contains("show")) {
    icon.textContent = "✕";
    icon.style.color = "#D8975A";
  } else {
    icon.textContent = "☰";
    icon.style.color = "#201B1D";
  }
}
function closeMenu() {
  const menu = document.getElementById("mobileMenu");
  const icon = document.getElementById("hamburger");
  menu.classList.remove("show");
  icon.textContent = "☰";
}



/* --- PRZEŁĄCZANIE FORMULARZY KONTAKTOWYCH --- */
function switchForm(formType, clickedBtn) {
    const generalForm = document.getElementById('general-form');
    const quoteForm = document.getElementById('quote-form');
    
    if (!generalForm || !quoteForm) return; 

    // 1. Ukryj wszystkie formularze
    generalForm.classList.remove('active-form');
    quoteForm.classList.remove('active-form');
    
    // 2. Zresetuj przyciski (usuń kolor)
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // 3. Pokaż właściwy formularz i pokoloruj przycisk
    if (formType === 'general') {
        generalForm.classList.add('active-form');
        if (clickedBtn) clickedBtn.classList.add('active');
    } else if (formType === 'quote') {
        quoteForm.classList.add('active-form');
        if (clickedBtn) clickedBtn.classList.add('active');
    }
}

// --- FUNKCJA SPRAWDZAJĄCA LINK ---
function checkHashForForm() {
    const generalBtn = document.querySelectorAll('.tab-btn')[0]; // Pierwszy przycisk
    const quoteBtn = document.querySelectorAll('.tab-btn')[1];   // Drugi przycisk
    
    // Upewniamy się, że przyciski w ogóle istnieją na stronie
    if (!generalBtn || !quoteBtn) return;

    if (window.location.hash === '#quote') {
        switchForm('quote', quoteBtn);
    } else {
        // Jeśli ktoś usunie #quote z linku (np. kliknie zwykłe "Contact"), wróć do zwykłego formularza
        switchForm('general', generalBtn);
    }
}

// 1. Sprawdza link po załadowaniu strony (gdy ktoś wchodzi z innej podstrony)
document.addEventListener('DOMContentLoaded', checkHashForForm);

// 2. Sprawdza link, gdy zmieni się jego końcówka na tej samej stronie (kliknięcie w menu "Get a Quote")
window.addEventListener('hashchange', checkHashForForm);