document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const header = $(".site-header");
  const menuToggle = $("#menuToggle");
  const navMenu = $("#navMenu");
  const backTop = $("#backTop");

  const scrollIndicator = document.createElement("div");
  scrollIndicator.className = "scroll-indicator";
  document.body.prepend(scrollIndicator);

  const handleScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

    header?.classList.toggle("scrolled", window.scrollY > 30);
    backTop?.classList.toggle("show", window.scrollY > 500);
    scrollIndicator.style.width = `${Math.min(progress, 100)}%`;
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  menuToggle?.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  $$(".nav-menu a, .nav-menu button").forEach(link => {
    link.addEventListener("click", () => {
      navMenu?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });


  // Keep the desktop/mobile navigation visually synced with the section in view.
  const navLinks = $$(".nav-menu a");
  const navSections = navLinks.map(link => {
    const href = link.getAttribute("href") || "";
    if (!href.startsWith("#")) return null;
    return document.querySelector(href);
  }).filter(Boolean);
  if ("IntersectionObserver" in window && navSections.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { threshold: 0.15, rootMargin: "-24% 0px -62% 0px" });
    navSections.forEach(section => navObserver.observe(section));
  }

  const figmaLink = $("[data-figma-link]");
  figmaLink?.addEventListener("click", () => {
    const note = $(".figma-note");
    if (note) note.classList.remove("is-active");
  });
  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  const counters = $$(".counter");
  let countersStarted = false;
  const statsSection = $(".stats");
  if (statsSection && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting || countersStarted) return;
      countersStarted = true;
      counters.forEach(counter => {
        const target = Number(counter.dataset.target) || 0;
        const duration = 1000;
        const start = performance.now();
        const update = now => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = Math.floor(target * eased);
          if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
      });
    }, { threshold: 0.3 });
    counterObserver.observe(statsSection);
  } else {
    counters.forEach(counter => counter.textContent = counter.dataset.target || "0");
  }

  const studentCards = $$(".student-card");
  const filterButtons = $$(".filter-btn");
  const searchInput = $("#studentSearch");
  const emptyState = $("#studentEmpty");
  let activeFilter = "all";

  const instagramProfiles = {
    "01": "",
    "02": "",
    "03": "",
    "04": "",
    "05": "",
    "06": "",
    "07": "",
    "08": "",
    "09": "",
    "10": "",
    "11": "",
    "12": "",
    "13": "",
    "14": "",
    "15": "",
    "16": "",
    "17": "",
    "18": "",
    "19": "",
    "20": "",
    "21": "",
    "22": "",
    "23": "",
    "24": "",
    "25": "",
    "26": "",
    "27": "",
    "28": "",
    "29": "",
    "30": "",
    "31": "",
    "32": "",
    "33": ""
  };

  const applyInstagramLinks = () => {
    studentCards.forEach(card => {
      const number = $(".student-number", card)?.textContent.trim();
      const link = $("[data-instagram-link]", card);
      const label = $("[data-instagram-label]", card);
      const handle = (card.dataset.instagram || instagramProfiles[number] || "").trim().replace(/^@/, "")
        .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/[/?#].*$/, "");

      if (!link || !label) return;

      if (handle) {
        link.href = `https://www.instagram.com/${encodeURIComponent(handle)}/`;
        link.classList.remove("is-empty");
        label.textContent = `@${handle}`;
      } else {
        link.href = "#";
        link.classList.add("is-empty");
        label.textContent = "instagram";
      }
    });
  };

  applyInstagramLinks();

  $$("[data-instagram-link]").forEach(link => {
    link.addEventListener("click", event => {
      if (link.classList.contains("is-empty")) event.preventDefault();
    });
  });

  const filterStudents = () => {
    const term = searchInput?.value.trim().toLowerCase() || "";
    let visible = 0;

    studentCards.forEach(card => {
      const category = card.dataset.category || "";
      const name = card.dataset.name || "";
      const role = $(".student-card-body p", card)?.textContent.toLowerCase() || "";
      const categoryMatch = activeFilter === "all" || category === activeFilter;
      const nameMatch = !term || name.includes(term) || role.includes(term);
      const show = categoryMatch && nameMatch;

      card.classList.toggle("hidden", !show);
      if (show) visible++;
    });

    if (emptyState) emptyState.style.display = visible ? "none" : "block";
  };

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter || "all";
      filterStudents();
    });
  });

  searchInput?.addEventListener("input", filterStudents);

  const audioPlayers = $$(".student-audio");
  let currentAudio = null;
  let currentPlayer = null;

  const formatTime = seconds => {
    if (!Number.isFinite(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
    const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const setPlayerState = (player, playing) => {
    const button = $("[data-audio-toggle]", player);
    const status = $("[data-audio-status]", player);
    if (!button) return;

    button.innerHTML = `<span class="audio-button-icon ${playing ? "pause-icon" : "play-icon"}" aria-hidden="true"></span>`;
    button.setAttribute("aria-label", playing ? "Jeda audio" : "Putar audio");
    button.classList.toggle("playing", playing);
    if (status) status.textContent = playing ? "Diputar" : "Siap";
  };

  audioPlayers.forEach(player => {
    const audio = $("audio", player);
    const button = $("[data-audio-toggle]", player);
    const range = $("[data-audio-range]", player);
    const time = $("[data-audio-time]", player);
    const title = $("[data-audio-title]", player);

    if (!audio || !button || !range) return;

    audio.addEventListener("loadedmetadata", () => {
      range.max = String(audio.duration || 24);
      if (time) time.textContent = `00:00 / ${formatTime(audio.duration)}`;
    });

    audio.addEventListener("timeupdate", () => {
      range.value = String(audio.currentTime || 0);
      if (time) time.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    });

    audio.addEventListener("play", () => setPlayerState(player, true));
    audio.addEventListener("pause", () => setPlayerState(player, false));
    audio.addEventListener("ended", () => {
      range.value = "0";
      setPlayerState(player, false);
    });

    audio.addEventListener("error", () => {
      const status = $("[data-audio-status]", player);
      if (status) status.textContent = "Audio tidak tersedia";
      button.disabled = true;
    });

    button.addEventListener("click", async event => {
      event.stopPropagation();

      if (currentAudio && currentAudio !== audio) {
        currentAudio.pause();
        if (currentPlayer) setPlayerState(currentPlayer, false);
      }

      currentAudio = audio;
      currentPlayer = player;

      try {
        if (audio.paused) {
          await audio.play();
          if (title) title.textContent = "Sesi RPL 5";
        } else {
          audio.pause();
        }
      } catch (error) {
        const status = $("[data-audio-status]", player);
        if (status) status.textContent = "Klik Play lagi";
      }
    });

    range.addEventListener("click", event => event.stopPropagation());
    range.addEventListener("input", () => {
      audio.currentTime = Number(range.value);
    });
  });


  const profileModal = $("#studentProfileModal");
  const profilePhoto = $("#profilePhoto");
  const profileTitle = $("#profileTitle");
  const profileRole = $("#profileRole");
  const profileNumber = $("#profileNumber");
  const profileInstagram = $("#profileInstagram");
  const profileTrackTitle = $("#profileTrackTitle");
  const profileTrackArtist = $("#profileTrackArtist");
  const profileAudio = $("#profileAudio");
  const profileAudioRange = $("#profileAudioRange");
  const profilePlay = $("#profilePlay");
  const profilePrev = $("#profilePrev");
  const profileNext = $("#profileNext");
  const profileCurrentTime = $("#profileCurrentTime");
  const profileDuration = $("#profileDuration");
  const vinylDisc = $("#vinylDisc");
  const vinylInitials = $("#vinylInitials");
  const vinylCenterPhoto = $("#vinylCenterPhoto");
  let activeStudentCard = null;

  const setProfilePlayIcon = playing => {
    if (!profilePlay) return;
    profilePlay.innerHTML = playing
      ? '<svg class="spotify-pause-icon" viewBox="0 0 28 28" aria-hidden="true"><rect x="7" y="6" width="5" height="16" rx="1.5"></rect><rect x="16" y="6" width="5" height="16" rx="1.5"></rect></svg>'
      : '<svg class="spotify-play-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M9 6.5v15l12-7.5-12-7.5Z"></path></svg>';
  };

  const markHomepageReturn = () => {
    try {
      sessionStorage.setItem("rpl5-returning-from-page", "1");
    } catch {}
  };

  const openStudentProfile = card => {
    if (!card) return;
    markHomepageReturn();
    const profileUrl = card.dataset.profileUrl;
    if (profileUrl) {
      window.location.href = profileUrl;
      return;
    }

    // Fallback for older cards that do not yet contain data-profile-url.
    const number = $(".student-number", card)?.textContent?.trim() || "01";
    window.location.href = `profil-siswa.html?id=${encodeURIComponent(number)}`;
  };

  const closeStudentProfile = () => {
    profileAudio?.pause();
    vinylDisc?.classList.remove("playing");
    profileModal?.classList.remove("open");
    profileModal?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  $$(".student-photo").forEach(image => {
    image.addEventListener("error", () => {
      if (!image.dataset.fallbackApplied) {
        image.dataset.fallbackApplied = "true";
        image.src = "assets/class-photo.webp";
      }
    });
  });

  $$(".student-card").forEach(card => {
    card.addEventListener("click", event => {
      if (event.target.closest("a,button,input,audio")) return;
      openStudentProfile(card);
    });
    card.addEventListener("keydown", event => {
      if ((event.key === "Enter" || event.key === " ") && !event.target.closest("a,button,input,audio")) {
        event.preventDefault();
        openStudentProfile(card);
      }
    });
  });

  /* ===================== 3D Floating Card Tilt (student cards) ===================== */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const MAX_TILT_DEG = 10;
  const MAX_LIFT_PX = 10;

  const resetTilt = card => {
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--tilt-lift", "0px");
    card.style.setProperty("--tilt-scale", "1");
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "50%");
  };

  const bindCardTilt = card => {
    let ticking = false;
    let lastEvent = null;

    const applyTilt = () => {
      ticking = false;
      if (!lastEvent) return;
      const rect = card.getBoundingClientRect();
      const px = (lastEvent.clientX - rect.left) / rect.width;
      const py = (lastEvent.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * (MAX_TILT_DEG * 2);
      const rotateX = (0.5 - py) * (MAX_TILT_DEG * 2);

      card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      card.style.setProperty("--tilt-lift", `-${MAX_LIFT_PX}px`);
      card.style.setProperty("--tilt-scale", "1.035");
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    };

    card.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
      card.classList.add("is-tilting");
    });

    card.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
      lastEvent = event;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(applyTilt);
      }
    });

    card.addEventListener("pointerleave", event => {
      if (event.pointerType !== "mouse") return;
      resetTilt(card);
      window.setTimeout(() => card.classList.remove("is-tilting"), 350);
    });
  };

  if ("PointerEvent" in window) {
    $$(".student-card").forEach(bindCardTilt);
  }

  $$("[data-profile-close]").forEach(button => button.addEventListener("click", closeStudentProfile));
  profileInstagram?.addEventListener("click", event => {
    if (profileInstagram.classList.contains("is-empty")) event.preventDefault();
  });

  const updateProfileAudio = () => {
    if (!profileAudio) return;
    const duration = Number.isFinite(profileAudio.duration) ? profileAudio.duration : 0;
    const current = Number.isFinite(profileAudio.currentTime) ? profileAudio.currentTime : 0;
    if (profileAudioRange) {
      profileAudioRange.max = String(duration);
      profileAudioRange.value = String(current);
    }
    if (profileCurrentTime) profileCurrentTime.textContent = formatTime(current);
    if (profileDuration) profileDuration.textContent = formatTime(duration);
  };

  profileAudio?.addEventListener("loadedmetadata", updateProfileAudio);
  profileAudio?.addEventListener("timeupdate", updateProfileAudio);
  profileAudio?.addEventListener("play", () => {
    vinylDisc?.classList.add("playing");
    setProfilePlayIcon(true);
  });
  profileAudio?.addEventListener("pause", () => {
    vinylDisc?.classList.remove("playing");
    setProfilePlayIcon(false);
  });
  profileAudio?.addEventListener("ended", () => {
    vinylDisc?.classList.remove("playing");
    setProfilePlayIcon(false);
    if (profileAudioRange) profileAudioRange.value = "0";
  });

  profilePlay?.addEventListener("click", async () => {
    if (!profileAudio?.src) return;
    try {
      if (profileAudio.paused) {
        if (currentAudio) currentAudio.pause();
        if (currentPlayer) setPlayerState(currentPlayer, false);
        await profileAudio.play();
      } else {
        profileAudio.pause();
      }
    } catch (error) {
      console.error(error);
    }
  });

  profileAudioRange?.addEventListener("input", () => {
    if (profileAudio) profileAudio.currentTime = Number(profileAudioRange.value);
  });

  const moveProfileTrack = direction => {
    const cards = $$(".student-card").filter(card => !card.classList.contains("hidden"));
    if (!cards.length || !activeStudentCard) return;
    const index = cards.indexOf(activeStudentCard);
    const nextIndex = (index + direction + cards.length) % cards.length;
    openStudentProfile(cards[nextIndex]);
  };

  profilePrev?.addEventListener("click", () => moveProfileTrack(-1));
  profileNext?.addEventListener("click", () => moveProfileTrack(1));

  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxCaption = $("#lightboxCaption");
  const lightboxCounter = $("#lightboxCounter");
  const lightboxClose = $("#lightboxClose");
  const lightboxPrev = $("#lightboxPrev");
  const lightboxNext = $("#lightboxNext");

  let galleryVisibleItems = [];
  let currentGalleryIndex = -1;

  const getVisibleGalleryItems = () =>
    $$(".gallery-item").filter(item => !item.classList.contains("is-hidden"));

  const renderLightboxAt = index => {
    if (!galleryVisibleItems.length || !lightboxImage) return;
    currentGalleryIndex = (index + galleryVisibleItems.length) % galleryVisibleItems.length;
    const item = galleryVisibleItems[currentGalleryIndex];
    const image = item.dataset.image || $("img", item)?.src;
    const title =
      item.dataset.title || $(".gallery-caption b", item)?.textContent?.trim() || "RPL 5";
    if (!image) return;

    lightboxImage.style.opacity = "0";
    window.setTimeout(() => {
      lightboxImage.src = image;
      lightboxImage.alt = title;
      lightboxImage.style.opacity = "1";
    }, 120);

    if (lightboxCaption) lightboxCaption.textContent = title;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${currentGalleryIndex + 1} / ${galleryVisibleItems.length}`;
    }
  };

  const openLightbox = item => {
    galleryVisibleItems = getVisibleGalleryItems();
    const index = galleryVisibleItems.indexOf(item);
    if (index === -1 || !lightbox) return;

    renderLightboxAt(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  $$(".gallery-item").forEach(item => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lightboxPrev?.addEventListener("click", () => renderLightboxAt(currentGalleryIndex - 1));
  lightboxNext?.addEventListener("click", () => renderLightboxAt(currentGalleryIndex + 1));

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", event => {
    if (!lightbox?.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") renderLightboxAt(currentGalleryIndex + 1);
    if (event.key === "ArrowLeft") renderLightboxAt(currentGalleryIndex - 1);
  });

  // Dukungan swipe kiri/kanan di lightbox untuk perangkat sentuh
  let lightboxTouchStartX = 0;
  lightbox?.addEventListener(
    "touchstart",
    event => {
      lightboxTouchStartX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );
  lightbox?.addEventListener(
    "touchend",
    event => {
      const deltaX = event.changedTouches[0].clientX - lightboxTouchStartX;
      if (Math.abs(deltaX) < 40) return;
      if (deltaX < 0) renderLightboxAt(currentGalleryIndex + 1);
      else renderLightboxAt(currentGalleryIndex - 1);
    },
    { passive: true }
  );

  const galleryButtons = $$(".gallery-filter-btn");
  const galleryItems = $$(".gallery-item");
  galleryButtons.forEach(button => {
    button.addEventListener("click", () => {
      galleryButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.galleryFilter || "all";

      galleryItems.forEach(item => {
        const itemCategory = item.dataset.category || "";
        const show = filter === "all" || itemCategory === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Efek tilt 3D halus saat hover di galeri (hanya untuk perangkat dengan mouse presisi)
  const supportsFineHover =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (supportsFineHover) {
    galleryItems.forEach(item => {
      item.addEventListener("mousemove", event => {
        const rect = item.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        item.style.setProperty("--tilt-x", `${(py * -5).toFixed(2)}deg`);
        item.style.setProperty("--tilt-y", `${(px * 5).toFixed(2)}deg`);
      });
      item.addEventListener("mouseleave", () => {
        item.style.setProperty("--tilt-x", "0deg");
        item.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  const form = $("#contactForm");
  const formMessage = $("#formMessage");
  form?.addEventListener("submit", event => {
    event.preventDefault();

    const name = form.querySelector("input[name='name']")?.value.trim() || "";
    const email = form.querySelector("input[name='email']")?.value.trim() || "";
    const message = form.querySelector("textarea[name='message']")?.value.trim() || "";

    const recipient = "syahrulmaulidan0001@gmail.com";
    const subject = encodeURIComponent(`Pesan dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);

    if (formMessage) formMessage.textContent = "Membuka Gmail untuk mengirim pesan...";
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    );
    form.reset();
  });


});

/* Cinematic RPL hero parallax. Disabled for coarse touch and reduced motion. */
(() => {
  const hero = document.querySelector('.hero');
  const scene = document.querySelector('.rpl-tech-animation');
  if (!hero || !scene) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduced || !finePointer) return;

  let raf = 0;
  let tx = 0, ty = 0;
  const render = () => {
    raf = 0;
    scene.style.setProperty('--rpl-shift-x', `${tx.toFixed(2)}px`);
    scene.style.setProperty('--rpl-shift-y', `${ty.toFixed(2)}px`);
  };
  const move = event => {
    const rect = hero.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tx = px * 16;
    ty = py * 11;
    hero.style.setProperty('--hero-mouse-x', `${(px * 50 + 50).toFixed(1)}%`);
    hero.style.setProperty('--hero-mouse-y', `${(py * 50 + 50).toFixed(1)}%`);
    if (!raf) raf = requestAnimationFrame(render);
  };
  const reset = () => {
    tx = ty = 0;
    if (!raf) raf = requestAnimationFrame(render);
  };
  hero.style.setProperty('--hero-mouse-x', '50%');
  hero.style.setProperty('--hero-mouse-y', '50%');
  hero.addEventListener('pointermove', move, { passive: true });
  hero.addEventListener('pointerleave', reset, { passive: true });
})();

/* Cinematic command-center depth: small, performance-safe pointer response. */
(() => {
  const scene = document.querySelector('.rpl-tech-animation');
  const hero = document.querySelector('.hero');
  if (!scene || !hero) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (reduced || !fine) return;
  const targets = scene.querySelectorAll('.rpl-tech-core, .rpl-holo-panel, .rpl-holo-chip, .rpl-tech-code, .rpl-tech-label');
  let raf = 0, mx = 0, my = 0;
  const apply = () => {
    raf = 0;
    scene.style.setProperty('--tech-mx', `${50 + mx * 7}%`);
    scene.style.setProperty('--tech-my', `${50 + my * 7}%`);
    targets.forEach((el, i) => {
      const depth = i % 3 === 0 ? 1 : i % 3 === 1 ? .55 : .25;
      const x = mx * (8 * depth);
      const y = my * (6 * depth);
      el.style.marginLeft = `${x.toFixed(2)}px`;
      el.style.marginTop = `${y.toFixed(2)}px`;
    });
  };
  const move = (e) => {
    const r = hero.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width - .5) * 2;
    my = ((e.clientY - r.top) / r.height - .5) * 2;
    if (!raf) raf = requestAnimationFrame(apply);
  };
  const reset = () => { mx = my = 0; if (!raf) raf = requestAnimationFrame(apply); };
  hero.addEventListener('pointermove', move, {passive:true});
  hero.addEventListener('pointerleave', reset, {passive:true});
})();



/* =========================================================
   SECRET RPL 5 ARCADE
   Kode mini-game sudah dipindah ke folder tersendiri agar
   tidak tercampur dengan script utama:
     games/arcade-core/arcade-core.js   -> mesin/engine bersama
     games/code-rush/code-rush.js       -> game Code Rush
     games/number-hunt/number-hunt.js   -> game Number Hunt
   File-file itu di-load lewat <script> di index.html.
   ========================================================= */
