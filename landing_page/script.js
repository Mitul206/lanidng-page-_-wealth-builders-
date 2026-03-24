document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Language Toggle Logic with Hardcoded Dictionary
    const translations = {
        "nav_home": { en: "Home", hi: "होम" },
        "nav_reality": { en: "Reality", hi: "सच्चाई" },
        "nav_paths": { en: "Two Ways", hi: "दो तरीके" },
        "nav_future": { en: "Future", hi: "भविष्य" },
        "book_call": { en: "Book a Call", hi: "कॉल बुक करें" },
        "book_disco": { en: "Book a Discovery Call", hi: "डिस्कवरी कॉल बुक करें" },
        "hero_badge": { en: "✨ The New Era of Wealth Creation", hi: "✨ धन निर्माण का नया युग" },
        "hero_title": { en: "Build Real Wealth with <br><span class=\"text-gradient\">Proven Systems</span>", hi: "प्रमाणित सिस्टम के साथ <br><span class=\"text-gradient\">सच्ची दौलत बनाएं</span>" },
        "hero_subtitle": { en: "Most people work hard their entire life yet never escape the cycle of earning and expenses. Let's take your financial growth further.", hi: "ज्यादातर लोग जीवन भर कड़ी मेहनत करते हैं लेकिन कभी भी कमाई और खर्च के चक्र से बाहर नहीं निकल पाते। आइए आपके वित्तीय विकास को और आगे ले चलें।" },
        "review_score": { en: "4.9", hi: "4.9" },
        "review_text": { en: "Trusted by 1,700+ entrepreneurs", hi: "1,700+ उद्यमियों का भरोसा" },
        "trust_headline": { en: "A Legacy of Trust & Global Impact", hi: "विश्वास और वैश्विक प्रभाव की विरासत" },
        "trust_subhead": { en: "Powered by over five decades of Japanese innovation from Enagic, we offer one of the world's most reliable systems helping individuals build a global business rooted in health, purpose, and financial freedom.", hi: "Enagic की पांच दशकों से अधिक की जापानी नवाचार द्वारा संचालित, हम व्यक्तियों को स्वास्थ्य, उद्देश्य और वित्तीय स्वतंत्रता पर आधारित वैश्विक व्यवसाय बनाने में मदद करने वाली दुनिया की सबसे भरोसेमंद प्रणालियों में से एक प्रदान करते हैं।" },
        "trust_stat_1_val": { en: "150+", hi: "150+" },
        "trust_stat_1_desc": { en: "Countries Reached", hi: "देशों तक पहुंच" },
        "trust_stat_2_val": { en: "50+ Years", hi: "50+ वर्ष" },
        "trust_stat_2_desc": { en: "Proven Japanese Technology", hi: "मान्यताप्राप्त जापानी तकनीक" },
        "trust_stat_3_val": { en: "Millions", hi: "लाखों" },
        "trust_stat_3_desc": { en: "Lives Impacted Worldwide", hi: "विश्वभर में जीवन प्रभावित" },
        "reality_title": { en: "The Reality Of Most <span class=\"text-gradient\">Income Sources</span>", hi: "अधिकांश <span class=\"text-gradient\">आय स्रोतों</span> की सच्चाई" },
        "real_1_title": { en: "Taxi Driver", hi: "टैक्सी चालक" },
        "real_1_desc": { en: "High effort, limited by hours in a day. Income stops the moment driving stops.", hi: "दिन के घंटों तक सीमित। ड्राइविंग रुकते ही आय रुक जाती है।" },
        "real_2_title": { en: "Food Stall Owner", hi: "फूड स्टॉल मालिक" },
        "real_2_desc": { en: "High overhead, constant manual presence required. Tied to a specific location.", hi: "लगातार शारीरिक उपस्थिति आवश्यक। एक ही स्थान से बंधा हुआ।" },
        "real_3_title": { en: "Freelancer", hi: "फ्रीलांसर" },
        "real_3_desc": { en: "Always chasing the next client. You are your own bottleneck for scale.", hi: "हमेशा अगले क्लाइंट के पीछे भागना। आप खुद अपनी प्रगति रोक रहे हैं।" },
        "real_4_title": { en: "Traditional Job", hi: "पारंपरिक नौकरी" },
        "real_4_desc": { en: "Trading time for fixed money. Linear growth while inflation compounds.", hi: "निश्चित धन के लिए समय देना। महंगाई तेजी से बढ़ती है जबकि आय धीमी।" },
        "path_title": { en: "Which <span class=\"text-gradient\">Business Path</span> will you choose?", hi: "आप कौन सा <span class=\"text-gradient\">व्यवसाय मार्ग</span> चुनेंगे?" },
        "path_subtitle": { en: "Not all businesses are created equal. One path leads to survival, the other to true wealth creation.", hi: "सभी व्यवसाय समान नहीं बनाए जाते हैं। एक रास्ता अस्तित्व की ओर ले जाता है, दूसरा सच्ची संपत्ति के निर्माण की ओर।" },
        "path_box_1_title": { en: "Small Traditional Business", hi: "छोटा पारंपरिक व्यवसाय" },
        "p_b_1_li1": { en: "Requires your daily physical presence", hi: "आपकी दैनिक शारीरिक उपस्थिति की आवश्यकता है" },
        "p_b_1_li2": { en: "Income depends on personal effort", hi: "आय व्यक्तिगत प्रयासों पर निर्भर करती है" },
        "p_b_1_li3": { en: "Growth is slow and limited", hi: "विकास धीमा और सीमित है" },
        "p_b_1_li4": { en: "Difficult to scale beyond a point", hi: "एक बिंदु के बाद विस्तार करना कठिन है" },
        "path_box_2_title": { en: "Wealth Creating Business", hi: "धन सृजन व्यवसाय" },
        "p_b_2_li1": { en: "Solves problems for large numbers of people", hi: "बड़ी संख्या में लोगों की समस्याओं का समाधान करता है" },
        "p_b_2_li2": { en: "Uses systems, technology, and networks", hi: "सिस्टम, तकनीक और नेटवर्क का उपयोग करता है" },
        "p_b_2_li3": { en: "Can expand beyond one city or country", hi: "एक शहर या देश से परे विस्तार कर सकता है" },
        "p_b_2_li4": { en: "Scalable income potential over time", hi: "समय के साथ स्केलेबल आय क्षमता" },
        "path_decision_title": { en: "Your Decision Shapes Your Future", hi: "आपका निर्णय आपके भविष्य को आकार देता है" },
        "path_decision_desc": { en: "One choice leads to working harder for the same results. The other leads to working smarter for exponential growth.", hi: "एक विकल्प उसी परिणाम के लिए कड़ी मेहनत की ओर ले जाता है। दूसरा घातीय वृद्धि के लिए स्मार्ट तरीके से काम करने की ओर ले जाता है।" },
        "comp_detail_title": { en: "Two Ways to Build a <span class=\"text-gradient\">Wealth Creating Business</span>", hi: "एक <span class=\"text-gradient\">धन सृजन व्यवसाय</span> बनाने के दो तरीके" },
        "comp_detail_subtitle": { en: "Both can create wealth, but one requires massive investment and risk, while the other leverages proven systems.", hi: "दोनों धन पैदा कर सकते हैं, लेकिन एक के लिए भारी निवेश और जोखिम की आवश्यकता होती है, जबकि दूसरा सिद्ध प्रणालियों का लाभ उठाता है।" },
        "path_trad_title": { en: "Traditional Business", hi: "पारंपरिक व्यवसाय" },
        "p_t_1_h": { en: "Huge Capital Investment", hi: "भारी पूंजी निवेश" },
        "p_t_1_d": { en: "Lakhs to crores needed upfront", hi: "लाखों से करोड़ों रुपये की अग्रिम आवश्यकता" },
        "p_t_2_h": { en: "R&D Team Required", hi: "अनुसंधान एवं विकास टीम आवश्यक" },
        "p_t_2_d": { en: "Product development expertise", hi: "उत्पाद विकास विशेषज्ञता" },
        "p_t_3_h": { en: "Manufacturing & Warehouse", hi: "विनिर्माण और गोदाम" },
        "p_t_3_d": { en: "Production, inventory management", hi: "उत्पादन, सूची प्रबंधन" },
        "p_t_4_h": { en: "Multiple Departments", hi: "कई विभाग" },
        "p_t_4_d": { en: "HR, marketing, sales, operations", hi: "मानव संसाधन, विपणन, बिक्री, संचालन" },
        "p_t_5_h": { en: "Complex Financial Planning", hi: "जटिल वित्तीय योजना" },
        "p_t_5_d": { en: "Loans, investors, financial risk", hi: "ऋण, निवेशक, वित्तीय जोखिम" },
        "path_trad_foot": { en: "High risk, Complex management, Uncertain success rate", hi: "उच्च जोखिम, जटिल प्रबंधन, अनिश्चित सफलता दर" },
        
        "path_direct_title": { en: "Direct Selling Industry", hi: "डायरेक्ट सेलिंग इंडस्ट्री" },
        "p_d_1_h": { en: "Biggest Sales Platform", hi: "सबसे बड़ा बिक्री मंच" },
        "p_d_1_d": { en: "Largest earning opportunity from sales", hi: "बिक्री से कमाई का सबसे बड़ा अवसर" },
        "p_d_2_h": { en: "Created Most Billionaires", hi: "सबसे अधिक अरबपति बनाए" },
        "p_d_2_d": { en: "Proven track record of wealth creation", hi: "धन सृजन का सिद्ध ट्रैक रिकॉर्ड" },
        "p_d_3_h": { en: "Low Investment", hi: "कम निवेश" },
        "p_d_3_d": { en: "Minimal capital required to start", hi: "शुरू करने के लिए न्यूनतम पूंजी की आवश्यकता" },
        "p_d_4_h": { en: "Technology & Solutions", hi: "प्रौद्योगिकी और समाधान" },
        "p_d_4_d": { en: "Uses tech to solve people's problems", hi: "लोगों की समस्याओं को हल करने के लिए तकनीक का उपयोग" },
        "p_d_5_h": { en: "Business of 21st Century", hi: "21वीं सदी का व्यवसाय" },
        "p_d_5_d": { en: "Revolutionary products & approach", hi: "क्रांतिकारी उत्पाद और दृष्टिकोण" },
        "path_direct_foot": { en: "The smartest way to build wealth in the Modern Economy", hi: "आधुनिक अर्थव्यवस्था में धन बनाने का सबसे स्मार्ट तरीका" },
        "comp_final_cta": { en: "Discover Your Smarter Path", hi: "अपना बेहतर रास्ता चुनें" },
        "fut_title": { en: "A Future Without <span class=\"text-gradient\">Borders</span>", hi: "सीमाओं के बिना <span class=\"text-gradient\">एक भविष्य</span>" },
        "fut_desc": { en: "When you tap into international systems, you stop worrying about local economies. Your potential becomes global.", hi: "जब आप अंतरराष्ट्रीय सिस्टम से जुड़ते हैं, तो आप स्थानीय अर्थव्यवस्था की चिंता छोड़ देते हैं। आप वैश्विक हो जाते हैं।" },
        "fut_f1_t": { en: "Global Scale", hi: "वैश्विक स्तर" },
        "fut_f1_d": { en: "Reach customers seamlessly across 100+ countries.", hi: "100+ देशों में ग्राहकों तक आसानी से पहुंचें।" },
        "fut_f2_t": { en: "Automation First", hi: "स्वचालन पहले" },
        "fut_f2_d": { en: "Systems that work and sell while you sleep.", hi: "ऐसे सिस्टम जो आपके सोते समय भी काम करते हैं और बेचते हैं।" },
        "mentor_title": { en: "Meet <span class=\"text-gradient\">Suresh Chalodiya</span>", hi: "मिलिए <span class=\"text-gradient\">सुरेश चालोदिया से</span>" },
        "mentor_p1": { en: "With over two decades of experience in global business systems, Suresh has successfully guided thousands of individuals out of the traditional rat race and into self-sustaining, wealth-generating digital models.", hi: "वैश्विक व्यापार प्रणालियों में दो दशकों से अधिक के अनुभव के साथ, सुरेश ने सफलतापूर्वक हजारों व्यक्तियों को पारंपरिक नौकरी की दौड़ से बाहर निकालकर आत्मनिर्भर, धन पैदा करने वाले डिजिटल मॉडल में मार्गदर्शन किया है।" },
        "mentor_p2": { en: "His philosophy isn't just about making money—it's about reclaiming your time and building a legacy that supports your family's future across generations.", hi: "उनका दर्शन सिर्फ पैसा कमाने के बारे में नहीं है—यह अपना समय वापस पाने और एक ऐसी विरासत बनाने के बारे में है जो पीढ़ियों तक आपके परिवार के भविष्य का समर्थन करती है।" },
        "mentor_quote": { en: "\"True financial freedom begins the moment you stop trading your time for a paycheck, and start building systems that work for you.\"", hi: "\"सच्ची वित्तीय स्वतंत्रता तब शुरू होती है जब आप पेचेक के लिए अपने समय का व्यापार करना बंद कर देते हैं, और ऐसे सिस्टम बनाना शुरू करते हैं जो आपके लिए काम करते हैं।\"" },
        "foot_desc": { en: "Empowering individuals with modern systems to realize true financial freedom and international reach.", hi: "सच्ची वित्तीय स्वतंत्रता और अंतरराष्ट्रीय पहुंच का एहसास कराने के लिए आधुनिक प्रणालियों के साथ व्यक्तियों को सशक्त बनाना।" },
        "foot_title": { en: "Meet Your Mentor", hi: "अपने मेंटर से मिलें" },
        "foot_rights": { en: "Bliss International. All Rights Reserved. Legal & Privacy Hub", hi: "ब्लिस इंटरनेशनल। सर्वाधिकार सुरक्षित। कानूनी एवं गोपनीयता केंद्र" },
        "trad_header": { en: "The Reality of Traditional Business", hi: "पारंपरिक व्यापार की वास्तविकता" },
        "trad_subhead": { en: "Why the standard path may not be the most efficient route to true wealth.", hi: "क्यों मानक मार्ग सच्ची संपत्ति का सबसे कुशल मार्ग नहीं हो सकता है।" },
        "trad_title_1": { en: "The Illusion of Freedom", hi: "स्वतंत्रता का भ्रम" },
        "trad_p_1": { en: "Many start a traditional business aiming for freedom, but often find themselves buying a 24/7 job. The overhead costs, inventory management, and staffing issues quickly consume any expected free time.", hi: "कई लोग स्वतंत्रता के उद्देश्य से एक पारंपरिक व्यवसाय शुरू करते हैं, लेकिन अक्सर खुद को 24/7 नौकरी खरीदते हुए पाते हैं। ओवरहेड लागत, इन्वेंट्री प्रबंधन और स्टाफिंग के मुद्दे जल्दी ही किसी भी अपेक्षित खाली समय का उपभोग कर लेते हैं।" },
        "trad_title_2": { en: "Geographic Constraints", hi: "भौगोलिक बाधाएँ" },
        "trad_p_2": { en: "A physical storefront or hyper-local service heavily relies on local foot traffic or a limited radius. If the local economy dips, the business suffers immediately. True global scalability is restricted.", hi: "एक भौतिक स्टोरफ्रंट या अति-स्थानीय सेवा भारी रूप से स्थानीय पैदल यातायात या सीमित दायरे पर निर्भर करती है। यदि स्थानीय अर्थव्यवस्था गिरती है, तो व्यवसाय को तुरंत नुकसान होता है। सही वैश्विक स्केलेबिलिटी प्रतिबंधित है।" },
        "trad_title_3": { en: "Massive Capital Risk", hi: "भारी पूंजी जोखिम" },
        "trad_p_3": { en: "Setting up requires tremendous upfront capital—leases, equipment, permits. It can take years just to break even, whereas modern digital systems operate with fractional risk and unlimited upside.", hi: "स्थापित करने के लिए जबरदस्त अग्रिम पूंजी की आवश्यकता होती है—पट्टे, उपकरण, परमिट। बस ब्रेक ईवन होने में ही कई साल लग सकते हैं, जबकि आधुनिक डिजिटल सिस्टम आंशिक जोखिम और असीमित अपसाइड के साथ काम करते हैं।" },
        "trad_cta_title": { en: "Ready to Break the Cycle?", hi: "क्या आप चक्र तोड़ने के लिए तैयार हैं?" },
        "trad_cta_desc": { en: "Leverage proven, scalable systems that operate internationally from day one.", hi: "प्रमाणित, स्केलेबल सिस्टम का लाभ उठाएं जो पहले दिन से अंतरराष्ट्रीय स्तर काम करते हैं।" },
        "trad_cta": { en: "Discover a Smarter Way", hi: "एक स्मार्ट तरीका खोजें" },
        "cta_title": { en: "Curious To Know More?", hi: "और अधिक जानने को उत्सुक हैं?" },
        "cta_subtitle": { en: "If this idea made you think differently about income and business, the next step is simple.", hi: "यदि इस विचार ने आपको आय और व्यवसाय के बारे में अलग सोचने पर मजबूर किया है, तो अगला कदम आसान है।" },
        "cta_bar": { en: "Schedule a short discovery call where we discuss:", hi: "एक लघु डिस्कवरी कॉल शेड्यूल करें जहां हम चर्चा करेंगे:" },
        "cta_f1": { en: "Whether this Opportunity fits you", hi: "क्या यह अवसर आपके लिए सही है" },
        "cta_f2": { en: "Your Goals & Vision", hi: "आपके लक्ष्य और विजन" },
        "cta_f3": { en: "How this Global model works", hi: "यह वैश्विक मॉडल कैसे काम करता है" },
        "cta_f4": { en: "Your Possible Next steps", hi: "आपके संभावित अगले कदम" },
        "cta_btn": { en: "Book Your Discovery Call", hi: "अपनी डिस्कवरी कॉल बुक करें" },
        "cta_foot": { en: "Learn how this system works.", hi: "जानें कि यह सिस्टम कैसे काम करता है।" }
    };

    const langToggleBtn = document.getElementById('lang-toggle');
    const langText = langToggleBtn ? langToggleBtn.querySelector('.lang-text') : null;
    let isHindi = false;
    
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            isHindi = !isHindi;
            
            // Update Toggle Button Text
            if (langText) {
                langText.textContent = isHindi ? 'English' : 'Hindi';
            }
            
            // Update Body Font Class
            if (isHindi) {
                document.body.classList.add('lang-hi');
            } else {
                document.body.classList.remove('lang-hi');
            }
            
            // Instant Translation Execution
            const langKey = isHindi ? 'hi' : 'en';
            const translatableElements = document.querySelectorAll('[data-translate]');
            
            translatableElements.forEach(el => {
                const key = el.getAttribute('data-translate');
                if (translations[key] && translations[key][langKey]) {
                    el.innerHTML = translations[key][langKey];
                }
            });
        });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const isFlex = navLinks.style.display === 'flex';
            navLinks.style.display = isFlex ? 'none' : 'flex';
            navActions.style.display = isFlex ? 'none' : 'flex';
            
            if (!isFlex) {
                // Mobile open state styles
                navLinks.style.flexDirection = 'column';
                navActions.style.flexDirection = 'column';
                
                const wrap = document.createElement('div');
                wrap.id = 'mobile-menu-wrap';
                wrap.style.position = 'absolute';
                wrap.style.top = '100%';
                wrap.style.left = '0';
                wrap.style.width = '100%';
                wrap.style.background = 'var(--bg-white)';
                wrap.style.padding = '20px';
                wrap.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
                wrap.style.display = 'flex';
                wrap.style.flexDirection = 'column';
                wrap.style.gap = '20px';
                
                wrap.appendChild(navLinks);
                wrap.appendChild(navActions);
                navbar.appendChild(wrap);
            } else {
                // Return elements back
                const wrap = document.getElementById('mobile-menu-wrap');
                if (wrap) {
                    navbar.querySelector('.nav-container').insertBefore(navLinks, mobileMenuBtn);
                    navbar.querySelector('.nav-container').insertBefore(navActions, mobileMenuBtn);
                    wrap.remove();
                }
            }
        });
    }

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = document.querySelectorAll('.fade-in, .fade-in-up, .slide-left, .slide-right, .slide-up, .scale-up');
    
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Hide mobile menu if open
                if (window.innerWidth <= 768) {
                    const wrap = document.getElementById('mobile-menu-wrap');
                    if (wrap) {
                        navLinks.style.display = 'none';
                        navActions.style.display = 'none';
                        navbar.querySelector('.nav-container').insertBefore(navLinks, mobileMenuBtn);
                        navbar.querySelector('.nav-container').insertBefore(navActions, mobileMenuBtn);
                        wrap.remove();
                    }
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
});
