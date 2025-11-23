// final-code-3.js
// ===== FULL UPDATED JAVASCRIPT - keeps your original logic, with fixed welcome autoplay fallback =====

// ===== WELCOME BALLOONS =====
let balloonInterval, balloonTimeouts = [];
const welcomeColors = ["#fe61a6", "#ff7eb9", "#a1de93", "#7afcff", "#fd6f3c", "#6abede"];
function createBalloon() {
  const b = document.createElement('div');
  b.className = 'balloon';
  const color = welcomeColors[Math.floor(Math.random()*welcomeColors.length)];
  b.style.background = `radial-gradient(circle at 30% 30%, ${color}, #ca1f6b 70%)`;
  b.style.left = Math.random() * 90 + "%";
  const duration = 7 + Math.random() * 5;
  b.style.animationDuration = duration + "s";
  b.style.opacity = 0.8 + Math.random()*0.2;
  const string = document.createElement('div');
  string.className = 'balloon-string';
  b.appendChild(string);
  b.style.animationDelay = Math.random()*3 + "s";
  document.getElementById('welcomeSection').appendChild(b);
  const t = setTimeout(() => { b.remove(); }, duration * 1000 + 700);
  balloonTimeouts.push(t);
}
function startBalloons() {
  for (let i=0;i<6;i++) createBalloon();
  balloonInterval = setInterval(createBalloon, 600);
}
function stopBalloons() {
  clearInterval(balloonInterval);
  balloonTimeouts.forEach(t=>clearTimeout(t));
  balloonTimeouts = [];
  document.querySelectorAll('#welcomeSection .balloon').forEach(b => b.remove());
}

// Start balloons immediately (keeps behavior as before)
startBalloons();


// --- Welcome music autoplay attempt + one-tap fallback ---
// Replaces previous conflicting attempts. Keeps UI unobtrusive.
(function setupWelcomeAutoplay() {
  const welcomeMusic = document.getElementById('welcomeMusic');

  if (!welcomeMusic) return;

  // Ensure volume and preload
  welcomeMusic.volume = 1.0;
  welcomeMusic.preload = 'auto';
  welcomeMusic.playsInline = true;

  // Try to autoplay immediately on DOMContentLoaded
  function tryAutoPlay() {
    const p = welcomeMusic.play();
    if (p !== undefined) {
      p.then(() => {
        // Autoplay allowed and started — remove overlay if present
        removePlayOverlay();
      }).catch((err) => {
        // Autoplay blocked — show unobtrusive "Tap to play" overlay
        showPlayOverlay();
        console.warn('Autoplay blocked:', err);
      });
    } else {
      // play() returned undefined (older browsers) — show overlay as fallback
      showPlayOverlay();
    }
  }

  // Create a small overlay button asking user to tap/click once (non-intrusive)
  let overlayEl = null;
  function showPlayOverlay() {
    if (overlayEl) return; // already visible

    overlayEl = document.createElement('div');
    overlayEl.id = 'welcomePlayOverlay';
    overlayEl.setAttribute('role', 'button');
    overlayEl.setAttribute('aria-label', 'Play welcome music');
    overlayEl.style.position = 'fixed';
    overlayEl.style.left = '50%';
    overlayEl.style.top = '92%';
    overlayEl.style.transform = 'translateX(-50%)';
    overlayEl.style.zIndex = '3000';
    overlayEl.style.padding = '10px 18px';
    overlayEl.style.borderRadius = '999px';
    overlayEl.style.background = 'linear-gradient(90deg,#ff7eb9,#cf65e3)';
    overlayEl.style.color = '#fff';
    overlayEl.style.fontSize = '16px';
    overlayEl.style.fontWeight = '700';
    overlayEl.style.boxShadow = '0 6px 18px rgba(0,0,0,0.2)';
    overlayEl.style.cursor = 'pointer';
    overlayEl.style.opacity = '0.95';
    overlayEl.style.userSelect = 'none';
    overlayEl.textContent = 'Tap to start music 🎵';

    const onClick = () => {
      welcomeMusic.play().then(() => {
        removePlayOverlay();
      }).catch((err) => {
        console.warn('Play attempt on user click failed:', err);
      });
    };

    overlayEl.addEventListener('click', onClick, { once: true });

    document.body.appendChild(overlayEl);

    // Remove overlay after 12s automatically (user may not want it)
    setTimeout(() => { removePlayOverlay(); }, 12000);
  }

  function removePlayOverlay() {
    if (!overlayEl) return;
    overlayEl.remove();
    overlayEl = null;
  }

  // Try autoplay when DOM is ready
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    tryAutoPlay();
  } else {
    document.addEventListener('DOMContentLoaded', tryAutoPlay, { once: true });
  }

  // ALSO try one more time on window load (some devices give resources later)
  window.addEventListener('load', () => {
    // If already playing, nothing to do
    if (!welcomeMusic.paused) return;
    // attempt again (some browsers allow if resources loaded)
    welcomeMusic.play().then(() => removePlayOverlay()).catch(() => {/* ignore */});
  }, { once: true });
})();


// ===== QUIZ LOGIC =====
// const questions = [
//   { label: "Question 1:", text: "What's my favorite snack?", answer: "chips" },
//   { label: "Question 2:", text: "What city did we first meet in?", answer: "delhi" },
//   { label: "Question 3:", text: "Name one thing we both love doing.", answer: "dancing" },
//   { label: "Question 4:", text: "What is my favorite color?", answer: "purple" },
//   { label: "Question 5:", text: "What's our funniest shared memory?", answer: "cake fight" }
// ];


        // Riddle:
      const questions = [
  { 
    label: "Question 1:",
    text: "I can’t be saved, sold, or stolen, yet lovers guard me more than gold. I appear only when offered freely, never when demanded cold. What am I, the quiet promise two hearts silently hold?",
    answer: "Trust"
  },

  { 
    label: "Question 2:",
    text: "I start in the heart, travel through breath, and land softly on the one meant for me. Even silence blushes when it hears me. What simple confession am I?",
    answer: "I love you"
  },

  { 
    label: "Question 3:",
    text: "I’m taken without asking, returned without fear, warm as dawn and sweeter than the night’s last whisper. I’m where every romance begins. What am I?",
    answer: "kiss"
  },

  { 
    label: "Question 4:",
    text: "I’m no gadget, no glow of a screen, yet I light up the moment you appear. What am I, the thing that beats louder whenever you’re near?",
    answer: "Heart"
  },

  { 
    label: "Question 5:",
    text: "She is the soft reason behind every line, the spark that turns simple words divine. Who is she, the quiet magic inspiring this rhyme?",
    answer: "Ganga"
  }
];







let curr = 0, score = 0;
let quizForm, qLabel, qText, qInput, qScore, quizCard, quizApp, msgAria;

function showAnimatedMessage(msg) {
  msgAria.textContent = msg;
  let oldMsg = document.querySelector('.animated-message');
  if (oldMsg) oldMsg.remove();
  const div = document.createElement('div');
  div.className = 'animated-message';
  div.textContent = msg;
  quizCard.appendChild(div);
  setTimeout(() => {
    div.style.animation = "msg-out 1.1s cubic-bezier(.44,.6,.32,.98) forwards";
    setTimeout(() => { if (div.parentNode) div.remove(); }, 900);
  }, 1700);
}

function setQuizSelectors() {
  quizForm = document.getElementById('quiz-form');
  qLabel = document.getElementById('question-label');
  qText = document.getElementById('question-text');
  qInput = document.getElementById('quiz-input');
  qScore = document.getElementById('quiz-score');
  quizCard = document.getElementById('quiz-card');
  quizApp = document.getElementById('quizapp');
  msgAria = document.getElementById('msg-aria');
}

function updateQuiz() {
  qScore.textContent = `${score}/${questions.length}`;
  qLabel.textContent = questions[curr].label;
  qText.textContent = questions[curr].text;
  qInput.value = "";
  qInput.focus();
}

function nextQuestion() {
  curr++;
  if (curr < questions.length) {
    updateQuiz();
  } else {
    quizCard.style.opacity = '0';
    quizCard.style.transition = 'opacity .9s cubic-bezier(.7,.2,.3,1)';
    setTimeout(() => {
      quizApp.innerHTML = `
        <div class="next-slide">
          🎊 Well done! You scored ${score}/${questions.length}! <br/> Get ready for your next surprise! 🎁
        </div>
      `;
      // Move to balloon section after a short pause
      setTimeout(() => {
        document.getElementById('welcomeSection').style.display = 'none';
        stopBalloons();
        document.getElementById('balloonSection').style.display = 'block';
        startFloatingElements();
        startBalloon();
        playPopMusic();
      }, 1200);
    }, 880);
  }
}

function initQuizLogic() {
  setQuizSelectors();
  
  // Stop welcome music when quiz starts
  const welcomeMusic = document.getElementById('welcomeMusic');
  if (welcomeMusic) {
    welcomeMusic.pause();
    welcomeMusic.currentTime = 0;
  }
  
  // Play Gulabi Aankhein when quiz starts - it will continue until memoryMusic starts
  const quizMusic = document.getElementById('quizMusic');
  if (quizMusic) {
    quizMusic.play().catch(() => {
      document.body.addEventListener("click", () => quizMusic.play(), { once: true });
    });
  }
  
  quizForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const userAnswer = qInput.value.trim().toLowerCase();
    if (userAnswer === "") {
      showAnimatedMessage("Please type your answer to continue! 🌸");
      qInput.focus();
      return;
    }
    const correctAnswer = questions[curr].answer.toLowerCase();
    if (userAnswer === correctAnswer) {
      score++;
      nextQuestion();
    } else {
      showAnimatedMessage("Oops! That's not correct — try again 💡");
      qInput.value = "";
      qInput.focus();
    }
  });
  updateQuiz();
}

document.getElementById('start-btn').addEventListener('click', () => {
  // ensure future audio allowed
  const popMusic = document.getElementById('popMusic');
  if (popMusic) {
    popMusic.play().then(() => {
      popMusic.pause();
      popMusic.currentTime = 0;
    }).catch(()=>{});
  }
  
  const welcome = document.getElementById('welcome-container');
  welcome.style.transition = "opacity 0.6s ease-out";
  welcome.style.opacity = "0";
  welcome.style.pointerEvents = "none";
  setTimeout(() => {
    welcome.style.display = "none";
    stopBalloons();
    const qa = document.getElementById('quizapp');
    qa.style.display = "flex";
    qa.style.opacity = "0";
    setTimeout(() => {
      qa.style.transition = "opacity 0.9s cubic-bezier(.7,.2,.3,1)";
      qa.style.opacity = "1";
      initQuizLogic();
    }, 50);
  }, 600);
});

// ===== BALLOON SECTION (POP + PAGES) =====
const balloonEl = document.querySelector(".pop-balloon");
const balloonContainer = document.getElementById("balloonContainer");
const pagesContainer = document.getElementById("pagesContainer");
const popMusic = document.getElementById("popMusic");
const birthdayMusic = document.getElementById("birthdayMusic");

let count = 1;
const maxCount = 19;

function playPopMusic() {
  if (popMusic) {
    popMusic.play().catch(() => {
      document.body.addEventListener("click", () => popMusic.play(), { once: true });
    });
  }
}

function stopPopMusic() {
  if (popMusic) {
    popMusic.pause();
    popMusic.currentTime = 0;
  }
}

function playBirthdayMusic() {
  if (birthdayMusic) {
    birthdayMusic.play().catch(() => {
      document.body.addEventListener("click", () => birthdayMusic.play(), { once: true });
    });
  }
}

function createConfettiAt(x, y) {
  for (let i = 0; i < 15; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = x + "px";
    confetti.style.top = y + "px";
    const colors = ["#ff2d55", "#ff9500", "#ffcc00", "#4cd964", "#5ac8fa"];
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.transform = `translate(${Math.random() * 60 - 30}px, ${Math.random() * -30}px)`;
    confetti.style.animationDelay = `${Math.random() * 0.2}s`;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 800);
  }
}

function startFloatingElements() {
  setInterval(() => {
    const el = document.createElement("div");
    el.className = "floating-element";
    el.style.left = Math.random() * 90 + "%";
    el.style.top = "100%";
    const size = 10 + Math.random() * 20;
    el.style.width = size + "px";
    el.style.height = size + "px";
    const duration = 3 + Math.random() * 3;
    el.style.animation = `floatStars ${duration}s linear forwards`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 500);
  }, 500);
}

function startBalloon() {
  if (!balloonEl) return;
  balloonEl.classList.remove("popped");
  balloonEl.style.animation = "none";
  balloonEl.style.bottom = "-80px";
  const colors = ["#ff7eb9", "#7afcff", "#feff9c", "#fff740", "#ff65a3", "#a1de93"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  balloonEl.style.background = `radial-gradient(circle at 30% 30%, ${randomColor}, #ff2d55)`;
  const randomLeft = Math.random() * 80 + 10;
  balloonEl.style.left = `${randomLeft}%`;
  balloonEl.textContent = count;
  balloonEl.offsetHeight;
  balloonEl.style.animation = "floatUp 2.3s linear forwards";
  balloonEl.onanimationend = () => { popBalloon(); };
}

function afterBalloonComplete() {
  pagesContainer.style.display = "block";
  document.body.classList.add("pages-active");
  window.scrollTo(0, 0);
  showPage(1);

  setTimeout(() => {
    showPage(2);
    window.scrollTo(0, 0);
  }, 5000);
}

function popBalloon() {
  if (!balloonEl || balloonEl.classList.contains("popped")) return;
  balloonEl.classList.add("popped");
  const r = balloonEl.getBoundingClientRect();
  createConfettiAt(r.left + r.width / 2, r.top + r.height / 2);

  setTimeout(() => {
    if (count < maxCount) {
      count++;
      startBalloon();
    } else {
      stopPopMusic();
      playBirthdayMusic();
      const text = document.createElement("div");
      text.className = "birthday-text";
      text.textContent = "🎉 Happy Birthday! 🎂";
      document.body.appendChild(text);

      setTimeout(() => {
        text.style.transition = "opacity 1.5s ease";
        text.style.opacity = "0";
        balloonContainer.style.transition = "opacity 1.5s ease";
        balloonContainer.style.opacity = "0";

        setTimeout(() => {
          balloonContainer.style.display = "none";
          document.body.style.overflow = "auto";
          text.remove();
          afterBalloonComplete();
        }, 1500);
      }, 4000);
    }
  }, 400);
}

// ===== MEMORY & GIFTS =====
const memories = [
  { img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=800&fit=crop", text: "This day was absolutely magical! ✨" },
  { img: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&h=800&fit=crop", text: "The best party with the best people! 🎉" },
  { img: "https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=1200&h=800&fit=crop", text: "Watching sunsets and making memories 🌅" },
  { img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop", text: "Every adventure is better with you! 🌟" },
];

const gifts = [
  { icon: "💖", title: "Endless Love", description: "A heart full of love and appreciation for you! 💖" },
  { icon: "✨", title: "Magical Moments", description: "Every moment with you is pure magic! ✨" },
  { icon: "⭐", title: "You're a Star", description: "You shine brighter than all the stars! ⭐" },
  { icon: "🎵", title: "Sweet Melody", description: "Your laughter is my favorite song! 🎵" },
  { icon: "📷", title: "Beautiful Memories", description: "Creating unforgettable memories together! 📷" },
  { icon: "🎁", title: "Special Surprise", description: "You deserve all the happiness in the world! 🎁" },
];

let currentPage = 1;
let openedGifts = [true, false, false, false, false, false];

function showPage(pageNum) {
  document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
  const targetPage = document.getElementById("page" + pageNum);
  if (targetPage) {
    targetPage.classList.add("active");
    currentPage = pageNum;
    window.scrollTo(0, 0);
    
    // Play Tum Ho Toh when memory page (page2) is shown
    // Stop quizMusic and start memoryMusic - memoryMusic will continue until finalMusic starts
    if (pageNum === 2) {
      const memoryMusic = document.getElementById('memoryMusic');
      const quizMusic = document.getElementById('quizMusic');
      
      // Stop quizMusic when memoryMusic starts
      if (quizMusic) {
        quizMusic.pause();
        quizMusic.currentTime = 0;
      }
      
      // Play memory music - it will continue until finalMusic starts
      if (memoryMusic) {
        memoryMusic.play().catch(() => {
          document.body.addEventListener("click", () => memoryMusic.play(), { once: true });
        });
        
        // Set up event listener for when memoryMusic ends - immediately start finalMusic
        memoryMusic.addEventListener('ended', function() {
          const finalMusic = document.getElementById('finalMusic');
          if (finalMusic && sectionPage3 && sectionPage3.classList.contains('active')) {
            finalMusic.play().catch(() => {
              document.body.addEventListener("click", () => finalMusic.play(), { once: true });
            });
          }
        }, { once: false });
      }
    }
    
    // Don't stop memoryMusic when leaving page2 - let it continue until final section
    if (pageNum === 3) {
      initializeGifts();
      // memoryMusic continues playing - will stop when finalMusic starts in final section
    }
  }
}

function initializeGifts() {
  const giftCards = document.querySelectorAll(".gift-card");
  giftCards.forEach((card, index) => {
    // Remove any existing listeners to avoid duplicates
    const newCard = card.cloneNode(true);
    card.parentNode.replaceChild(newCard, card);
    newCard.addEventListener("click", () => unwrapGift(index));
  });
}

function unwrapGift(index) {
  if (openedGifts[index]) {
    showUnwrapAnimation(index);
    return;
  }
  showUnwrapAnimation(index);
  setTimeout(() => {
    openedGifts[index] = true;
    const card = document.querySelector(`[data-gift="${index}"]`);
    if (card) {
      card.classList.add("opened");
      const iconEl = card.querySelector(".gift-icon");
      const titleEl = card.querySelector(".gift-title");
      const descEl = card.querySelector(".gift-description");
      if (iconEl) iconEl.textContent = gifts[index].icon;
      if (titleEl) titleEl.textContent = gifts[index].title;
      if (descEl) descEl.textContent = gifts[index].description;
    }
    checkAllGiftsOpened();
  }, 2000);
}

// Fixed gift unwrap animation
function showUnwrapAnimation(index) {
  const animation = document.getElementById("unwrapAnimation");
  const icon = document.getElementById("unwrapIcon");
  const text = document.getElementById("unwrapText");

  if (!animation || !icon || !text) return;

  icon.textContent = gifts[index].icon;
  text.textContent = gifts[index].title;

  // Reset and show animation
  animation.style.display = "flex";
  animation.style.opacity = "1";
  animation.classList.add("active");
  document.body.style.overflow = "hidden";
  
  createConfettiUnwrap();

  // Auto close after showing
  setTimeout(() => {
    animation.style.opacity = "0";
    animation.style.transition = "opacity 0.8s ease-out";
    setTimeout(() => {
      animation.classList.remove("active");
      animation.style.display = "none";
      animation.style.opacity = "1";
      animation.style.transition = "";
      document.body.style.overflow = "auto";
    }, 800);
  }, 2000);
}

function createConfettiUnwrap() {
  const animation = document.getElementById("unwrapAnimation");
  if (!animation) return;
  
  const colors = ["#ff6b9d", "#feca57", "#48dbfb", "#ff9ff3", "#54a0ff"];
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.top = Math.random() * 100 + "%";
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = Math.random() * 0.5 + "s";
    animation.appendChild(confetti);
    setTimeout(() => {
      if (confetti.parentNode) confetti.remove();
    }, 2000);
  }
}

function checkAllGiftsOpened() {
  const allOpened = openedGifts.every((gift) => gift === true);
  const submitBtn = document.getElementById("submitBtn");
  if (!submitBtn) return;
  
  if (allOpened) {
    const clone = submitBtn.cloneNode(true);
    submitBtn.parentNode.replaceChild(clone, submitBtn);
    clone.disabled = false;
    clone.addEventListener("click", () => {
      showPage(4);
      setTimeout(() => { transitionToSection(); }, 5000);
    }, { once: true });
  }
}

function openOverlay(index) {
  const overlay = document.getElementById("overlay");
  const overlayImg = document.getElementById("overlayImg");
  const overlayText = document.getElementById("overlayText");
  
  if (!overlay || !overlayImg || !overlayText) return;
  
  overlayImg.src = memories[index].img;
  overlayText.textContent = memories[index].text;
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
  setTimeout(() => { closeOverlay(); }, 4000);
}

function closeOverlay() {
  const overlay = document.getElementById("overlay");
  if (overlay) {
    overlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

function goToNextPage() { 
  showPage(3); 
}

window.openOverlay = openOverlay;
window.closeOverlay = closeOverlay;
window.goToNextPage = goToNextPage;

document.addEventListener("keydown", (e) => { 
  if (e.key === "Escape") closeOverlay(); 
});

// ===== TRANSITION TO FINAL SECTION =====
function transitionToSection() {
  const balloonSection = document.getElementById("balloonSection");
  if (balloonSection) { 
    balloonSection.style.display = "none"; 
  }
  
  // Stop all previous music from balloon section (but memoryMusic continues)
  const birthdayMusic = document.getElementById("birthdayMusic");
  if (birthdayMusic) {
    birthdayMusic.pause();
    birthdayMusic.currentTime = 0;
  }
  // Note: memoryMusic continues playing through final section
  
  const sectionContainer = document.getElementById("sectionContainer");
  if (sectionContainer) { 
    sectionContainer.style.display = "block"; 
  }
  document.body.style.background = "linear-gradient(135deg, #f5d7e3 0%, #e8b5d8 50%, #d4a5e8 100%)";
  document.body.style.fontFamily = "Georgia, serif";
  document.body.style.overflow = "auto";
  document.body.style.height = "auto";
  window.scrollTo(0, 0);
  initializeSection();
}

// ===== FINAL SECTION JS =====
let sectionPage3; // Declare globally to access in showPage function

function initializeSection() {
  let sectionAutoRotate = true;
  let sectionCurrentRotation = 0;

  const sectionMagicBtn = document.getElementById('sectionMagicBtn');
  const sectionMagicMessage = document.getElementById('sectionMagicMessage');
  const sectionNextBtn = document.getElementById('sectionNextBtn');
  const sectionPage1 = document.getElementById('sectionPage1');
  const sectionPage2 = document.getElementById('sectionPage2');
  sectionPage3 = document.getElementById('sectionPage3'); // Set global variable
  const sectionPhotoCircle = document.getElementById('sectionPhotoCircle');
  const sectionPhotoModal = document.getElementById('sectionPhotoModal');
  const sectionCloseModal = document.getElementById('sectionCloseModal');
  const sectionFinalPageBtn = document.getElementById('sectionFinalPageBtn');

  function createSectionParticles() {
    const particles = document.getElementById('sectionParticles');
    if (!particles) return;
    particles.innerHTML = '';
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'section-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (Math.random() * 5 + 5) + 's';
      particles.appendChild(particle);
    }
  }

  function createSectionSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'section-sparkle';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    document.body.appendChild(sparkle);
    setTimeout(() => {
      if (sparkle.parentNode) sparkle.remove();
    }, 1000);
  }

  if (sectionMagicBtn) {
    sectionMagicBtn.addEventListener('click', function(e) {
      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          const x = e.clientX + (Math.random() - 0.5) * 200;
          const y = e.clientY + (Math.random() - 0.5) * 200;
          createSectionSparkle(x, y);
        }, i * 50);
      }
      if (sectionMagicMessage) {
        sectionMagicMessage.classList.add('show');
        setTimeout(() => {
          sectionMagicMessage.classList.remove('show');
          sectionMagicMessage.classList.add('hide');
          setTimeout(() => {
            sectionMagicMessage.classList.remove('hide');
            if (sectionNextBtn) sectionNextBtn.style.display = 'block';
            if (sectionMagicBtn) sectionMagicBtn.style.display = 'none';
          }, 800);
        }, 3000);
      }
    });
  }

  if (sectionNextBtn) {
    sectionNextBtn.addEventListener('click', function() {
      if (sectionPage1) sectionPage1.style.display = 'none';
      if (sectionPage2) sectionPage2.classList.add('active');
      createSectionParticles();
      initSectionPhotoCircle();
      startSectionAutoRotation();
      // memoryMusic continues playing from previous section
    });
  }

  function initSectionPhotoCircle() {
    const cards = document.querySelectorAll('.section-photo-card');
    if (!cards || cards.length === 0) return;
    
    const angleStep = (Math.PI * 2) / cards.length;
    cards.forEach((card, index) => {
      const angle = angleStep * index;
      updateSectionCardPosition(card, angle);
      
      // Remove existing listeners to avoid duplicates
      const newCard = card.cloneNode(true);
      card.parentNode.replaceChild(newCard, card);
      
      newCard.addEventListener('click', function() {
        sectionAutoRotate = false;
        showSectionPhotoModal(newCard);
      });
    });
  }

  function updateSectionCardPosition(card, angle) {
    const radius = 400;
    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius;
    const rotY = -angle * (180 / Math.PI);
    card.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${rotY}deg)`;
  }

  function startSectionAutoRotation() {
    const rotationInterval = setInterval(() => {
      if (sectionAutoRotate && sectionPage2 && sectionPage2.classList.contains('active')) {
        sectionCurrentRotation += 0.5;
        if (sectionPhotoCircle) {
          sectionPhotoCircle.style.transform = `rotateY(${sectionCurrentRotation}deg)`;
        }
      }
    }, 30);
  }

  // Fixed photo modal function to show text properly
  function showSectionPhotoModal(card) {
    const imgContent = card.querySelector('.section-photo-img');
    const captionEl = card.querySelector('.section-photo-caption');
    
    if (!imgContent || !captionEl) return;
    
    const imgHTML = imgContent.innerHTML.trim();
    const captionText = captionEl.innerText.trim();

    const modal = document.getElementById('sectionPhotoModal');
    const modalPhoto = document.getElementById('sectionModalPhotoImg');
    const modalCaption = document.getElementById('sectionModalCaption');
    const modalText = document.querySelector('.section-modal-text');

    if (!modal || !modalPhoto || !modalCaption || !modalText) return;

    // Set image content
    modalPhoto.innerHTML = imgHTML;

    // Set caption
    modalCaption.innerHTML = captionText;

    // Set message text with proper formatting
    modalText.innerHTML = `
      <h2>${captionText}</h2>
      <p>Every picture tells your wonderful story 📸✨</p>
    `;

    // Activate the modal
    modal.classList.add('active');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Scroll to top of modal
    modal.scrollTop = 0;
  }

  // Fixed close modal handlers
  if (sectionCloseModal) {
    sectionCloseModal.addEventListener("click", function () {
      const modal = document.getElementById('sectionPhotoModal');
      if (modal) {
        modal.classList.remove("active");
        modal.style.display = "none";
        document.body.style.overflow = "auto";
      }
      sectionAutoRotate = true;
    });
  }

  if (sectionPhotoModal) {
    sectionPhotoModal.addEventListener('click', function(e) {
      if (e.target === sectionPhotoModal) {
        sectionPhotoModal.classList.remove('active');
        sectionPhotoModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        sectionAutoRotate = true;
      }
    });
  }

  // Mouse control for rotation
  let isDragging = false;
  let previousMouseX = 0;

  document.addEventListener('mousedown', function(e) {
    if (sectionPage2 && sectionPage2.classList.contains('active') && sectionPhotoModal && !sectionPhotoModal.classList.contains('active')) {
      isDragging = true;
      sectionAutoRotate = false;
      previousMouseX = e.clientX;
    }
  });
  
  document.addEventListener('mousemove', function(e) {
    if (isDragging && sectionPhotoCircle) {
      const deltaX = e.clientX - previousMouseX;
      sectionCurrentRotation += deltaX * 0.5;
      sectionPhotoCircle.style.transform = `rotateY(${sectionCurrentRotation}deg)`;
      previousMouseX = e.clientX;
    }
  });
  
  document.addEventListener('mouseup', function() {
    if (isDragging) {
      isDragging = false;
      setTimeout(() => { 
        sectionAutoRotate = true; 
      }, 1000);
    }
  });

  // Touch support
  let touchStartX = 0;
  document.addEventListener('touchstart', function(e) {
    if (sectionPage2 && sectionPage2.classList.contains('active') && sectionPhotoModal && !sectionPhotoModal.classList.contains('active')) {
      sectionAutoRotate = false;
      touchStartX = e.touches[0].clientX;
    }
  });
  
  document.addEventListener('touchmove', function(e) {
    if (sectionPage2 && sectionPage2.classList.contains('active') && sectionPhotoModal && !sectionPhotoModal.classList.contains('active') && sectionPhotoCircle) {
      const deltaX = e.touches[0].clientX - touchStartX;
      sectionCurrentRotation += deltaX * 0.3;
      sectionPhotoCircle.style.transform = `rotateY(${sectionCurrentRotation}deg)`;
      touchStartX = e.touches[0].clientX;
    }
  });
  
  document.addEventListener('touchend', function() {
    setTimeout(() => { 
      sectionAutoRotate = true; 
    }, 1000);
  });

  // UPDATED: Final page button - Show final page, Qaafiraana will auto-play when Tum Ho Toh ends
  if (sectionFinalPageBtn) {
    sectionFinalPageBtn.addEventListener('click', function() {
      if (sectionPage2) sectionPage2.style.display = 'none';
      if (sectionPage3) {
        sectionPage3.classList.add('active');
        
        // Set up listener for when memoryMusic ends - immediately play finalMusic
        const memoryMusic = document.getElementById('memoryMusic');
        const finalMusic = document.getElementById('finalMusic');
        
        if (memoryMusic && finalMusic) {
          // Remove any existing ended listeners to avoid duplicates
          const newMemoryMusic = memoryMusic.cloneNode();
          newMemoryMusic.src = memoryMusic.src;
          newMemoryMusic.loop = memoryMusic.loop;
          memoryMusic.parentNode.replaceChild(newMemoryMusic, memoryMusic);
          
          // If memoryMusic is currently playing, wait for it to end
          // If it has already ended or is not playing, start finalMusic immediately
          if (newMemoryMusic.paused || newMemoryMusic.ended) {
            newMemoryMusic.pause();
            newMemoryMusic.currentTime = 0;
            // Start finalMusic immediately
            finalMusic.play().catch(() => {
              document.body.addEventListener("click", () => finalMusic.play(), { once: true });
            });
          } else {
            // Set up event listener for when memoryMusic ends - immediately start finalMusic
            newMemoryMusic.addEventListener('ended', function() {
              finalMusic.play().catch(() => {
                document.body.addEventListener("click", () => finalMusic.play(), { once: true });
              });
            }, { once: true });
          }
        }
        
        createSectionConfetti();
      }
    });
  }

  function createSectionConfetti() {
    const colors = ['#ff6b9d', '#c471f5', '#12c2e9', '#ffd700', '#f5576c'];
    for (let i = 0; i < 100; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.className = 'section-confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `particleFloat ${Math.random() * 3 + 3}s linear forwards`;
        if (sectionPage3) {
          sectionPage3.appendChild(confetti);
        }
        setTimeout(() => {
          if (confetti.parentNode) confetti.remove();
        }, 6000);
      }, i * 30);
    }
  }

  // Gift click effects in final section
  document.querySelectorAll('.section-gift').forEach(gift => {
    gift.addEventListener('click', function(e) {
      for (let i = 0; i < 15; i++) {
        setTimeout(() => {
          const x = e.clientX + (Math.random() - 0.5) * 150;
          const y = e.clientY + (Math.random() - 0.5) * 150;
          createSectionSparkle(x, y);
        }, i * 30);
      }
    });
  });
}

// audio test elements (optional players)
// Keep these but guard against missing elements
const audio_1 = document.getElementById('myAudio-1');
if (audio_1) audio_1.volume = 1.0;

const audio_2 = document.getElementById('myAudio-2');
if (audio_2) audio_2.volume = 1.0;

const audio_3 = document.getElementById('myAudio-3');
if (audio_3) audio_3.volume = 1.0;

const audio_4 = document.getElementById('myAudio-4');
if (audio_4) audio_4.volume = 1.0;
