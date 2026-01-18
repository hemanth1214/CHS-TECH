document.addEventListener("DOMContentLoaded", () => {
  // Swiper Slider for Hero Images
  const heroSwiper = new Swiper('.hero-swiper', {
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    effect: 'slide',
    centeredSlides: true,
    slidesPerView: 1.2,
    spaceBetween: 20,
    speed: 1200,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    },
    breakpoints: {
      0: {
        slidesPerView: 1.1,
        spaceBetween: 10
      },
      768: {
        slidesPerView: 1.3,
        spaceBetween: 20
      },
      992: {
        slidesPerView: 1.4,
        spaceBetween: 30
      },
      1025: {
        slidesPerView: 1.5,
        spaceBetween: 40
      }
    },
    on: {
      init: function () {
        // No extra animations needed
      },
      slideChangeTransitionStart: function () {
        // Remove gsap or custom animations
      },
      slideChangeTransitionEnd: function () {
        // Remove gsap or custom animations
      },
      resize: function () {
        // No reinitializing animations
      }
    }
  });


    // Helper function to update slide animations
    function updateSlideAnimation(slide, xOffset, opacity, scale) {
      if (slide) {
        gsap.to(slide, { 
          x: xOffset,
          opacity: opacity,
          scale: scale,
          duration: 0.8,
          ease: "power3.out",
          onStart: () => gsap.set(slide, { transformPerspective: 1000 }) // Subtle 3D effect
        });
      }
    }

  // Lottie Animations (Unchanged)
  document.querySelectorAll(".lottie-container").forEach(container => {
    lottie.loadAnimation({
      container: container,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: container.getAttribute("data-animation-path"),
      rendererSettings: { progressiveLoad: true }
    });
  });

  // Hero Animation (Unchanged)
  gsap.from(".hero-content", {
    scrollTrigger: {
      trigger: ".hero",
      start: "top 90%",
      toggleActions: "play none none none"
    },
    opacity: 0,
    y: 100,
    duration: 1,
    ease: "power2.out"
  });

  // Hero Title Sparkle & Typing Effect (Unchanged)
   const heroTitle = document.getElementById("hero-title");
   const welcomeTo = document.getElementById("welcome-to");
   const chsTyping = document.getElementById("chs-typing");
   const chsText = "CHS IT SERVICES & CONSULTANT";
   let typingIdx = 0;
   let typingInterval = null;
   let cursorBlinkInterval = null;
   let isErasing = false;

   function startTypingLoop() {
     if (typingInterval) clearInterval(typingInterval);
     if (cursorBlinkInterval) clearInterval(cursorBlinkInterval);
     typingIdx = 0;
     isErasing = false;
     chsTyping.textContent = "";
     chsTyping.style.borderRightColor = "#f59e1a";
     chsTyping.style.visibility = "visible";
     chsTyping.style.color = "#f59e1a";

     typingInterval = setInterval(() => {
       if (!isErasing) {
         chsTyping.textContent = chsText.slice(0, typingIdx + 1);
         typingIdx++;
         if (typingIdx === chsText.length) {
           clearInterval(typingInterval);
           let showCursor = true;
           cursorBlinkInterval = setInterval(() => {
             chsTyping.style.borderRightColor = showCursor ? "#f59e1a" : "transparent";
             showCursor = !showCursor;
           }, 500);
           setTimeout(() => {
             clearInterval(cursorBlinkInterval);
             isErasing = true;
             typingIdx = chsText.length;
             typingInterval = setInterval(() => {
               chsTyping.textContent = chsText.slice(0, typingIdx - 1);
               typingIdx--;
               if (typingIdx === 0) {
                 clearInterval(typingInterval);
                 setTimeout(startTypingLoop, 400);
               }
             }, 60);
           }, 1200);
         }
       }
     }, 110);
   }
   startTypingLoop();



  // Sparkle Animation CSS (Unchanged)
  const sparkleStyle = document.createElement("style");
  sparkleStyle.innerHTML = `
  @keyframes sparkle-fade {
    0% { opacity: 0.95; transform: scale(0.7);}
    60% { opacity: 1; transform: scale(1.25);}
    100% { opacity: 0; transform: scale(0.2);}
  }
  `;
  document.head.appendChild(sparkleStyle);

  // Anime.js Text Animations (Unchanged)
  document.querySelectorAll(".anime-text").forEach(text => {
    text.innerHTML = text.textContent.replace(/\S/g, "<span class='letter'>$&</span>");
    anime.timeline({ loop: false })
      .add({
        targets: text.querySelectorAll(".letter"),
        translateY: [100, 0],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 1000,
        delay: (el, i) => 50 * i
      });
  });

  document.querySelectorAll(".anime-text-center").forEach(text => {
    text.innerHTML = text.textContent.replace(/\S/g, "<span class='letter'>$&</span>");
    anime.timeline({ loop: false })
      .add({
        targets: text.querySelectorAll(".letter"),
        scale: [1.5, 1],
        opacity: [0, 1],
        translateY: [50, 0],
        easing: "easeOutExpo",
        duration: 1200,
        delay: (el, i) => 60 * i
      });
  });

  // Our Expertise Animation (Updated for Sequential Auto-Animation)
  const expertiseRows = document.querySelectorAll('.expertise-alt-row');
  expertiseRows.forEach((row, idx) => {
    const card = row.querySelector('.expertise-img-block');
    if (!card) return;

    const isMobile = window.innerWidth <= 767;
    const xVal = isMobile ? -20 : -40; // Reduced for smoother effect

    gsap.fromTo(
      card,
      {
        opacity: 0,
        x: xVal,
        filter: `blur(${isMobile ? 4 : 8}px)`
      },
      {
        scrollTrigger: {
          trigger: row,
          start: isMobile ? "top 90%" : "top 85%",
          toggleActions: "play none none none" // Play once
        },
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        duration: 0.1, // Faster for professional feel
        delay: idx * 0.1, // Sequential stagger
        ease: "power3.out",
        onUpdate: () => card.classList.add('in-view'),
        onComplete: () => card.classList.add('in-view')
      }
    );
  });

  // Hero 3D Background (Unchanged)
  const hero3dBg = document.querySelector('.hero-3d-bg');
  if (hero3dBg) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, hero3dBg.offsetWidth / hero3dBg.offsetHeight, 0.1, 1000);
    camera.position.z = 80;
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(hero3dBg.offsetWidth, hero3dBg.offsetHeight);
    hero3dBg.appendChild(renderer.domElement);

    const particleCount = 180;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 250;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 140;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 250;
    }
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      size: 1.5,
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    const cubes = [];
    const cubeGeometry = new THREE.BoxGeometry(8, 8, 8);
    const cubeMaterial = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      metalness: 0.4,
      roughness: 0.3,
      transparent: true,
      opacity: 0.18
    });
    for (let i = 0; i < 7; i++) {
      const cube = new THREE.Mesh(cubeGeometry, cubeMaterial.clone());
      cube.position.set(
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 120
      );
      cube.rotation.x = Math.random() * Math.PI;
      cube.rotation.y = Math.random() * Math.PI;
      cubes.push(cube);
      scene.add(cube);
    }

    const ambientLight = new THREE.AmbientLight(0x00d4ff, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 0.7);
    pointLight.position.set(0, 0, 100);
    scene.add(pointLight);

    function animateBg() {
      particles.rotation.y += 0.0007;
      cubes.forEach((cube, i) => {
        cube.rotation.x += 0.003 + i * 0.0005;
        cube.rotation.y += 0.002 + i * 0.0007;
        cube.position.y += Math.sin(Date.now() * 0.0006 + i) * 0.04;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animateBg);
    }
    animateBg();

    window.addEventListener('resize', () => {
      renderer.setSize(hero3dBg.offsetWidth, hero3dBg.offsetHeight);
      camera.aspect = hero3dBg.offsetWidth / hero3dBg.offsetHeight;
      camera.updateProjectionMatrix();
    });
  }

  // Services 3D Background (Unchanged)
  const services3dBg = document.querySelector('.services-3d-bg');
  if (services3dBg) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, services3dBg.offsetWidth / services3dBg.offsetHeight, 0.1, 1000);
    camera.position.z = 70;
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(services3dBg.offsetWidth, services3dBg.offsetHeight);
    services3dBg.appendChild(renderer.domElement);

    const rings = [];
    for (let i = 0; i < 4; i++) {
      const geometry = new THREE.TorusGeometry(18 + i * 7, 0.7 + i * 0.2, 16, 100);
      const material = new THREE.MeshStandardMaterial({
        color: 0x00d4ff,
        metalness: 0.7,
        roughness: 0.18,
        transparent: true,
        opacity: 0.13 + i * 0.07,
        emissive: 0x00d4ff,
        emissiveIntensity: 0.15 + i * 0.08
      });
      const ring = new THREE.Mesh(geometry, material);
      ring.rotation.x = Math.PI / 2 + i * 0.2;
      ring.rotation.y = i * 0.3;
      rings.push(ring);
      scene.add(ring);
    }
    const light = new THREE.PointLight(0x00d4ff, 1.2, 200);
    light.position.set(0, 0, 50);
    scene.add(light);

    function animateBg() {
      rings.forEach((ring, i) => {
        ring.rotation.z += 0.002 + i * 0.0006;
        ring.rotation.x += 0.001 + i * 0.0003;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animateBg);
    }
    animateBg();

    window.addEventListener('resize', () => {
      renderer.setSize(services3dBg.offsetWidth, services3dBg.offsetHeight);
      camera.aspect = services3dBg.offsetWidth / services3dBg.offsetHeight;
      camera.updateProjectionMatrix();
    });
  }
  // Our Expertise Animation
        const expertiseAnim = document.getElementById("our-expertise-anim");
        const bigText = expertiseAnim ? expertiseAnim.querySelector(".our-expertise-big-text") : null;
        if (bigText) {
          gsap.fromTo(
            bigText,
            { scale: 3.2, opacity: 0, letterSpacing: "2vw" },
            {
              scrollTrigger: {
                trigger: ".services",
                start: "top 90%",
                end: "top 60%",
                scrub: 1.2,
                onEnter: () => { bigText.style.visibility = "visible"; },
                onLeaveBack: () => { bigText.style.visibility = "visible"; }
              },
              scale: 0.85,
              opacity: 1,
              letterSpacing: "0.1vw",
              duration: 1.5,
              ease: "expo.inOut"
            }
          );
        }

  // Our Expertise Animation Trigger (Unchanged)
  ScrollTrigger.create({
    trigger: ".services",
    start: "top 95%",
    end: "bottom top",
    onEnter: () => {
      if (services3dBg) services3dBg.style.opacity = "0.5";
    },
    onLeaveBack: () => {
      if (services3dBg) services3dBg.style.opacity = "0";
    }
  });
  //Nav bar Closing While Scroll Down
  let lastScrollTop = 0;
        const navbar = document.querySelector("#mainNav");
        let navHidden = false;
        window.addEventListener("scroll", () => {
          let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
          if (scrollTop > lastScrollTop && scrollTop > 80) {
            if (!navHidden) {
              gsap.to(navbar, { y: "-100%", opacity: 0, duration: 0.35, ease: "power2.inOut" });
              navHidden = true;
            }
          } else {
            if (navHidden || scrollTop <= 0) {
              gsap.to(navbar, { y: "0%", opacity: 1, duration: 0.35, ease: "power2.inOut" });
              navHidden = false;
            }
          }
          lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        });

  // Portfolio Animations (Updated for Faster Sequential Rendering)
  if (window.gsap && window.ScrollTrigger) {
    gsap.utils.toArray('.portfolio-card-3d').forEach((card, i) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 80,
          scale: 0.9,
          filter: 'blur(10px)'
        },
        {
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 0.5,
            toggleActions: 'play none none none' // Play once
          },
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.8, // Faster duration
          delay: i * 0.1, // Sequential stagger
          ease: 'expo.out', // Smoother easing
          onUpdate: () => card.classList.add('in-view'),
          onComplete: () => card.classList.add('in-view')
        }
      );

      // Retain 3D hover effects
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateX = -(y / rect.height) * 3;
        const rotateY = (x / rect.width) * 3;
        gsap.to(card, {
          rotateX: rotateX,
          rotateY: rotateY,
          transformPerspective: 1500,
          duration: 0.5,
          ease: 'power2.out'
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.6,
          ease: 'power2.out'
        });
      });
    });
  }

  // About Us 3D Background (Unchanged)
  const aboutUs3dBg = document.querySelector('.about-us-3d-bg');
  if (aboutUs3dBg) {
    while (aboutUs3dBg.firstChild) aboutUs3dBg.removeChild(aboutUs3dBg.firstChild);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, aboutUs3dBg.offsetWidth / aboutUs3dBg.offsetHeight, 0.1, 1000);
    camera.position.z = 60;
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(aboutUs3dBg.offsetWidth, aboutUs3dBg.offsetHeight);
    aboutUs3dBg.appendChild(renderer.domElement);

    const spheres = [];
    const sphereGeometry = new THREE.SphereGeometry(3, 32, 32);
    for (let i = 0; i < 8; i++) {
      const color = new THREE.Color(`hsl(${180 + i * 20}, 100%, 60%)`);
      const material = new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.7,
        roughness: 0.18,
        transparent: true,
        opacity: 0.22 + 0.08 * Math.random(),
        emissive: color,
        emissiveIntensity: 0.25 + 0.1 * Math.random(),
        clearcoat: 1,
        clearcoatRoughness: 0.1
      });
      const sphere = new THREE.Mesh(sphereGeometry, material);
      sphere.position.set(
        (Math.random() - 0.5) * 70,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 60
      );
      sphere.userData = {
        baseY: sphere.position.y,
        floatSpeed: 0.7 + Math.random() * 0.7,
        floatPhase: Math.random() * Math.PI * 2
      };
      spheres.push(sphere);
      scene.add(sphere);
    }

    const ambientLight = new THREE.AmbientLight(0x00d4ff, 0.7);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.7);
    dirLight.position.set(0, 40, 80);
    scene.add(dirLight);

    function animateBg() {
      const t = performance.now() * 0.001;
      spheres.forEach((sphere, i) => {
        sphere.position.y = sphere.userData.baseY + Math.sin(t * sphere.userData.floatSpeed + sphere.userData.floatPhase) * 6;
        sphere.rotation.x += 0.003 + i * 0.0005;
        sphere.rotation.y += 0.002 + i * 0.0007;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animateBg);
    }
    animateBg();

    window.addEventListener('resize', () => {
      renderer.setSize(aboutUs3dBg.offsetWidth, aboutUs3dBg.offsetHeight);
      camera.aspect = aboutUs3dBg.offsetWidth / aboutUs3dBg.offsetHeight;
      camera.updateProjectionMatrix();
    });

    ScrollTrigger.create({
      trigger: ".about-us",
      start: "top 95%",
      end: "bottom top",
      onEnter: () => { aboutUs3dBg.style.opacity = "1"; },
      onLeaveBack: () => { aboutUs3dBg.style.opacity = "0"; }
    });
  }

  // About Us Animations (Unchanged)
  const aboutUsSection = document.querySelector('.about-us');
  if (aboutUsSection) {
    ScrollTrigger.create({
      trigger: aboutUsSection,
      start: "top 80%",
      end: "bottom top",
      onEnter: () => aboutUsSection.classList.add('in-view'),
      onLeaveBack: () => aboutUsSection.classList.remove('in-view')
    });

    const aboutTitle = aboutUsSection.querySelector('.about-title');
    const aboutImage = aboutUsSection.querySelector('.section-img');
    const aboutItemsLeft = aboutUsSection.querySelectorAll('.about-content-left .about-item');
    const aboutItemsRight = aboutUsSection.querySelectorAll('.about-content-right .about-item');

    if (aboutTitle) {
      gsap.fromTo(aboutTitle, {
        opacity: 0,
        y: 50,
        scale: 0.8,
        filter: "blur(10px)"
      }, {
        scrollTrigger: {
          trigger: aboutUsSection,
          start: "top 80%",
          end: "top 50%",
          scrub: 0.5
        },
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        onUpdate: () => aboutTitle.classList.add('in-view'),
        onReverseComplete: () => aboutTitle.classList.remove('in-view')
      });
    }

    if (aboutImage) {
      gsap.fromTo(aboutImage, {
        opacity: 0,
        scale: 0.8,
        rotateY: 20,
        filter: "blur(15px)"
      }, {
        scrollTrigger: {
          trigger: aboutUsSection,
          start: "top 75%",
          end: "top 45%",
          scrub: 0.5
        },
        opacity: 1,
        scale: 1,
        rotateY: 0,
        filter: "blur(0px)",
        onUpdate: () => aboutImage.classList.add('in-view'),
        onReverseComplete: () => aboutImage.classList.remove('in-view')
      });
    }

    if (aboutItemsLeft.length) {
      aboutItemsLeft.forEach((item, idx) => {
        gsap.fromTo(item, {
          opacity: 0,
          x: -100,
          filter: "blur(12px)"
        }, {
          scrollTrigger: {
            trigger: aboutUsSection,
            start: "top 70%",
            end: "top 40%",
            scrub: 0.5
          },
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          delay: idx * 0.2,
          onUpdate: () => item.classList.add('in-view'),
          onReverseComplete: () => item.classList.remove('in-view')
        });
      });
    }

    if (aboutItemsRight.length) {
      aboutItemsRight.forEach((item, idx) => {
        gsap.fromTo(item, {
          opacity: 0,
          x: 100,
          filter: "blur(12px)"
        }, {
          scrollTrigger: {
            trigger: aboutUsSection,
            start: "top 70%",
            end: "top 40%",
            scrub: 0.5
          },
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          delay: idx * 0.2,
          onUpdate: () => item.classList.add('in-view'),
          onReverseComplete: () => item.classList.remove('in-view')
        });
      });
    }
  }

  // Careers 3D Background (Unchanged)
  const careers3dBg = document.querySelector('.careers-3d-bg');
  if (careers3dBg) {
    while (careers3dBg.firstChild) careers3dBg.removeChild(careers3dBg.firstChild);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, careers3dBg.offsetWidth / careers3dBg.offsetHeight, 0.1, 1000);
    camera.position.z = 60;
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(careers3dBg.offsetWidth, careers3dBg.offsetHeight);
    careers3dBg.appendChild(renderer.domElement);

    const spheres = [];
    const sphereGeometry = new THREE.SphereGeometry(3, 32, 32);
    for (let i = 0; i < 8; i++) {
      const color = new THREE.Color(`hsl(${180 + i * 20}, 100%, 60%)`);
      const material = new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.7,
        roughness: 0.18,
        transparent: true,
        opacity: 0.22 + 0.08 * Math.random(),
        emissive: color,
        emissiveIntensity: 0.25 + 0.1 * Math.random(),
        clearcoat: 1,
        clearcoatRoughness: 0.1
      });
      const sphere = new THREE.Mesh(sphereGeometry, material);
      sphere.position.set(
        (Math.random() - 0.5) * 70,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 60
      );
      sphere.userData = {
        baseY: sphere.position.y,
        floatSpeed: 0.7 + Math.random() * 0.7,
        floatPhase: Math.random() * Math.PI * 2
      };
      spheres.push(sphere);
      scene.add(sphere);
    }

    const ambientLight = new THREE.AmbientLight(0x00d4ff, 0.7);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.7);
    dirLight.position.set(0, 40, 80);
    scene.add(dirLight);

    function animateBg() {
      const t = performance.now() * 0.001;
      spheres.forEach((sphere, i) => {
        sphere.position.y = sphere.userData.baseY + Math.sin(t * sphere.userData.floatSpeed + sphere.userData.floatPhase) * 6;
        sphere.rotation.x += 0.003 + i * 0.0005;
        sphere.rotation.y += 0.002 + i * 0.0007;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animateBg);
    }
    animateBg();

    window.addEventListener('resize', () => {
      renderer.setSize(careers3dBg.offsetWidth, careers3dBg.offsetHeight);
      camera.aspect = careers3dBg.offsetWidth / careers3dBg.offsetHeight;
      camera.updateProjectionMatrix();
    });

    ScrollTrigger.create({
      trigger: ".careers",
      start: "top 95%",
      end: "bottom top",
      onEnter: () => { careers3dBg.style.opacity = "1"; },
      onLeaveBack: () => { careers3dBg.style.opacity = "0"; }
    });
  }

  // Careers Animations (Unchanged)
  const careersSection = document.querySelector('.careers');
  if (careersSection) {
    const careersImage = careersSection.querySelector('.section-img');
    const careersTitle = careersSection.querySelector('.anime-text');
    const careersLead = careersSection.querySelector('.careers-lead');
    const careersFormInputs = careersSection.querySelectorAll('.careers-form .form-control');
    const careersSubmit = careersSection.querySelector('.careers-submit');

    if (careersImage) {
      gsap.fromTo(careersImage, {
        opacity: 0,
        scale: 0.9,
        y: 30,
      }, {
        scrollTrigger: {
          trigger: careersSection,
          start: "top 85%",
          end: "top 60%",
          scrub: 0.5,
        },
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        onUpdate: () => careersImage.classList.add('in-view'),
        onReverseComplete: () => careersImage.classList.remove('in-view')
      });
    }

    if (careersTitle) {
      gsap.fromTo(careersTitle, {
        opacity: 0,
        y: 40,
      }, {
        scrollTrigger: {
          trigger: careersSection,
          start: "top 80%",
          end: "top 55%",
          scrub: 0.5,
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out"
      });
    }

    if (careersLead) {
      gsap.fromTo(careersLead, {
        opacity: 0,
        x: -30,
      }, {
        scrollTrigger: {
          trigger: careersSection,
          start: "top 78%",
          end: "top 53%",
          scrub: 0.5,
        },
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power2.out",
        onUpdate: () => careersLead.classList.add('in-view'),
        onReverseComplete: () => careersLead.classList.remove('in-view')
      });
    }

    if (careersFormInputs.length) {
      careersFormInputs.forEach((input, idx) => {
        gsap.fromTo(input, {
          opacity: 0,
          y: 20,
        }, {
          scrollTrigger: {
            trigger: careersSection,
            start: "top 75%",
            end: "top 50%",
            scrub: 0.5,
          },
          opacity: 1,
          y: 0,
          duration: 1,
          delay: idx * 0.08,
          ease: "power2.out",
          onUpdate: () => input.classList.add('in-view'),
          onReverseComplete: () => input.classList.remove('in-view')
        });
      });
    }

    if (careersSubmit) {
      gsap.fromTo(careersSubmit, {
        opacity: 0,
        y: 20,
      }, {
        scrollTrigger: {
          trigger: careersSection,
          start: "top 70%",
          end: "top 45%",
          scrub: 0.5,
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        onUpdate: () => careersSubmit.classList.add('in-view'),
        onReverseComplete: () => careersSubmit.classList.remove('in-view')
      });
    }
  }

  // Why Choose Us 3D Background (Unchanged)
  const whyChooseUs3dBg = document.querySelector('.why-choose-us-3d-bg');
  if (whyChooseUs3dBg) {
    while (whyChooseUs3dBg.firstChild) whyChooseUs3dBg.removeChild(whyChooseUs3dBg.firstChild);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, whyChooseUs3dBg.offsetWidth / whyChooseUs3dBg.offsetHeight, 0.1, 1000);
    camera.position.z = 60;
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(whyChooseUs3dBg.offsetWidth, whyChooseUs3dBg.offsetHeight);
    whyChooseUs3dBg.appendChild(renderer.domElement);

    const spheres = [];
    const sphereGeometry = new THREE.SphereGeometry(3, 32, 32);
    for (let i = 0; i < 8; i++) {
      const color = new THREE.Color(`hsl(${180 + i * 20}, 100%, 60%)`);
      const material = new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.7,
        roughness: 0.18,
        transparent: true,
        opacity: 0.22 + 0.08 * Math.random(),
        emissive: color,
        emissiveIntensity: 0.25 + 0.1 * Math.random(),
        clearcoat: 1,
        clearcoatRoughness: 0.1
      });
      const sphere = new THREE.Mesh(sphereGeometry, material);
      sphere.position.set(
        (Math.random() - 0.5) * 70,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 60
      );
      sphere.userData = {
        baseY: sphere.position.y,
        floatSpeed: 0.7 + Math.random() * 0.7,
        floatPhase: Math.random() * Math.PI * 2
      };
      spheres.push(sphere);
      scene.add(sphere);
    }

    const ambientLight = new THREE.AmbientLight(0x00d4ff, 0.7);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.7);
    dirLight.position.set(0, 40, 80);
    scene.add(dirLight);

    function animateBg() {
      const t = performance.now() * 0.001;
      spheres.forEach((sphere, i) => {
        sphere.position.y = sphere.userData.baseY + Math.sin(t * sphere.userData.floatSpeed + sphere.userData.floatPhase) * 6;
        sphere.rotation.x += 0.003 + i * 0.0005;
        sphere.rotation.y += 0.002 + i * 0.0007;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animateBg);
    }
    animateBg();

    window.addEventListener('resize', () => {
      renderer.setSize(whyChooseUs3dBg.offsetWidth, whyChooseUs3dBg.offsetHeight);
      camera.aspect = whyChooseUs3dBg.offsetWidth / whyChooseUs3dBg.offsetHeight;
      camera.updateProjectionMatrix();
    });

    ScrollTrigger.create({
      trigger: ".why-choose-us",
      start: "top 95%",
      end: "bottom top",
      onEnter: () => { whyChooseUs3dBg.style.opacity = "1"; },
      onLeaveBack: () => { whyChooseUs3dBg.style.opacity = "0"; }
    });
  }

  // Why Choose Us Animations (Unchanged)
  const whyChooseUsSection = document.querySelector('.why-choose-us');
  if (whyChooseUsSection) {
    const whyImage = whyChooseUsSection.querySelector('.why-img');
    const whyTextCol = whyChooseUsSection.querySelector('.col-lg-6.d-flex.flex-column');
    const whyTitle = whyChooseUsSection.querySelector('.why-title');
    const featureLead = whyChooseUsSection.querySelector('.feature-lead');
    const featureCards = whyChooseUsSection.querySelectorAll('.feature-card');

    if (whyImage) {
      gsap.fromTo(whyImage, {
        opacity: 0,
        x: -100,
        filter: "blur(16px)"
      }, {
        scrollTrigger: {
          trigger: whyChooseUsSection,
          start: "top 80%",
          end: "top 60%",
          scrub: 0.7
        },
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power2.out",
        onUpdate: () => whyImage.classList.add('in-view'),
        onReverseComplete: () => whyImage.classList.remove('in-view')
      });
    }

    if (whyTextCol) {
      gsap.fromTo(whyTextCol, {
        opacity: 0,
        x: 100,
        filter: "blur(16px)"
      }, {
        scrollTrigger: {
          trigger: whyChooseUsSection,
          start: "top 80%",
          end: "top 60%",
          scrub: 0.7
        },
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power2.out"
      });
    }

    if (whyTitle) {
      gsap.fromTo(whyTitle, {
        opacity: 0,
        y: 60,
        scale: 0.8,
        filter: "blur(16px)"
      }, {
        scrollTrigger: {
          trigger: whyChooseUsSection,
          start: "top 90%",
          end: "top 65%",
          scrub: true
        },
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)"
      });
    }

    if (featureLead) {
      gsap.fromTo(featureLead, {
        opacity: 0,
        x: -40,
        filter: "blur(16px)"
      }, {
        scrollTrigger: {
          trigger: whyChooseUsSection,
          start: "top 88%",
          end: "top 62%",
          scrub: true
        },
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        onUpdate: () => featureLead.classList.add('in-view'),
        onReverseComplete: () => featureLead.classList.remove('in-view')
      });
    }

    if (featureCards.length) {
      featureCards.forEach((card, idx) => {
        gsap.fromTo(card, {
          opacity: 0,
          x: 40,
          filter: "blur(18px)"
        }, {
          scrollTrigger: {
            trigger: whyChooseUsSection,
            start: "top 85%",
            end: "top 60%",
            scrub: true
          },
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          delay: idx * 0.12,
          onUpdate: () => card.classList.add('in-view'),
          onReverseComplete: () => card.classList.remove('in-view')
        });
      });
    }
  }

  // Our Process 3D Background (Unchanged)
  const ourProcess3dBg = document.querySelector('.our-process-3d-bg');
  if (ourProcess3dBg) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, ourProcess3dBg.offsetWidth / ourProcess3dBg.offsetHeight, 0.1, 1000);
    camera.position.z = 50;
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(ourProcess3dBg.offsetWidth, ourProcess3dBg.offsetHeight);
    ourProcess3dBg.appendChild(renderer.domElement);

    const polyhedrons = [];
    const polyGeometry = new THREE.OctahedronGeometry(6, 0);
    for (let i = 0; i < 6; i++) {
      const color = new THREE.Color(`hsl(${180 + i * 15}, 100%, 60%)`);
      const material = new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.6,
        roughness: 0.2,
        transparent: true,
        opacity: 0.25 + 0.1 * Math.random(),
        emissive: color,
        emissiveIntensity: 0.3,
        clearcoat: 1,
        clearcoatRoughness: 0.15
      });
      const poly = new THREE.Mesh(polyGeometry, material);
      poly.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 60
      );
      poly.userData = {
        baseY: poly.position.y,
        floatSpeed: 0.5 + Math.random() * 0.5,
        floatPhase: Math.random() * Math.PI * 2
      };
      polyhedrons.push(poly);
      scene.add(poly);
    }

    const ambientLight = new THREE.AmbientLight(0x00d4ff, 0.6);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(0, 50, 80);
    scene.add(dirLight);

    function animateBg() {
      const t = performance.now() * 0.001;
      polyhedrons.forEach((poly, i) => {
        poly.position.y = poly.userData.baseY + Math.sin(t * poly.userData.floatSpeed) * 5;
        poly.rotation.x += 0.004 + i * 0.001;
        poly.rotation.y += 0.003 + i * 0.0008;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animateBg);
    }
    animateBg();

    window.addEventListener('resize', () => {
      renderer.setSize(ourProcess3dBg.offsetWidth, ourProcess3dBg.offsetHeight);
      camera.aspect = ourProcess3dBg.offsetWidth / ourProcess3dBg.offsetHeight;
      camera.updateProjectionMatrix();
    });

    ScrollTrigger.create({
      trigger: ".our-process",
      start: "top 95%",
      end: "bottom top",
      onEnter: () => { ourProcess3dBg.style.opacity = "1"; },
      onLeaveBack: () => { ourProcess3dBg.style.opacity = "0"; }
    });
  }

  // Our Process Animations (Unchanged)
  const ourProcessSection = document.querySelector('.our-process');
  if (ourProcessSection) {
    const processTitle = ourProcessSection.querySelector('.process-title');
    const processCards = ourProcessSection.querySelectorAll('.process-card');

    if (processTitle) {
      gsap.fromTo(processTitle, {
        opacity: 0,
        y: 50,
        scale: 0.8,
        filter: "blur(10px)"
      }, {
        scrollTrigger: {
          trigger: ourProcessSection,
          start: "top 85%",
          end: "top 60%",
          scrub: true
        },
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)"
      });
    }

    if (processCards.length) {
      processCards.forEach((card, idx) => {
        gsap.fromTo(card, {
          opacity: 0,
          y: 100 + idx * 20,
          scale: 0.9,
          filter: "blur(15px)"
        }, {
          scrollTrigger: {
            trigger: ourProcessSection,
            start: "top 80%",
            end: "top 50%",
            scrub: true
          },
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          delay: idx * 0.15,
          onUpdate: () => card.classList.add('in-view'),
          onReverseComplete: () => card.classList.remove('in-view')
        });
      });
    }
  }

  // Footer 3D Background (Unchanged)
  const footer3dBg = document.querySelector('.footer-3d-bg');
  if (footer3dBg) {
    while (footer3dBg.firstChild) footer3dBg.removeChild(footer3dBg.firstChild);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, footer3dBg.offsetWidth / footer3dBg.offsetHeight, 0.1, 1000);
    camera.position.z = 40;
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(footer3dBg.offsetWidth, footer3dBg.offsetHeight);
    footer3dBg.appendChild(renderer.domElement);

    const orbs = [];
    const orbGeometry = new THREE.SphereGeometry(2.5, 32, 32);
    for (let i = 0; i < 10; i++) {
      const color = new THREE.Color(`hsl(${180 + i * 10}, 100%, 65%)`);
      const material = new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.5,
        roughness: 0.3,
        transparent: true,
        opacity: 0.3,
        emissive: color,
        emissiveIntensity: 0.4,
        clearcoat: 1,
        clearcoatRoughness: 0.1
      });
      const orb = new THREE.Mesh(orbGeometry, material);
      orb.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 50
      );
      orb.userData = {
        baseScale: 1,
        pulseSpeed: 0.8 + Math.random() * 0.4,
        pulsePhase: Math.random() * Math.PI * 2
      };
      orbs.push(orb);
      scene.add(orb);
    }

    const ambientLight = new THREE.AmbientLight(0x00d4ff, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 0.9);
    pointLight.position.set(0, 0, 30);
    scene.add(pointLight);

    function animateBg() {
      const t = performance.now() * 0.001;
      orbs.forEach((orb, i) => {
        const scale = orb.userData.baseScale + Math.sin(t * orb.userData.pulseSpeed + orb.userData.pulsePhase) * 0.2;
        orb.scale.set(scale, scale, scale);
        orb.rotation.y += 0.002 + i * 0.0005;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animateBg);
    }
    animateBg();

    window.addEventListener('resize', () => {
      renderer.setSize(footer3dBg.offsetWidth, footer3dBg.offsetHeight);
      camera.aspect = footer3dBg.offsetWidth / footer3dBg.offsetHeight;
      camera.updateProjectionMatrix();
    });

    ScrollTrigger.create({
      trigger: ".footer",
      start: "top 95%",
      end: "bottom top",
      onEnter: () => { footer3dBg.style.opacity = "1"; },
      onLeaveBack: () => { footer3dBg.style.opacity = "0"; }
    });
  }

  // Footer Animations (Unchanged)
  const footerSection = document.querySelector('.footer');
  if (footerSection) {
    const footerCols = footerSection.querySelectorAll('.footer-col');
    if (footerCols.length) {
      footerCols.forEach((col, idx) => {
        gsap.fromTo(col,
          {
            opacity: 0,
            y: 80,
            filter: "blur(12px)"
          },
          {
            scrollTrigger: {
              trigger: footerSection,
              start: "top 85%",
              end: "top 60%",
              scrub: true
            },
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            delay: idx * 0.1,
            onUpdate: () => col.classList.add('in-view'),
            onReverseComplete: () => col.classList.remove('in-view')
          }
        );
      });
    }

    const footerLogo = footerSection.querySelector('.footer-logo');
    if (footerLogo) {
      gsap.fromTo(footerLogo,
        {
          opacity: 0,
          scale: 0.8,
          filter: "blur(12px)"
        },
        {
          scrollTrigger: {
            trigger: footerSection,
            start: "top 90%",
            end: "top 65%",
            scrub: true
          },
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          onUpdate: () => footerLogo.classList.add('in-view'),
          onReverseComplete: () => footerLogo.classList.remove('in-view')
        }
      );
    }

    const footerBottom = footerSection.querySelector('.footer-bottom');
    if (footerBottom) {
      gsap.fromTo(footerBottom,
        {
          opacity: 0,
          y: 40,
          filter: "blur(12px)"
        },
        {
          scrollTrigger: {
            trigger: footerSection,
            start: "top 80%",
            end: "top 55%",
            scrub: true
          },
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          onUpdate: () => footerBottom.classList.add('in-view'),
          onReverseComplete: () => footerBottom.classList.remove('in-view')
        }
      );
    }
  }

  // Mobile Navbar Close on Outside Click and Link Click (Unchanged)
  const navToggler = document.querySelector('.navbar-toggler');
  const navCollapse = document.getElementById('navLinks');
  const navLinks = document.querySelectorAll('.nav-link');
  const signinDropdownToggle = document.getElementById('signinDropdown');
  const signinDropdownMenu = document.querySelector('.signin-dropdown');

  document.addEventListener('click', function (event) {
    if (window.innerWidth <= 991) {
      if (
        navCollapse.classList.contains('show') &&
        !navCollapse.contains(event.target) &&
        !navToggler.contains(event.target) &&
        !(signinDropdownToggle && signinDropdownToggle.contains(event.target)) &&
        !(signinDropdownMenu && signinDropdownMenu.contains(event.target))
      ) {
        navToggler.click();
      }
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      if (
        window.innerWidth <= 991 &&
        navCollapse.classList.contains('show') &&
        !(signinDropdownToggle && signinDropdownToggle === link)
      ) {
        navToggler.click();
      }
    });
  });

  // Service Detail Text Logic (Unchanged)
  const serviceDetails = {
    web: `<strong>Website Design and Development:</strong>
    Crafting visually stunning and functionally robust websites tailored to your unique requirements is our forte. We blend creativity and technology to create online experiences that captivate and engage your audience.`,
    mobile: `<strong>Mobile Application Development:</strong>
    Empower your business with cutting-edge mobile applications. Our skilled developers breathe life into your app ideas, delivering user-friendly and feature-rich solutions across various platforms.`,
    graphic: `<strong>Graphic Design:</strong>
    From logos to branding materials, our creative team crafts designs that speak volumes about your brand identity. We ensure that every visual element communicates your message effectively.`,
    itrecruit: `<strong>IT Recruitment:</strong>
    Crafting visually stunning and functionally robust websites tailored to your unique requirements is our forte. We blend creativity and technology to create online experiences that captivate and engage your audience.`,
    nonit: `<strong>Non IT Recruitment:</strong>
    Empower your business with cutting-edge mobile applications. Our skilled developers breathe life into your app ideas, delivering user-friendly and feature-rich solutions across various platforms.`,
    medical: `<strong>Medical Coding:</strong>
    We understand the critical role that precise medical coding plays in the healthcare industry. Our comprehensive medical coding services are designed to streamline your operations, ensure compliance, and maximize your revenue cycle management.`,
    uiux: `<strong>UI/UX Development:</strong>
    User experience is paramount in today's digital landscape. Our UI/UX experts focus on creating intuitive interfaces that enhance user interaction and satisfaction.`,
    digital: `<strong>Digital Marketing Services:</strong>
    Maximize your online presence with our comprehensive digital marketing strategies. We leverage the latest trends and techniques to drive traffic, boost conversions, and visibility.`,
    itc: `<strong>IT Consultancy:</strong>
    Tap into our expertise to navigate the complex world of technology. Our consultancy services provide strategic insights and guidance to optimize your IT infrastructure and processes.`
  };

  function showServiceDetail(idx) {
    document.querySelectorAll('.expertise-alt-row').forEach((row, i) => {
      const detail = row.querySelector('.service-detail');
      if (detail) {
        if (i === idx) {
          const serviceKey = row.querySelector('.expertise-img-block').dataset.service;
          detail.innerHTML = serviceDetails[serviceKey] || '';
          detail.classList.add('active');
        } else {
          detail.classList.remove('active');
          detail.innerHTML = '';
        }
      }
    });
  }

  function hideAllServiceDetails() {
    document.querySelectorAll('.service-detail').forEach(detail => {
      detail.classList.remove('active');
      detail.innerHTML = '';
    });
  }

  showServiceDetail(0);

  document.querySelectorAll('.expertise-img-block').forEach((block, idx) => {
    block.addEventListener('mouseenter', () => showServiceDetail(idx));
    block.addEventListener('focus', () => showServiceDetail(idx));
    block.addEventListener('mouseleave', hideAllServiceDetails);
    block.addEventListener('blur', hideAllServiceDetails, true);
    block.style.cursor = 'pointer';
  });

  const expertiseAltList = document.querySelector('.expertise-alt-list');
  if (expertiseAltList) {
    expertiseAltList.addEventListener('mouseleave', hideAllServiceDetails);
    expertiseAltList.addEventListener('blur', hideAllServiceDetails, true);
  }

  // Footer Logo Animation on Hover (Unchanged)
  (function() {
    var footerLogo = document.getElementById("footer-logo-main");
    if (footerLogo) {
      footerLogo.addEventListener("mouseenter", function () {
        footerLogo.style.transition = "transform 0.5s cubic-bezier(.68,-0.55,.27,1.55), filter 0.3s";
        footerLogo.style.transform = "rotate(10deg) scale(1.15)";
        footerLogo.style.filter = "drop-shadow(0 4px 16px #00d4ffcc)";
      });
      footerLogo.addEventListener("mouseleave", function () {
        footerLogo.style.transform = "";
        footerLogo.style.filter = "";
      });
    }
  })();

  // Careers Form Validation & Submission (Unchanged)
  const careersForm = document.querySelector('.careers-form');
  if (careersForm) {
    const fields = [
      { id: 'careers-fullName', error: 'fullName-error', label: 'Full Name' },
      { id: 'careers-email', error: 'email-error', label: 'Email Address' },
      { id: 'careers-phone', error: 'phone-error', label: 'Phone Number' },
      { id: 'careers-address', error: 'address-error', label: 'Address' },
      { id: 'careers-experience', error: 'experience-error', label: 'Years of Experience' },
      { id: 'careers-services', error: 'services-error', label: 'Services' },
      { id: 'careers-message', error: 'message-error', label: 'Message' }
    ];
    const emailInput = document.getElementById('careers-email');
    const phoneInput = document.getElementById('careers-phone');

    function validateEmail(email) {
      return /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(email);
    }
    function validatePhone(phone) {
      return /^\d{10,12}$/.test(phone);
    }

    careersForm.addEventListener('submit', function(e) {
      e.preventDefault();
      let valid = true;

      fields.forEach(f => {
        const input = document.getElementById(f.id);
        const errorDiv = document.getElementById(f.error);
        if (!input.value.trim()) {
          errorDiv.textContent = `${f.label} is required.`;
          errorDiv.style.display = "block";
          input.classList.add('is-invalid');
          valid = false;
        } else {
          errorDiv.textContent = "";
          errorDiv.style.display = "none";
          input.classList.remove('is-invalid');
        }
      });

      if (emailInput.value.trim()) {
        if (!validateEmail(emailInput.value.trim())) {
          const errorDiv = document.getElementById('email-error');
          errorDiv.textContent = "Please enter a valid Gmail address (example@gmail.com).";
          errorDiv.style.display = "block";
          emailInput.classList.add('is-invalid');
          valid = false;
        }
      }

      if (phoneInput.value.trim()) {
        if (!validatePhone(phoneInput.value.trim())) {
          const errorDiv = document.getElementById('phone-error');
          errorDiv.textContent = "Please enter a valid mobile number (10-12 digits, numbers only).";
          errorDiv.style.display = "block";
          phoneInput.classList.add('is-invalid');
          valid = false;
        }
      }

      if (!valid) return false;

      const formData = new FormData(careersForm);
      const fullName = formData.get('fullName') || '';
      const email = formData.get('email') || '';
      const phone = formData.get('phone') || '';
      const address = formData.get('address') || '';
      const experience = formData.get('experience') || '';
      const services = formData.get('services') || '';
      const message = formData.get('message') || '';

      const to = 'csh.techitservice@gmail.com';
      const subject = encodeURIComponent('New Career Application from ' + fullName);
      const body = encodeURIComponent(
        `Full Name: ${fullName}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone}\n` +
        `Address: ${address}\n` +
        `Years of Experience: ${experience}\n` +
        `services: ${services}\n` +
        `Message:\n${message}`
      );

      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      if (isMobile) {
        const gmailAppUrl = `googlegmail://co?to=${encodeURIComponent(to)}&subject=${subject}&body=${body}`;
        window.location.href = gmailAppUrl;
        setTimeout(() => {
          window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
        }, 800);
      } else {
        const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${subject}&body=${body}`;
        window.open(gmailWebUrl, '_blank');
      }
    });

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const errorDiv = document.getElementById(f.error);
      input.addEventListener('input', function() {
        if (f.id === 'careers-phone') {
          input.value = input.value.replace(/\D/g, '');
        }
        if (input.value.trim()) {
          errorDiv.textContent = "";
          errorDiv.style.display = "none";
          input.classList.remove('is-invalid');
        }
        if (f.id === 'careers-email' && input.value.trim() && !validateEmail(input.value.trim())) {
          errorDiv.textContent = "Please enter a valid Gmail address (example@gmail.com).";
          errorDiv.style.display = "block";
          input.classList.add('is-invalid');
        }
        if (f.id === 'careers-phone' && input.value.trim() && !validatePhone(input.value.trim())) {
          errorDiv.textContent = "Please enter a valid mobile number (10-12 digits, numbers only).";
          errorDiv.style.display = "block";
          input.classList.add('is-invalid');
        }
      });
    });
  }

  // Footer Logo Animation on Hover (Unchanged)
  (function() {
    var footerLogo = document.getElementById("footer-logo-main");
    if (footerLogo) {
      footerLogo.addEventListener("mouseenter", function () {
        footerLogo.style.transition = "transform 0.5s cubic-bezier(.68,-0.55,.27,1.55), filter 0.3s";
        footerLogo.style.transform = "rotate(10deg) scale(1.15)";
        footerLogo.style.filter = "drop-shadow(0 4px 16px #00d4ffcc)";
      });
      footerLogo.addEventListener("mouseleave", function () {
        footerLogo.style.transform = "";
        footerLogo.style.filter = "";
      });
    }
  })();
});