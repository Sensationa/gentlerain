<script>
  gsap.registerPlugin(ScrollTrigger);

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll('.mobile-nav a').forEach(link => {
      link.addEventListener('click', () => {
          mobileMenuBtn.classList.remove('active');
          mobileNav.classList.remove('active');
          document.body.style.overflow = '';
      });
  });

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
          navbar.classList.add('scrolled');
      } else {
          navbar.classList.remove('scrolled');
      }
  });

  // Rotating text animation
  const words = ['Practice', 'Upskill', 'Play', 'Improve'];
  let wordIndex = 0;
  const rotatingWord = document.getElementById('rotatingWord');

  setInterval(() => {
      gsap.to(rotatingWord, {
          opacity: 0,
          y: -30,
          duration: 0.4,
          ease: 'power2.in',
          onComplete: () => {
              wordIndex = (wordIndex + 1) % words.length;
              rotatingWord.textContent = words[wordIndex];
              gsap.fromTo(rotatingWord,
                  { opacity: 0, y: 30 },
                  { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
              );
          }
      });
  }, 2500);

  // Fade in animations
  const fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach(el => {
      gsap.to(el, {
          scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              onEnter: () => el.classList.add('fade-in-active')
          }
      });
  });

  // Horizontal scroll - only on desktop
  if (window.innerWidth > 968) {
      const horizontalSection = document.querySelector('.horizontal-scroll');
      const scrollContainer = document.querySelector('.scroll-container');

      gsap.to(scrollContainer, {
          x: () => -(scrollContainer.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
              trigger: horizontalSection,
              start: 'top top',
              end: () => `+=${scrollContainer.scrollWidth}`,
              scrub: 1,
              pin: true,
              anticipatePin: 1
          }
      });
  }

  // Card animations
  gsap.from('.animated-card', {
      scrollTrigger: {
          trigger: '.cards-section',
          start: 'top 60%'
      },
      y: 60,
      opacity: 0,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out'
  });

  // Business cards animation
  gsap.from('.business-card', {
      scrollTrigger: {
          trigger: '.business-section',
          start: 'top 60%'
      },
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power3.out'
  });

  // Hero content animation
  gsap.from('.hero-content > *', {
      opacity: 0,
      y: 40,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out',
      delay: 0.5
  });

  // Smooth scroll for ALL anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
          e.preventDefault();
          const targetId = this.getAttribute('href');
          if (targetId === '#' || targetId === '#home') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
          }
          const target = document.querySelector(targetId);
          if (target) {
              const offsetTop = target.offsetTop - 80; // Account for fixed navbar
              window.scrollTo({ top: offsetTop, behavior: 'smooth' });
          }
      });
  });

  // Refresh ScrollTrigger on resize
  window.addEventListener('resize', () => {
      ScrollTrigger.refresh();
  });
</script>