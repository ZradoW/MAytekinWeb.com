// DOM yüklendiğinde çalışacak fonksiyon
document.addEventListener('DOMContentLoaded', function() {
    // Header menüsü mobil açılır menü
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'block' ? 'none' : 'block';
        });
    }
    
    // Hero slider
    const slides = document.querySelectorAll('.hero-slider .slide');
    let currentSlide = 0;
    let slideInterval;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }
    
    // Slider'ı her 5 saniyede bir değiştir
    slideInterval = setInterval(nextSlide, 5000);
    
    // Slider üzerinde fareyle gelince duraklat
    const slider = document.querySelector('.hero-slider');
    if (slider) {
        slider.addEventListener('mouseenter', function() {
            clearInterval(slideInterval);
        });
        
        slider.addEventListener('mouseleave', function() {
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
    
    // Slider kontrolleri
    window.nextSlide = nextSlide;
    window.prevSlide = prevSlide;
    
    // Form gönderim işlevselliği
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form verilerini al
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            // Gelişmiş doğrulama
            let isValid = true;
            let errors = [];
            
            if (name.length < 2) {
                errors.push('İsim en az 2 karakter olmalıdır');
                isValid = false;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                errors.push('Geçerli bir email adresi giriniz');
                isValid = false;
            }
            
            const phoneRegex = /^(\+90|0)?5\d{9}$/;
            if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
                errors.push('Geçerli bir telefon numarası giriniz (örn: 05551234567)');
                isValid = false;
            }
            
            if (message.length < 10) {
                errors.push('Mesaj en az 10 karakter olmalıdır');
                isValid = false;
            }
            
            if (isValid) {
                // Gerçek bir uygulamada burada form verilerini sunucuya gönderirsiniz
                alert('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');
                contactForm.reset();
            } else {
                alert('Lütfen aşağıdaki hataları düzeltin:\n\n' + errors.join('\n'));
            }
        });
    }
    
    // Smooth scroll (yumuşak kaydırma) işlevselliği
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                // Header yüksekliğini hesaba katarak scroll yap
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                window.scrollTo({
                    top: targetSection.offsetTop - headerHeight - 20, // 20px ek boşluk
                    behavior: 'smooth'
                });
                
                // Mobil menüyü kapat
                if (navMenu) {
                    navMenu.style.display = 'none';
                }
            }
        });
    });
    
    // Scroll animasyonları
    function revealOnScroll() {
        const elements = document.querySelectorAll('.service-card, .about-content, .review-card, .contact-form, .stat, .blog-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Elementleri görünür yapmak için başlangıç stilleri
    const elementsToAnimate = document.querySelectorAll('.service-card, .about-content, .review-card, .contact-form, .stat, .blog-card');
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(25px)';
        element.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    });
    
    window.addEventListener('scroll', revealOnScroll);
    
    // Sayfa yüklendiğinde ilk görünüm için kontrol et
    revealOnScroll();
    
    // Hizmet kartları için ek animasyonlar
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-20px) scale(1.03)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Blog kartları için animasyonlar
    const blogCards = document.querySelectorAll('.blog-card');
    blogCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Hakkımızda stats animasyonu
    const stats = document.querySelectorAll('.stat h4');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateValue(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    stats.forEach(stat => {
        observer.observe(stat);
    });
    
    function animateValue(element) {
        const text = element.textContent;
        const isPercentage = text.includes('%');
        const isNumber = /\d+/.test(text);
        
        if (isNumber) {
            const finalValue = parseInt(text.match(/\d+/)[0]);
            const prefix = text.replace(/\d+/g, '');
            let currentValue = 0;
            const increment = Math.ceil(finalValue / 50);
            
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    currentValue = finalValue;
                    clearInterval(timer);
                }
                element.textContent = prefix + currentValue + (isPercentage ? '%' : (text.includes('Yıllık') ? ' Yıllık' : '+'));
            }, 20);
        }
    }
    
    // Geri dön butonu
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.style.display = 'block';
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        });
        
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Performans iyileştirmesi için scroll event'i optimize et
    let isScrolling;
    window.addEventListener('scroll', function() {
        window.clearTimeout(isScrolling);
        isScrolling = setTimeout(function() {
            // Scroll sonrası yapılacak işlemler
            updateHeaderOnScroll();
        }, 66); // ~60fps
    });
    
    function updateHeaderOnScroll() {
        const header = document.querySelector('.main-header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(26, 42, 108, 0.95)';
                header.style.padding = '10px 0';
                header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            } else {
                header.style.background = 'linear-gradient(135deg, #1a2a6c 0%, #b21f1f 100%)';
                header.style.padding = '15px 0';
                header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            }
        }
    }
    
    // Form input validasyonu
    const formInputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearError(this);
        });
    });
    
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        
        if (!value) {
            showError(field, 'Bu alan boş bırakılamaz');
            return false;
        }
        
        if (fieldName === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showError(field, 'Geçerli bir email adresi giriniz');
                return false;
            }
        }
        
        if (fieldName === 'phone') {
            const phoneRegex = /^(\+90|0)?5\d{9}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                showError(field, 'Geçerli bir telefon numarası giriniz');
                return false;
            }
        }
        
        if (fieldName === 'name' && value.length < 2) {
            showError(field, 'İsim en az 2 karakter olmalıdır');
            return false;
        }
        
        if (fieldName === 'message' && value.length < 10) {
            showError(field, 'Mesaj en az 10 karakter olmalıdır');
            return false;
        }
        
        return true;
    }
    
    function showError(field, message) {
        field.style.borderColor = '#ff4757';
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.style.color = '#ff4757';
            errorElement.style.fontSize = '0.85rem';
            errorElement.style.marginTop = '5px';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }
    
    function clearError(field) {
        field.style.borderColor = '#e0e0e0';
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    // AI Chat Sistemi
    const chatToggle = document.getElementById('chatToggle');
    const chatContainer = document.querySelector('.chat-container');
    const chatClose = document.getElementById('chatClose');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    
    if (chatToggle && chatContainer && chatClose && chatMessages && chatInput && chatSend) {
        // Chat açma/kapama
        chatToggle.addEventListener('click', function() {
            chatContainer.classList.toggle('active');
        });
        
        chatClose.addEventListener('click', function() {
            chatContainer.classList.remove('active');
        });
        
        // Mesaj gönderme
        function sendMessage() {
            const message = chatInput.value.trim();
            if (message) {
                // Kullanıcı mesajı ekle
                addMessage(message, 'user');
                chatInput.value = '';
                
                // Bot yanıtı gecikmeli olarak ekle
                setTimeout(() => {
                    const botResponse = generateBotResponse(message);
                    addMessage(botResponse, 'bot');
                }, 1000);
            }
        }
        
        // Mesaj gönderme butonu
        chatSend.addEventListener('click', sendMessage);
        
        // Enter tuşuyla mesaj gönderme
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        // Mesaj ekleme fonksiyonu
        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('message');
            messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
            
            const messageContent = document.createElement('div');
            messageContent.classList.add('message-content');
            
            if (sender === 'user') {
                messageContent.innerHTML = `<i class="fas fa-user"></i> ${text}`;
            } else {
                messageContent.innerHTML = `<i class="fas fa-robot"></i> ${text}`;
            }
            
            messageDiv.appendChild(messageContent);
            chatMessages.appendChild(messageDiv);
            
            // Otomatik olarak en alta kaydır
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        // Basit bir AI yanıtlama sistemi
        function generateBotResponse(userMessage) {
            const lowerCaseMessage = userMessage.toLowerCase();
            
            // Sık sorulan sorulara göre yanıtlar
            if (lowerCaseMessage.includes('merhaba') || lowerCaseMessage.includes('selam')) {
                return "Merhaba! MAytekinWeb AI asistanı olarak buradayım. Sitemizle ilgili her türlü soruyu sorabilirsiniz.";
            } else if (lowerCaseMessage.includes('fiyat') || lowerCaseMessage.includes('ücret') || lowerCaseMessage.includes('ne kadar')) {
                return "Fiyatlarımız hizmet türüne göre değişiklik göstermektedir. E-ticaret siteleri 28.000₺, Kurumsal siteler 20.000₺, Blog siteleri 10.000₺, Haber siteleri 16.000₺, Portfolyo siteleri 12.000₺, Aylık bakım hizmeti 2.000₺'dir.";
            } else if (lowerCaseMessage.includes('hizmet') || lowerCaseMessage.includes('ne yap') || lowerCaseMessage.includes('neler yap')) {
                return "Web tasarım, e-ticaret siteleri, kurumsal web siteleri, bloglar, haber siteleri, portfolyo siteleri ve web sitesi bakım hizmetleri sunuyoruz.";
            } else if (lowerCaseMessage.includes('iletişim') || lowerCaseMessage.includes('telefon') || lowerCaseMessage.includes('email')) {
                return "Bizimle 05014951609 telefon numaramızdan veya maytekinim23@gmail.com email adresimizden iletişime geçebilirsiniz. 7/24 hizmet veriyoruz.";
            } else if (lowerCaseMessage.includes('çalışma') || lowerCaseMessage.includes('saat')) {
                return "Tüm hizmetlerimiz 7/24 devam etmektedir. Web sitenizin sürekli çalışır durumda kalmasını sağlıyoruz.";
            } else if (lowerCaseMessage.includes('teşekkür') || lowerCaseMessage.includes('teşekkür ederim')) {
                return "Rica ederim! Daha fazla sorunuz varsa memnuniyetle yardımcı olurum.";
            } else if (lowerCaseMessage.includes('kapan') || lowerCaseMessage.includes('görüşürüz')) {
                return "Görüşmek üzere! Her zaman buradayım.";
            } else {
                // Genel yanıtlar
                const generalResponses = [
                    "Bu konuda size yardımcı olabilmem için daha fazla bilgi verebilir misiniz?",
                    "Web tasarım ve geliştirme konusunda uzman ekibimizle size en iyi hizmeti sunuyoruz.",
                    "Sitemizdeki hizmetlerimiz hakkında daha fazla bilgi almak ister misiniz?",
                    "Projelerinizde size en iyi çözümü sunmak için buradayız.",
                    "Dijital varlığınızı güçlendirmek için en iyi çözümleri sizin için hazırlıyoruz."
                ];
                
                return generalResponses[Math.floor(Math.random() * generalResponses.length)];
            }
        }
    }
    
    // Hizmet detayları modal
    const serviceModal = document.getElementById('service-details');
    const closeModal = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalDescription = document.getElementById('modal-description');
    const modalFeaturesList = document.getElementById('modal-features-list');
    const modalProcessList = document.getElementById('modal-process-list');
    
    // Hizmet detay butonları
    const serviceDetailButtons = document.querySelectorAll('.service-detail-btn');
    
    serviceDetailButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const serviceType = this.getAttribute('data-service');
            openServiceModal(serviceType);
        });
    });
    
    // Modal kapatma
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            serviceModal.style.display = 'none';
        });
    }
    
    // Modal dışına tıklanınca kapat
    window.addEventListener('click', function(e) {
        if (e.target === serviceModal) {
            serviceModal.style.display = 'none';
        }
    });
    
    // Hizmet detayları verileri
    const serviceDetails = {
        ecommerce: {
            title: "E-Ticaret Siteleri",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            description: "Modern, kullanıcı dostu ve güvenli e-ticaret siteleri geliştiriyoruz. Entegre ödeme sistemleri, kargo takibi, stok yönetimi ve kullanıcı paneli ile tüm ihtiyaçlarınızı karşılayan çözümler sunuyoruz.",
            features: [
                "Responsive (mobil uyumlu) tasarım",
                "SSL Güvenlik Sertifikası",
                "SEO Uyumlu Yapı",
                "Kullanıcı Paneli",
                "Stok Takip Sistemi",
                "Entegre Kargo Sistemi"
            ],
            process: [
                "İhtiyaç Analizi ve Planlama",
                "Tasarım ve Prototipleme",
                "Geliştirme ve Entegrasyon",
                "Test ve Kalite Kontrol",
                "Yayın ve Eğitim"
            ]
        },
        corporate: {
            title: "Kurumsal Web Siteleri",
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            description: "Kurumsal kimliğinizi yansıtan, profesyonel ve güven veren web siteleri geliştiriyoruz. Marka değerlerinizi ön plana çıkaran, kullanıcı dostu arayüzlerle hedef kitlenize ulaşmanızı sağlıyoruz.",
            features: [
                "Marka Kimliği Uyumlu Tasarım",
                "Responsive (mobil uyumlu) yapı",
                "SEO Uyumlu",
                "İçerik Yönetim Sistemi",
                "Hızlı Yükleme Performansı",
                "7/24 Güvenlik İzleme"
            ],
            process: [
                "Marka Analizi ve Strateji",
                "Bilgi Mimarisi ve Tasarım",
                "Geliştirme ve Entegrasyon",
                "Test ve Optimizasyon",
                "Yayın ve Desteği"
            ]
        },
        blog: {
            title: "Blog Siteleri",
            image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
            description: "İçerik üretmeyi sevdiren, kullanıcı dostu ve SEO uyumlu blog siteleri geliştiriyoruz. Sosyal medya entegrasyonu, yazar panelleri ve etkileşimli yapılarla blog deneyimini geliştiriyoruz.",
            features: [
                "SEO Dostu Yapı",
                "Sosyal Medya Entegrasyonu",
                "Yazar Panelli Sistem",
                "Yorum Sistemi",
                "Kategori ve Etiket Yönetimi",
                "Responsive Tasarım"
            ],
            process: [
                "İçerik Stratejisi Belirleme",
                "Tasarım ve Geliştirme",
                "SEO Ayarlamaları",
                "İçerik Ekleme ve Test",
                "Yayın ve Eğitim"
            ]
        },
        news: {
            title: "Haber Siteleri",
            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            description: "Okuyucuyu etkileyen, hızlı ve etkileşimli haber platformları geliştiriyoruz. Kategori sistemleri, yazar panelleri ve yorum sistemleriyle haber sitenizi profesyonelleştiriyoruz.",
            features: [
                "Kategori ve Alt Kategori Sistemi",
                "Yazar Panelli Sistem",
                "Yorum ve Puanlama Sistemi",
                "Arama ve Filtreleme",
                "Sosyal Paylaşım",
                "Responsive Tasarım"
            ],
            process: [
                "İçerik Mimarisi Planlama",
                "Tasarım ve Geliştirme",
                "Yazar Paneli Entegrasyonu",
                "Test ve Optimizasyon",
                "Yayın ve Eğitim"
            ]
        },
        portfolio: {
            title: "Portfolyo Siteleri",
            image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=580&q=80",
            description: "Yeteneklerinizi ve eserlerinizi etkileyici bir şekilde sergileyebileceğiniz, görsel açıdan etkileyici portfolyo siteleri geliştiriyoruz. Sektörel ihtiyaçlara uygun özel çözümler sunuyoruz.",
            features: [
                "Görsel Odaklı Tasarım",
                "Responsive (mobil uyumlu) yapı",
                "Galeri Sistemi",
                "Kategori ve Filtreleme",
                "İletişim Entegrasyonu",
                "SEO Uyumlu"
            ],
            process: [
                "İhtiyaç Analizi",
                "Tasarım ve Prototipleme",
                "Geliştirme ve Entegrasyon",
                "İçerik Ekleme ve Test",
                "Yayın ve Desteği"
            ]
        },
        maintenance: {
            title: "Bakım & Onarım",
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            description: "Web sitenizin sürekli çalışır durumda kalmasını sağlayarak, teknik destek ve güncelleme hizmetleriyle güvenli bir dijital varlık oluşturuyoruz. Güvenlik güncellemeleri, içerik yönetimi ve teknik destek hizmetlerimizle hizmetinizdeyiz.",
            features: [
                "Güvenlik Güncellemeleri",
                "Yedekleme Sistemleri",
                "7/24 Destek",
                "Performans Optimizasyonu",
                "İçerik Güncellemeleri",
                "SEO Bakımı"
            ],
            process: [
                "Mevcut Sitelerin Analizi",
                "Güvenlik Risklerinin Belirlenmesi",
                "Güncelleme ve Onarım Planı",
                "Uygulama ve Test",
                "Sürekli Destek ve Takip"
            ]
        }
    };
    
    function openServiceModal(serviceType) {
        const service = serviceDetails[serviceType];
        
        if (service) {
            modalTitle.textContent = service.title;
            modalImage.src = service.image;
            modalImage.alt = service.title;
            modalDescription.innerHTML = `<p>${service.description}</p>`;
            
            // Özellikleri güncelle
            modalFeaturesList.innerHTML = '';
            service.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                modalFeaturesList.appendChild(li);
            });
            
            // Süreci güncelle
            modalProcessList.innerHTML = '';
            service.process.forEach(step => {
                const li = document.createElement('li');
                li.textContent = step;
                modalProcessList.appendChild(li);
            });
            
            serviceModal.style.display = 'block';
        }
    }
    
    // Sayfa yükleme animasyonu
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
});

// Slider fonksiyonları global olarak erişilebilir olmalı
if (typeof nextSlide === 'undefined') {
    window.nextSlide = function() {
        clearInterval(slideInterval);
        nextSlide && nextSlide();
        slideInterval = setInterval(nextSlide, 5000);
    };
    
    window.prevSlide = function() {
        clearInterval(slideInterval);
        prevSlide && prevSlide();
        slideInterval = setInterval(nextSlide, 5000);
    };
}