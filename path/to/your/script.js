// Основной объект приложения для избежания глобальных переменных

const App = (function () {

const App = (function() {

    // Конфигурация
    const CONFIG = {
        SCROLL_THRESHOLD: 200,
        MODAL_TRANSITION_DELAY: 400,
        PASSWORD_MIN: 8,
        PASSWORD_MAX: 14,
        NAME_MAX: 14,
        LOGIN_MAX: 14
    };

    // DOM элементы
    const dom = {
        bgVideo: document.getElementById('bgVideo'),
        scrollToTopButton: document.getElementById('scrollToTopBtn'),
        modalOverlay: document.getElementById('modalOverlay'),
        modalOverlay2: document.getElementById('modalOverlay2'),
        nameInput: document.querySelector('#name'),
        loginInput: document.querySelector('#login'),
        passwordInput: document.querySelector('#password'),
        submitBtn: document.querySelector('#submit'),
        qrButton: document.getElementById('qrButton'),
        regBtn: document.getElementById('regBtn'),
        vhodBtn: document.getElementById('vhodBtn'),
        pigBtn: document.querySelector('.pig'),
        pigRegBtn: document.querySelector('.pig_reg'),
        closeModal: document.querySelector('.close-modal'),
        closeModal2: document.querySelector('.close-modal2')
    };

    // Состояние приложения
    const state = {
        users: {},
        isModalTransitioning: false
    };

    // Валидация
    const Validator = {
        isPasswordValid(password) {

            return password.length >= CONFIG.PASSWORD_MIN &&
                password.length <= CONFIG.PASSWORD_MAX &&
                /^[A-Za-z]+$/.test(password);
        },

        isNameAndLoginValid(name, login) {
            return name.length <= CONFIG.NAME_MAX &&
                login.length <= CONFIG.NAME_MAX;

            return password.length >= CONFIG.PASSWORD_MIN && 
                   password.length <= CONFIG.PASSWORD_MAX && 
                   /^[A-Za-z]+$/.test(password);
        },

        isNameAndLoginValid(name, login) {
            return name.length <= CONFIG.NAME_MAX && 
                   login.length <= CONFIG.NAME_MAX;

        }
    };

    // Видео
    function initVideo() {
        if (!dom.bgVideo) return;
   
        dom.bgVideo.playbackRate = 0.6;
        dom.bgVideo.addEventListener('loadedmetadata', () => {
            dom.bgVideo.playbackRate = 0.5;
        });
    }

    // Модальные окна
    function initModals() {
        if (!dom.modalOverlay || !dom.modalOverlay2) return;

        const modals = [
            { btn: dom.regBtn, modal: dom.modalOverlay },
            { btn: dom.vhodBtn, modal: dom.modalOverlay2 },
            { btn: dom.pigBtn, from: dom.modalOverlay, to: dom.modalOverlay2 },
            { btn: dom.pigRegBtn, from: dom.modalOverlay2, to: dom.modalOverlay }
        ];

        modals.forEach(({ btn, modal, from, to }) => {
            if (!btn) return;

            btn.addEventListener('click', (e) => {
                e.preventDefault();

                if (state.isModalTransitioning) return;
                state.isModalTransitioning = true;


            
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                
                if (state.isModalTransitioning) return;
                state.isModalTransitioning = true;
                
                if (from && to) {
                    // Переключение между модалками
                    toggleModal(from, false);
                    setTimeout(() => {
                        toggleModal(to, true);
                        state.isModalTransitioning = false;
                    }, CONFIG.MODAL_TRANSITION_DELAY);
                } else {
                    // Открытие одной модалки
                    toggleModal(modal, true);
                    state.isModalTransitioning = false;
                }
            });
        });

        // Закрытие по крестику
        if (dom.closeModal) {
            dom.closeModal.addEventListener('click', () => toggleModal(dom.modalOverlay, false));
        }
        if (dom.closeModal2) {
            dom.closeModal2.addEventListener('click', () => toggleModal(dom.modalOverlay2, false));
        }

        // Закрытие по клику на оверлей
        dom.modalOverlay?.addEventListener('click', (e) => {
            if (e.target === dom.modalOverlay) toggleModal(dom.modalOverlay, false);
        });
        dom.modalOverlay2?.addEventListener('click', (e) => {
            if (e.target === dom.modalOverlay2) toggleModal(dom.modalOverlay2, false);
        });
        }

    const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        let current = 0;

        function goTo(n) {
            slides[current].classList.remove('active');
            dots[current].classList.remove('active');
            current = (n + slides.length) % slides.length;
            slides[current].classList.add('active');
            dots[current].classList.add('active');
        }

        document.getElementById('next').onclick = () => goTo(current + 1);
        document.getElementById('prev').onclick = () => goTo(current - 1);
        dots.forEach((dot, i) => dot.onclick = () => goTo(i));

    function toggleModal(modal, show) {
        if (!modal) return;

        if (show) {
            modal.style.display = 'flex';
            requestAnimationFrame(() => {
                modal.classList.add('active');
            });
        } else {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
            }, CONFIG.MODAL_TRANSITION_DELAY);
        }
    }

    // Скролл вверх
    function initScrollToTop() {
        if (!dom.scrollToTopButton) return;

        let scrollTimeout;

    }

    function toggleModal(modal, show) {
        if (!modal) return;
        
        if (show) {
            modal.style.display = 'flex';
            requestAnimationFrame(() => {
                modal.classList.add('active');
            });
        } else {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
            }, CONFIG.MODAL_TRANSITION_DELAY);
        }
    }

    // Скролл вверх
    function initScrollToTop() {
        if (!dom.scrollToTopButton) return;

        let scrollTimeout;

        const handleScroll = () => {
            if (scrollTimeout) {
                cancelAnimationFrame(scrollTimeout);
            }

            scrollTimeout = requestAnimationFrame(() => {
                const shouldShow = window.scrollY > CONFIG.SCROLL_THRESHOLD;
                dom.scrollToTopButton.classList.toggle('show', shouldShow);
            });
        };

        // Дебаунс скролла для производительности
        window.addEventListener('scroll', handleScroll, { passive: true });


        dom.scrollToTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Инициализация всех модулей
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                initModules();
            });
        } else {
            initModules();
        }
    }

    function initModules() {
        initVideo();
        initModals();
        initScrollToTop();
        initRegistration();
        initQrButton();
    }

    // Публичные методы
    return {
        init,
        getUsers: () => ({ ...state.users }), // Возвращаем копию
        toggleModal
    };
})();

// Запуск приложения
App.init();

App.init();

