/* =====================================================
   PATISSERIE ROYALE - SCRIPT PRINCIPAL
   Langues: FR/AR | Panier | WhatsApp | Filtres | etc.
   ===================================================== */

(() => {
    'use strict';

    // ========== CONFIGURATION ==========
    const CONFIG = {
        // ⚠️ MODIFIER ICI — Numéro WhatsApp du commerçant (format international sans +)
        whatsappNumber: '213XXXXXXXXX',
        // ⚠️ MODIFIER ICI — Lien du groupe WhatsApp
        whatsappGroup: 'https://chat.whatsapp.com/XXXXXXXXXXXXXXXXX',
        // Horaires d'ouverture
        hours: {
            // 0=Dimanche, 1=Lundi, ..., 6=Samedi
            // Format: { jour: [heureOuverture, heureFermeture] }
            1: [[8, 0], [20, 0]],   // Lundi
            2: [[8, 0], [20, 0]],   // Mardi
            3: [[8, 0], [20, 0]],   // Mercredi
            4: [[8, 0], [20, 0]],   // Jeudi
            5: [[8, 0], [20, 0]],   // Vendredi
            6: [[8, 0], [20, 0]],   // Samedi
            0: [[9, 0], [14, 0]]    // Dimanche
        },
        currency: 'DA'
    };

    // ========== DONNÉES PRODUITS ==========
    const PRODUCTS = [
        {
            id: 1,
            category: 'traditionnel',
            image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&q=80',
            name: { fr: 'Baklava Royal', ar: 'بقلاوة ملكية' },
            desc: { fr: 'Pâtisserie traditionnelle aux noix et miel, feuilletage délicat fait maison.', ar: 'حلويات تقليدية بالجوز والعسل، عجينة رقيقة مصنوعة يدوياً.' },
            price: 1800,
            badge: { fr: 'Best-seller', ar: 'الأكثر مبيعاً' }
        },
        {
            id: 2,
            category: 'traditionnel',
            image: 'https://images.unsplash.com/photo-1607478900766-efe13248b125?w=600&q=80',
            name: { fr: 'Makrout aux Dattes', ar: 'مقروط بالتمر' },
            desc: { fr: 'Spécialité algérienne à base de semoule et dattes, parfumée à la fleur d\'oranger.', ar: 'حلوى جزائرية بالسميد والتمر، معطرة بماء الزهر.' },
            price: 1200,
            badge: null
        },
        {
            id: 3,
            category: 'moderne',
            image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
            name: { fr: 'Gâteau Chocolat Premium', ar: 'كيك شوكولاتة فاخر' },
            desc: { fr: 'Génoise au chocolat noir 70%, ganache onctueuse, décoration raffinée.', ar: 'كيك إسفنجي بالشوكولاتة الداكنة 70%، غاناش كريمي، تزيين راقي.' },
            price: 3500,
            badge: { fr: 'Nouveau', ar: 'جديد' }
        },
        {
            id: 4,
            category: 'wedding',
            image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&q=80',
            name: { fr: 'Pièce Montée Mariage', ar: 'كعكة الزفاف' },
            desc: { fr: 'Pièce montée élégante 4 étages, design personnalisé, fleurs en sucre.', ar: 'كعكة زفاف أنيقة 4 طبقات، تصميم مخصص، زهور سكرية.' },
            price: 15000,
            badge: { fr: 'Premium', ar: 'فاخر' }
        },
        {
            id: 5,
            category: 'moderne',
            image: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=600&q=80',
            name: { fr: 'Gâteau Anniversaire Thème', ar: 'كيك عيد ميلاد مواضيعي' },
            desc: { fr: 'Gâteau personnalisé selon votre thème : princesse, super-héros, sportif...', ar: 'كيك مخصص حسب موضوعك: أميرة، بطل خارق، رياضي...' },
            price: 2800,
            badge: null
        },
        {
            id: 6,
            category: 'patisserie',
            image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
            name: { fr: 'Macarons Parfumés (boîte 12)', ar: 'ماكرون (علبة 12)' },
            desc: { fr: 'Assortiment de 12 macarons : vanille, chocolat, pistache, framboise, café.', ar: 'تشكيلة 12 ماكرون: فانيليا، شوكولاتة، فستق، توت، قهوة.' },
            price: 2400,
            badge: null
        },
        {
            id: 7,
            category: 'patisserie',
            image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?w=600&q=80',
            name: { fr: 'Éclairs au Chocolat', ar: 'إكلير بالشوكولاتة' },
            desc: { fr: 'Choux craquelin fourrés à la crème pâtissière vanille, glaçage chocolat.', ar: 'عجينة شو محشوة بكريمة الفانيليا، مغطاة بصوص الشوكولاتة.' },
            price: 800,
            badge: null
        },
        {
            id: 8,
            category: 'patisserie',
            image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&q=80',
            name: { fr: 'Tartes aux Fruits de Saison', ar: 'تارت فواكه موسمية' },
            desc: { fr: 'Tarte fine aux fruits frais, crème d\'amandes, pâte sablée maison.', ar: 'تارت بالفواكه الطازجة، كريمة اللوز، عجينة سابليه منزلية.' },
            price: 2200,
            badge: { fr: 'Saisonnier', ar: 'موسمي' }
        },
        {
            id: 9,
            category: 'wedding',
            image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80',
            name: { fr: 'Wedding Cake Élégant', ar: 'كعكة زفاف فاخرة' },
            desc: { fr: '3 étages, design moderne ou traditionnel, fleurs naturelles au choix.', ar: '3 طبقات، تصميم عصري أو تقليدي، أزهار طبيعية حسب الطلب.' },
            price: 12000,
            badge: null
        },
        {
            id: 10,
            category: 'traditionnel',
            image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&q=80',
            name: { fr: 'Kaab El Ghazal', ar: 'كعب الغزال' },
            desc: { fr: 'Cornes de gazelle, pâtisserie orientale aux amandes et fleur d\'oranger.', ar: 'كعب غزال، حلوى شرقية باللوز وماء الزهر.' },
            price: 1500,
            badge: { fr: 'Tradition', ar: 'تقليدي' }
        },
        {
            id: 11,
            category: 'moderne',
            image: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=600&q=80',
            name: { fr: 'Number Cake Personnalisé', ar: 'كيك الأرقام المخصص' },
            desc: { fr: 'Gâteau en forme de chiffre, macarons et fleurs, idéal anniversaires.', ar: 'كيك على شكل رقم، ماكرون وأزهار، مثالي لأعياد الميلاد.' },
            price: 3200,
            badge: { fr: 'Tendance', ar: 'رائج' }
        },
        {
            id: 12,
            category: 'patisserie',
            image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80',
            name: { fr: 'Mille-feuille Vanille', ar: 'ميل فوي فانيليا' },
            desc: { fr: 'Pâte feuilletée caramélisée, crème pâtissière vanille, fondant.', ar: 'عجينة مورقة مكرملة، كريمة الفانيليا، غطاء لامع.' },
            price: 900,
            badge: null
        }
    ];

    // ========== STATE ==========
    const state = {
        lang: localStorage.getItem('lang') || 'fr',
        cart: JSON.parse(localStorage.getItem('cart') || '[]'),
        currentFilter: 'all',
        currentTestimonial: 0
    };

    // ========== HELPERS ==========
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    const formatPrice = (price) => {
        return new Intl.NumberFormat('fr-DZ').format(price) + ' ' + CONFIG.currency;
    };

    const t = (key) => {
        // Petit dictionnaire de traductions pour textes dynamiques
        const translations = {
            'cart.empty': { fr: 'Votre panier est vide', ar: 'سلة التسوق فارغة' },
            'cart.emptyDesc': { fr: 'Ajoutez vos délices préférés', ar: 'أضف حلوياتك المفضلة' },
            'cart.added': { fr: 'Ajouté au panier !', ar: 'تمت الإضافة للسلة!' },
            'cart.removed': { fr: 'Article retiré', ar: 'تم حذف المنتج' },
            'cart.cleared': { fr: 'Panier vidé', ar: 'تم إفراغ السلة' },
            'order.whatsapp': { fr: 'Envoyer via WhatsApp', ar: 'إرسال عبر واتساب' },
            'order.saved': { fr: 'Commande enregistrée !', ar: 'تم تسجيل الطلب!' },
            'gallery.image': { fr: 'Image', ar: 'صورة' },
            'of': { fr: 'sur', ar: 'من' }
        };
        return translations[key] ? translations[key][state.lang] : key;
    };

    // ========== INITIALIZATION ==========
    document.addEventListener('DOMContentLoaded', () => {
        initLoader();
        initLanguage();
        initMenu();
        initHeader();
        initProducts();
        initFilters();
        initCart();
        initGallery();
        initLightbox();
        initTestimonials();
        initOpenStatus();
        initParallax();
        initScrollReveal();
        initAOS();
        initCheckoutModal();
        updateCartUI();
        updateWhatsAppLinks();
        setYear();

        // Masquer le loader après le chargement
        window.addEventListener('load', () => {
            setTimeout(() => $('#loader').classList.add('hidden'), 600);
        });
    });

    // ========== LOADER ==========
    function initLoader() {
        setTimeout(() => $('#loader').classList.add('hidden'), 1500);
    }

    // ========== LANGUAGE FR/AR ==========
    function initLanguage() {
        applyLanguage(state.lang);

        $('#langToggle').addEventListener('click', () => {
            state.lang = state.lang === 'fr' ? 'ar' : 'fr';
            localStorage.setItem('lang', state.lang);
            applyLanguage(state.lang);
            renderProducts();
            updateCartUI();
            initOpenStatus();
        });
    }

    function applyLanguage(lang) {
        const html = document.documentElement;
        html.setAttribute('lang', lang);
        html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        $('#langLabel').textContent = lang === 'fr' ? 'AR' : 'FR';

        // Mettre à jour tous les éléments data-fr / data-ar
        $$('[data-fr]').forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text !== null) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = text;
                } else {
                    el.innerHTML = text;
                }
            }
        });

        // Mettre à jour le titre
        const titleEl = $('title[data-fr]');
        if (titleEl) {
            const t = titleEl.getAttribute(`data-${lang}`);
            if (t) document.title = t;
        }
    }

    // ========== MOBILE MENU ==========
    function initMenu() {
        const toggle = $('#menuToggle');
        const menu = $('#navMenu');

        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            menu.classList.toggle('active');
        });

        // Fermer au clic sur un lien
        $$('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                menu.classList.remove('active');
            });
        });

        // Fermer au clic en dehors
        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !toggle.contains(e.target) && menu.classList.contains('active')) {
                toggle.classList.remove('active');
                menu.classList.remove('active');
            }
        });
    }

    // ========== HEADER SCROLL ==========
    function initHeader() {
        const header = $('#header');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const current = window.pageYOffset;
            if (current > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            lastScroll = current;
        });

        // Active link on scroll
        const sections = $$('section[id]');
        const navLinks = $$('.nav-link');

        window.addEventListener('scroll', () => {
            const scrollPos = window.pageYOffset + 150;
            sections.forEach(section => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;
                const id = section.getAttribute('id');
                if (scrollPos >= top && scrollPos < bottom) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    const active = $(`.nav-link[href="#${id}"]`);
                    if (active) active.classList.add('active');
                }
            });
        });
    }

    // ========== PRODUCTS ==========
    function initProducts() {
        renderProducts();
    }

    function renderProducts() {
        const grid = $('#menuGrid');
        const filtered = state.currentFilter === 'all'
            ? PRODUCTS
            : PRODUCTS.filter(p => p.category === state.currentFilter);

        grid.innerHTML = filtered.map(product => `
            <article class="product-card" data-aos="fade-up" data-category="${product.category}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name[state.lang]}" loading="lazy">
                    ${product.badge ? `<span class="product-badge">${product.badge[state.lang]}</span>` : ''}
                    <span class="product-category-tag">${getCategoryName(product.category)}</span>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name[state.lang]}</h3>
                    <p class="product-desc">${product.desc[state.lang]}</p>
                    <div class="product-footer">
                        <div class="product-price">
                            ${formatPrice(product.price)}
                            <span class="currency">${CONFIG.currency}</span>
                        </div>
                        <button class="add-cart-btn" onclick="window.app.addToCart(${product.id})" aria-label="Ajouter au panier">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
            </article>
        `).join('');
    }

    function getCategoryName(cat) {
        const names = {
            traditionnel: { fr: 'Traditionnel', ar: 'تقليدي' },
            moderne: { fr: 'Moderne', ar: 'عصري' },
            wedding: { fr: 'Mariage', ar: 'زفاف' },
            patisserie: { fr: 'Pâtisserie', ar: 'معجنات' }
        };
        return names[cat] ? names[cat][state.lang] : cat;
    }

    // ========== FILTERS ==========
    function initFilters() {
        $$('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.currentFilter = btn.dataset.filter;
                renderProducts();
            });
        });
    }

    // ========== CART ==========
    function initCart() {
        $('#cartBtn').addEventListener('click', openCart);
        $('#cartClose').addEventListener('click', closeCart);
        $('#cartOverlay').addEventListener('click', closeCart);
        $('#checkoutBtn').addEventListener('click', () => {
            if (state.cart.length === 0) {
                showNotification(t('cart.empty'), 'warning');
                return;
            }
            closeCart();
            openCheckoutModal();
        });
        $('#clearCart').addEventListener('click', () => {
            if (state.cart.length === 0) return;
            state.cart = [];
            saveCart();
            updateCartUI();
            showNotification(t('cart.cleared'), 'info');
        });
    }

    window.app = {
        addToCart: (productId) => {
            const product = PRODUCTS.find(p => p.id === productId);
            if (!product) return;

            const existing = state.cart.find(item => item.id === productId);
            if (existing) {
                existing.qty += 1;
            } else {
                state.cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    qty: 1
                });
            }
            saveCart();
            updateCartUI();
            showNotification(t('cart.added'), 'success');

            // Petite animation sur l'icône cart
            $('#cartBtn').animate([
                { transform: 'scale(1)' },
                { transform: 'scale(1.3)' },
                { transform: 'scale(1)' }
            ], { duration: 400 });
        }
    };

    function updateCartUI() {
        const count = state.cart.reduce((acc, item) => acc + item.qty, 0);
        $('#cartCount').textContent = count;

        const body = $('#cartBody');
        if (state.cart.length === 0) {
            body.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-bag"></i>
                    <h4>${t('cart.empty')}</h4>
                    <p>${t('cart.emptyDesc')}</p>
                </div>
            `;
            $('#cartTotal').textContent = formatPrice(0);
            return;
        }

        body.innerHTML = state.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name[state.lang]}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name[state.lang]}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-actions">
                        <div class="product-quantity">
                            <button class="qty-btn" onclick="window.app.updateQty(${item.id}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="qty-num">${item.qty}</span>
                            <button class="qty-btn" onclick="window.app.updateQty(${item.id}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <button class="cart-item-remove" onclick="window.app.removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        const total = state.cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
        $('#cartTotal').textContent = formatPrice(total);
    }

    window.app.updateQty = (id, delta) => {
        const item = state.cart.find(i => i.id === id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            state.cart = state.cart.filter(i => i.id !== id);
        }
        saveCart();
        updateCartUI();
    };

    window.app.removeFromCart = (id) => {
        state.cart = state.cart.filter(i => i.id !== id);
        saveCart();
        updateCartUI();
        showNotification(t('cart.removed'), 'info');
    };

    function openCart() {
        $('#cartSidebar').classList.add('active');
        $('#cartOverlay').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        $('#cartSidebar').classList.remove('active');
        $('#cartOverlay').classList.remove('active');
        document.body.style.overflow = '';
    }

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(state.cart));
    }

    // ========== CHECKOUT MODAL ==========
    function initCheckoutModal() {
        const modal = $('#checkoutModal');
        $$('[data-close-modal]').forEach(el => {
            el.addEventListener('click', closeCheckoutModal);
        });

        $('#checkoutForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const order = {
                id: 'ORD-' + Date.now(),
                date: new Date().toISOString(),
                customer: {
                    name: formData.get('name'),
                    phone: formData.get('phone'),
                    address: formData.get('address'),
                    deliveryDate: formData.get('date'),
                    notes: formData.get('notes')
                },
                items: state.cart,
                total: state.cart.reduce((acc, item) => acc + (item.price * item.qty), 0),
                language: state.lang
            };

            // Sauvegarder la commande dans localStorage (base de données locale)
            saveOrder(order);

            // Générer le message WhatsApp
            const message = generateWhatsAppMessage(order);
            const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

            // Ouvrir WhatsApp
            window.open(url, '_blank');

            // Réinitialiser
            state.cart = [];
            saveCart();
            updateCartUI();
            closeCheckoutModal();
            e.target.reset();
            showNotification(t('order.saved'), 'success');
        });
    }

    function saveOrder(order) {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    function generateWhatsAppMessage(order) {
        const labels = state.lang === 'fr' ? {
            header: '🧁 NOUVELLE COMMANDE',
            orderId: 'N° Commande',
            customer: '👤 Client',
            name: 'Nom',
            phone: 'Tél',
            address: 'Adresse',
            delivery: 'Date livraison',
            notes: 'Notes',
            items: '🛒 Articles',
            total: '💰 Total',
            thankYou: 'Merci de confirmer la commande !'
        } : {
            header: '🧁 طلب جديد',
            orderId: 'رقم الطلب',
            customer: '👤 العميل',
            name: 'الاسم',
            phone: 'الهاتف',
            address: 'العنوان',
            delivery: 'تاريخ التسليم',
            notes: 'ملاحظات',
            items: '🛒 المنتجات',
            total: '💰 المجموع',
            thankYou: 'شكراً لتأكيد الطلب!'
        };

        const itemsList = order.items.map(item =>
            `• ${item.name[state.lang]} x${item.qty} = ${formatPrice(item.price * item.qty)}`
        ).join('\n');

        return `╔═══════════════════╗
${labels.header}
╚═══════════════════╝

${labels.orderId}: ${order.id}

${labels.customer}:
- ${labels.name}: ${order.customer.name}
- ${labels.phone}: ${order.customer.phone}
- ${labels.address}: ${order.customer.address}
- ${labels.delivery}: ${order.customer.deliveryDate}
${order.customer.notes ? `- ${labels.notes}: ${order.customer.notes}` : ''}

${labels.items}:
${itemsList}

${labels.total}: ${formatPrice(order.total)}

${labels.thankYou}`;
    }

    function openCheckoutModal() {
        $('#checkoutModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCheckoutModal() {
        $('#checkoutModal').classList.remove('active');
        document.body.style.overflow = '';
    }

    // ========== GALLERY & LIGHTBOX ==========
    function initGallery() {
        // Lightbox au clic
        $$('.gallery-item').forEach((item, idx) => {
            item.addEventListener('click', () => openLightbox(idx));
        });
    }

    function initLightbox() {
        const lightbox = $('#lightbox');
        const images = $$('.gallery-item img').map(img => img.src);

        $('#lightboxClose').addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        $('#lightboxPrev').addEventListener('click', () => navigateLightbox(-1));
        $('#lightboxNext').addEventListener('click', () => navigateLightbox(1));

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(state.lang === 'ar' ? 1 : -1);
            if (e.key === 'ArrowRight') navigateLightbox(state.lang === 'ar' ? -1 : 1);
        });

        window._lightboxState = { images, current: 0 };
    }

    function openLightbox(idx) {
        window._lightboxState.current = idx;
        updateLightbox();
        $('#lightbox').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        $('#lightbox').classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigateLightbox(dir) {
        const { images } = window._lightboxState;
        window._lightboxState.current = (window._lightboxState.current + dir + images.length) % images.length;
        updateLightbox();
    }

    function updateLightbox() {
        const { images, current } = window._lightboxState;
        $('#lightboxImg').src = images[current];
        $('#lightboxCounter').textContent = `${t('gallery.image')} ${current + 1} ${t('of')} ${images.length}`;
    }

    // ========== TESTIMONIALS ==========
    function initTestimonials() {
        const slider = $('#testimonialsSlider');
        const cards = $$('.testimonial-card', slider);
        const dotsContainer = $('#sliderDots');

        // Créer les dots
        cards.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => {
                state.currentTestimonial = i;
                scrollToTestimonial(i);
                updateDots();
            });
            dotsContainer.appendChild(dot);
        });

        $('#prevTestimonial').addEventListener('click', () => {
            const max = cards.length - 1;
            state.currentTestimonial = state.currentTestimonial === 0 ? max : state.currentTestimonial - 1;
            scrollToTestimonial(state.currentTestimonial);
            updateDots();
        });

        $('#nextTestimonial').addEventListener('click', () => {
            const max = cards.length - 1;
            state.currentTestimonial = state.currentTestimonial === max ? 0 : state.currentTestimonial + 1;
            scrollToTestimonial(state.currentTestimonial);
            updateDots();
        });

        // Auto-scroll
        setInterval(() => {
            const max = cards.length - 1;
            state.currentTestimonial = state.currentTestimonial === max ? 0 : state.currentTestimonial + 1;
            scrollToTestimonial(state.currentTestimonial);
            updateDots();
        }, 6000);

        function scrollToTestimonial(i) {
            const card = cards[i];
            if (!card) return;
            const cardWidth = card.offsetWidth + 30; // gap
            slider.scrollTo({
                left: cardWidth * i,
                behavior: 'smooth'
            });
        }

        function updateDots() {
            $$('.slider-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === state.currentTestimonial);
            });
        }

        // Sync dots au scroll manuel
        slider.addEventListener('scroll', () => {
            const cardWidth = cards[0].offsetWidth + 30;
            const i = Math.round(slider.scrollLeft / cardWidth);
            if (i !== state.currentTestimonial) {
                state.currentTestimonial = i;
                updateDots();
            }
        });
    }

    // ========== OPEN/CLOSED STATUS ==========
    function initOpenStatus() {
        updateOpenStatus();
        // Mettre à jour chaque minute
        setInterval(updateOpenStatus, 60000);
    }

    function updateOpenStatus() {
        const now = new Date();
        const day = now.getDay();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const currentMinutes = hours * 60 + minutes;

        const dayHours = CONFIG.hours[day];
        if (!dayHours) {
            setStatus(false);
            return;
        }

        const [openH, openM] = dayHours[0];
        const [closeH, closeM] = dayHours[1];
        const openMinutes = openH * 60 + openM;
        const closeMinutes = closeH * 60 + closeM;

        const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
        setStatus(isOpen);
    }

    function setStatus(isOpen) {
        const badge = $('#openStatusBadge');
        const dot = $('.status-dot', badge);
        const text = $('#statusText');

        if (isOpen) {
            dot.classList.remove('closed');
            text.textContent = state.lang === 'fr' ? 'Ouvert maintenant' : 'مفتوح الآن';
            badge.style.background = 'var(--white)';
        } else {
            dot.classList.add('closed');
            text.textContent = state.lang === 'fr' ? 'Fermé' : 'مغلق';
            badge.style.background = 'var(--white)';
        }
    }

    // ========== PARALLAX ==========
    function initParallax() {
        const parallaxElements = $$('[data-parallax]');

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.dataset.parallax) || 0.3;
                const yPos = -(scrolled * speed);
                el.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        });
    }

    // ========== SCROLL REVEAL ==========
    function initScrollReveal() {
        const reveals = $$('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        reveals.forEach(el => observer.observe(el));
    }

    // ========== AOS INIT ==========
    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                once: true,
                offset: 50,
                disable: window.innerWidth < 768 ? 'mobile' : false
            });
        }
    }

    // ========== WHATSAPP LINKS ==========
    function updateWhatsAppLinks() {
        const links = $$('a[href*="wa.me"]');
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes('wa.me/213XXXXXXXXX')) {
                // Mise à jour du numéro de téléphone
                const newHref = href.replace('213XXXXXXXXX', CONFIG.whatsappNumber);
                link.setAttribute('href', newHref);
            }
        });

        // Lien du groupe
        const groupLink = $('a[href*="chat.whatsapp.com"]');
        if (groupLink) {
            groupLink.setAttribute('href', CONFIG.whatsappGroup);
        }
    }

    // ========== NOTIFICATIONS ==========
    function showNotification(message, type = 'info') {
        const colors = {
            success: '#25D366',
            warning: '#FFA500',
            info: '#3498DB',
            error: '#E74C3C'
        };

        const notif = document.createElement('div');
        notif.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: ${colors[type]};
            color: white;
            padding: 14px 24px;
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.2);
            z-index: 9999;
            font-weight: 500;
            font-size: 0.95rem;
            animation: slideInRight 0.4s ease, fadeOut 0.4s ease 2.6s forwards;
            max-width: 320px;
        `;
        notif.textContent = message;
        document.body.appendChild(notif);

        setTimeout(() => notif.remove(), 3000);
    }

    // Injecter les keyframes pour les notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(120%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
            to { transform: translateX(120%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // ========== UTILS ==========
    function setYear() {
        const y = $('#year');
        if (y) y.textContent = new Date().getFullYear();
    }

})();
