// script.js — интерактивность и анимации

document.addEventListener('DOMContentLoaded', () => {
  // --- Анимация появления при скролле (Intersection Observer) ---
  const animateElements = document.querySelectorAll('.step-card, .section-title, .contact__info, .contact__form, .hero__content, .hero__visual');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        // Если элемент уже был виден, не скрываем его снова
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  animateElements.forEach(el => {
    // Устанавливаем, что анимация изначально стоит на паузе, чтобы не проигрывалась до появления
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });

  // Запускаем анимацию для элементов, которые уже видны при загрузке
  setTimeout(() => {
    animateElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const winHeight = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < winHeight - 100) {
        el.style.animationPlayState = 'running';
        observer.unobserve(el);
      }
    });
  }, 100);

  // --- Обработка формы (с демонстрационным уведомлением) ---
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('name')?.value?.trim() || '';
      const phone = document.getElementById('phone')?.value?.trim() || '';
      const message = document.getElementById('message')?.value?.trim() || '';

      // Простая валидация
      if (!name || !phone) {
        showNotification('Пожалуйста, заполните имя и телефон', 'error');
        return;
      }

      // Имитация отправки
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Отправляем...';
      btn.disabled = true;

      setTimeout(() => {
        // Успешная отправка
        showNotification('Заявка отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
        form.reset();
        btn.textContent = originalText;
        btn.disabled = false;
      }, 1200);
    });
  }

  // --- Функция уведомления (кастомный тост) ---
  function showNotification(message, type = 'info') {
    // Удаляем старые уведомления, если есть
    const oldToast = document.querySelector('.toast-notification');
    if (oldToast) oldToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: ${type === 'success' ? '#1e1e1e' : '#c0392b'};
      color: #fff;
      padding: 16px 32px;
      border-radius: 60px;
      font-weight: 500;
      box-shadow: 0 12px 40px rgba(0,0,0,0.2);
      z-index: 9999;
      opacity: 0;
      transition: opacity 0.4s ease, transform 0.4s ease;
      font-size: 1rem;
      max-width: 90%;
      text-align: center;
      pointer-events: none;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Анимируем появление
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    // Автоматическое скрытие через 4 секунды
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => toast.remove(), 500);
    }, 4000);
  }

  // --- Плавный скролл для якорных ссылок (навигация) ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Динамический фон для hero-картинки (эффект при наведении) ---
  const placeholder = document.querySelector('.hero__image-placeholder');
  if (placeholder) {
    placeholder.addEventListener('mousemove', (e) => {
      const rect = placeholder.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      placeholder.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
    });
    placeholder.addEventListener('mouseleave', () => {
      placeholder.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg) scale(1)';
    });
  }

  // --- Подсветка активного пункта меню при скролле (дополнительный штрих) ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a');
  
  if (sections.length && navLinks.length) {
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
          current = section.getAttribute('id');
        }
      });
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${current}` ? '#c8a87c' : '#1e1e1e';
      });
    });
  }

  console.log('Fullhouse — сайт готов!');
});