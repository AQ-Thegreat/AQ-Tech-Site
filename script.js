document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        // Hamburger animation toggle
        hamburger.classList.toggle('toggle');
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    // --- Sticky Navbar Shadow on Scroll ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 2px 20px rgba(0,0,0,0.4)";
            navbar.style.padding = "15px 0";
        } else {
            navbar.style.boxShadow = "none";
            navbar.style.padding = "20px 0";
        }
    });

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.2 // Trigger when 20% of element is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Optional: Stop observing once shown
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // --- Form Submission Handler (Web3Forms) ---
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;

        // Show loading state
        btn.innerText = 'Sending...';
        btn.disabled = true;

        try {
            const formData = new FormData(form);
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                btn.innerText = 'Sent Successfully!';
                btn.style.backgroundColor = '#00ff88';
                btn.style.color = '#0a192f';
                btn.style.border = 'none';
                form.reset();
            } else {
                btn.innerText = 'Failed to send';
                btn.style.backgroundColor = '#ff4444';
                btn.style.color = '#ffffff';
                btn.style.border = 'none';
            }
        } catch (error) {
            btn.innerText = 'Error occurred';
            btn.style.backgroundColor = '#ff4444';
            btn.style.color = '#ffffff';
            btn.style.border = 'none';
        }

        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
            btn.style.border = '';
            btn.disabled = false;
        }, 3000);
    });

    // --- Theme Toggle ---
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
    } else if (!prefersDark) {
        html.setAttribute('data-theme', 'light');
    }

    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        if (newTheme === 'dark') {
            html.removeAttribute('data-theme');
        } else {
            html.setAttribute('data-theme', newTheme);
        }

        localStorage.setItem('theme', newTheme);
    });

    // --- AI Chatbot ---
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');

    // Chatbot responses database
    const botResponses = {
        greetings: {
            keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'start'],
            response: "Hello! 👋 Welcome to AQ-Tech. I'm here to help you with any questions about our services, projects, or pricing. What would you like to know?"
        },
        services: {
            keywords: ['services', 'what do you do', 'what can you do', 'offer', 'provide', 'help with'],
            response: "We offer a wide range of IT services including:\n\n🌐 **Web Design & Development**\n💻 **Software Development**\n📱 **Mobile App Development**\n💡 **IT Consultation**\n\nAsk me about any specific service!"
        },
        web: {
            keywords: ['web', 'website', 'web design', 'web development', 'ecommerce', 'landing page', 'seo'],
            response: "Our web development team creates responsive, SEO-friendly websites. We build E-commerce sites, corporate portals, and custom web apps using modern tech like React and Node.js. Need a website? [Contact us](#contact)!"
        },
        software: {
            keywords: ['software', 'application', 'custom software', 'enterprise', 'system', 'erp', 'crm', 'management'],
            response: "We build custom software solutions to streamline operations. From Logistics Management (like our LogiTrack project) to HR systems, our software is scalable and secure. [Get a quote](#contact)!"
        },
        mobile: {
            keywords: ['mobile', 'app', 'ios', 'android', 'flutter', 'react native', 'phone'],
            response: "We develop native and cross-platform mobile apps for iOS and Android. Check out our **FitPulse App** or **Nova E-Commerce** in the portfolio! Ready to build your app? [Let's talk](#contact)."
        },
        freshmart: {
            keywords: ['freshmart', 'supermarket', 'grocery', 'online store', 'fresh mart'],
            response: "🥗 **FreshMart Local** is one of our featured web projects. It's a high-conversion e-commerce platform for a supermarket featuring real-time inventory tracking and delivery integration. [View in Portfolio](#portfolio)."
        },
        logitrack: {
            keywords: ['logitrack', 'logistics', 'fleet', 'tracking system', 'logi track'],
            response: "🚛 **LogiTrack Systems** is a custom enterprise software we built. It streamlines fleet operations, tracks deliveries in real-time, and improves logistical efficiency. [View in Portfolio](#portfolio)."
        },
        fitpulse: {
            keywords: ['fitpulse', 'fitness', 'gym', 'workout', 'health app', 'fit pulse'],
            response: "💪 **FitPulse App** is a mobile fitness companion we developed. It offers personalized workout plans, progress tracking, and nutrition guides. [View in Portfolio](#portfolio)."
        },
        tech_stack: {
            keywords: ['tech', 'technology', 'stack', 'tools', 'language', 'framework', 'react', 'node', 'python', 'javascript', 'css', 'html'],
            response: "We use cutting-edge technologies including:\n\n*   **Frontend**: React, Vue.js, Tailwind CSS\n*   **Backend**: Node.js, Python/Django, PHP\n*   **Mobile**: Flutter, React Native\n*   **Database**: MongoDB, PostgreSQL, Firebase"
        },
        process: {
            keywords: ['process', 'how it works', 'steps', 'timeline', 'long', 'workflow'],
            response: "Our process is simple and transparent:\n1.  **Consultation**: We discuss your needs.\n2.  **Planning**: We design a roadmap.\n3.  **Development**: We build your solution.\n4.  **Testing**: We ensure quality.\n5.  **Launch**: We go live! 🚀"
        },
        pricing: {
            keywords: ['price', 'cost', 'pricing', 'quote', 'how much', 'budget', 'rate', 'expensive', 'cheap'],
            response: "Our pricing depends on scope and complexity. A simple website starts lower than a custom enterprise system. **[Contact us](#contact)** for a free, no-obligation quote tailored to your needs!"
        },
        contact: {
            keywords: ['contact', 'reach', 'email', 'phone', 'call', 'talk', 'chat', 'whatsapp'],
            response: "You can reach us mostly via:\n\n📧 **Email:** contact.aqtech@gmail.com\n📞 **Phone:** +260 976 807 680\n💬 **WhatsApp:** [Click to Chat](https://wa.me/260976807680)\n\nOr use the form below!"
        },
        team: {
            keywords: ['team', 'who', 'developers', 'staff', 'company', 'about'],
            response: "AQ-Tech is a team of passionate innovators, developers, and strategists based in Lusaka, Zambia 🇿🇲. We are committed to technical excellence and client success."
        },
        location: {
            keywords: ['location', 'where', 'address', 'based', 'city', 'zambia', 'lusaka'],
            response: "We are proudly based in **Lusaka, Zambia** 🇿🇲, but we serve clients globally! You can find us at our office or connect virtually."
        },
        thanks: {
            keywords: ['thank', 'appreciate', 'helpful', 'good', 'cool', 'awesome', 'great'],
            response: "You're very welcome! 😊 We're happy to help. Let us know if you have any other questions!"
        },
        bye: {
            keywords: ['bye', 'goodbye', 'see you', 'later', 'ciao'],
            response: "Goodbye! 👋 Thanks for chatting with AQ-Tech. Have a wonderful day!"
        }
    };

    const fallbackResponses = [
        "That's a great question! For specific details, I'd recommend [contacting our team](#contact) directly.",
        "I'm not 100% sure about that, but our experts definitely are! Please [send us a message](#contact).",
        "I'd love to help, but that might need a human touch. Please [reach out to us](#contact)!"
    ];

    function toggleChatbot() {
        chatbotToggle.classList.toggle('active');
        chatbotContainer.classList.toggle('active');
        if (chatbotContainer.classList.contains('active')) {
            chatbotInput.focus();
        }
    }

    function closeChatbot() {
        chatbotToggle.classList.remove('active');
        chatbotContainer.classList.remove('active');
    }

    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${isUser ? 'user-message' : 'bot-message'}`;

        // Convert markdown-style links to actual links
        const formattedMessage = message.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color: var(--primary-color); text-decoration: underline;">$1</a>');

        messageDiv.innerHTML = `<p>${formattedMessage.replace(/\n/g, '<br>')}</p>`;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chat-message bot-message typing-indicator';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = '<span></span><span></span><span></span>';
        chatbotMessages.appendChild(typingDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function removeTypingIndicator() {
        const typing = document.getElementById('typingIndicator');
        if (typing) typing.remove();
    }

    function getBotResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        let bestMatch = null;
        let highestScore = 0;

        for (const category in botResponses) {
            const { keywords, response } = botResponses[category];
            let score = 0;

            // Simple scoring: +1 for each keyword match
            keywords.forEach(keyword => {
                if (lowerMessage.includes(keyword)) {
                    score += keyword.length; // Weigh longer keywords higher (e.g., "web design" > "web")
                }
            });

            if (score > highestScore) {
                highestScore = score;
                bestMatch = response;
            }
        }

        if (bestMatch && highestScore > 0) {
            return bestMatch;
        }

        return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    }

    function handleUserMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;

        addMessage(message, true);
        chatbotInput.value = '';

        showTypingIndicator();

        setTimeout(() => {
            removeTypingIndicator();
            const response = getBotResponse(message);
            addMessage(response);
        }, 1000 + Math.random() * 500);
    }

    chatbotToggle.addEventListener('click', toggleChatbot);
    chatbotClose.addEventListener('click', closeChatbot);

    chatbotSend.addEventListener('click', handleUserMessage);

    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserMessage();
        }
    });

    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    });

    // --- Back to Top ---
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Portfolio Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                }
            });
        });
    });

    // --- Stats Animation ---
    const statsSection = document.getElementById('stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let started = false;

    function startCount(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const count = +el.innerText;
        const speed = 50; // Controls animation duration (Lower value = faster)
        const inc = target / speed;

        if (count < target) {
            el.innerText = Math.ceil(count + inc);
            setTimeout(() => startCount(el), 20);
        } else {
            el.innerText = target + '+';
        }
    }

    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !started) {
            statNumbers.forEach(num => startCount(num));
            started = true;
        }
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // --- FAQ Accordion ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = question.nextElementSibling;

            // Toggle active class
            item.classList.toggle('active');

            // Toggle max-height for smooth animation
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }

            // Close other items (Accordion behavior)
            faqQuestions.forEach(otherQuestion => {
                const otherItem = otherQuestion.parentElement;
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherQuestion.nextElementSibling.style.maxHeight = '0';
                }
            });
        });
    });
});