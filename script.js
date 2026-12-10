/* ==========================================================================
   Computer Network Learning Website — Interactive Script (script.js)
   Day/Night Theme Toggle + TH/EN Language Switcher + 10-Question Quiz
   ========================================================================== */

(() => {
  const savedTheme = localStorage.getItem('netlearn-theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const THEME_KEY = 'netlearn-theme';
  const LANG_KEY = 'netlearn-lang';

  let currentTheme =
    localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  let currentLang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'th';

  const themeBtn = document.getElementById('theme-toggle');
  const langBtn = document.getElementById('lang-toggle');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  const originalTitleTh = document.title;
  const titleEn = document.body.getAttribute('data-title-en') || originalTitleTh;

  // Cache original Thai HTML for every translatable element
  const translatableEls = Array.from(document.querySelectorAll('[data-en]'));
  translatableEls.forEach((el) => {
    el.dataset.th = el.innerHTML;
  });

  const updateNavToggleLabel = () => {
    if (!navToggle || !navLinks) return;
    const isOpen = navLinks.classList.contains('open');
    if (currentLang === 'en') {
      navToggle.textContent = isOpen ? 'Close' : 'Menu';
    } else {
      navToggle.textContent = isOpen ? 'ปิดเมนู' : 'เมนู';
    }
  };

  const updateThemeButton = () => {
    if (!themeBtn) return;
    if (currentTheme === 'dark') {
      themeBtn.textContent = currentLang === 'en' ? '☀️ Day' : '☀️ กลางวัน';
      themeBtn.setAttribute(
        'aria-label',
        currentLang === 'en' ? 'Switch to Day mode' : 'สลับเป็นโหมดกลางวัน'
      );
      themeBtn.setAttribute('aria-pressed', 'true');
    } else {
      themeBtn.textContent = currentLang === 'en' ? '🌙 Night' : '🌙 กลางคืน';
      themeBtn.setAttribute(
        'aria-label',
        currentLang === 'en' ? 'Switch to Night mode' : 'สลับเป็นโหมดกลางคืน'
      );
      themeBtn.setAttribute('aria-pressed', 'false');
    }
  };

  const updateLangButton = () => {
    if (!langBtn) return;
    if (currentLang === 'en') {
      langBtn.textContent = '🌐 TH';
      langBtn.setAttribute('aria-label', 'สลับเป็นภาษาไทย');
    } else {
      langBtn.textContent = '🌐 EN';
      langBtn.setAttribute('aria-label', 'Switch to English');
    }
  };

  const applyTheme = (theme) => {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    if (currentTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem(THEME_KEY, currentTheme);
    updateThemeButton();
  };

  let refreshQuizUI = null;

  const applyLanguage = (lang) => {
    currentLang = lang === 'en' ? 'en' : 'th';
    document.documentElement.lang = currentLang;
    document.title = currentLang === 'en' ? titleEn : originalTitleTh;

    translatableEls.forEach((el) => {
      el.innerHTML = currentLang === 'en' ? el.dataset.en : el.dataset.th;
    });

    localStorage.setItem(LANG_KEY, currentLang);
    updateLangButton();
    updateThemeButton();
    updateNavToggleLabel();

    if (typeof refreshQuizUI === 'function') {
      refreshQuizUI();
    }

    window.dispatchEvent(
      new CustomEvent('netlearn:langchange', { detail: { lang: currentLang } })
    );
  };

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'th' : 'en');
    });
  }

  // Mobile Navigation Toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      updateNavToggleLabel();
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
          updateNavToggleLabel();
        }
      });
    });
  }

  // Interactive 10-Question 5-Choice Quiz Handler (runs on quiz.html)
  const quizForm = document.getElementById('network-quiz');
  if (quizForm) {
    const answerKey = {
      q1: {
        correct: 'b',
        th: {
          ok: 'ถูกต้อง! LAN (Local Area Network) เป็นเครือข่ายเฉพาะที่ เช่น ภายในบ้าน ห้องปฏิบัติการ หรืออาคารสำนักงานขนาดเล็ก',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ข. LAN (Local Area Network) ซึ่งเป็นเครือข่ายเฉพาะที่ภายในบ้านหรือสำนักงาน'
        },
        en: {
          ok: 'Correct! A LAN (Local Area Network) connects devices within a small local area such as a home, lab, or office building.',
          no: 'Incorrect — The right answer is B. LAN (Local Area Network), used inside homes or office buildings.'
        }
      },
      q2: {
        correct: 'c',
        th: {
          ok: 'ถูกต้อง! Star Topology เชื่อมต่อทุกเครื่องเข้ากับอุปกรณ์ศูนย์กลาง (Switch/Hub) ทำให้หากสายของเครื่องใดขาดจะไม่กระทบเครื่องอื่น',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. Star Topology เพราะทุกเครื่องเชื่อมตรงกับอุปกรณ์ศูนย์กลางจึงแยกปัญหาได้ง่าย'
        },
        en: {
          ok: 'Correct! Star Topology connects every device to a central switch/hub, so one broken cable does not bring down other devices.',
          no: 'Incorrect — The right answer is C. Star Topology, where every node links directly to a central device.'
        }
      },
      q3: {
        correct: 'e',
        th: {
          ok: 'ถูกต้อง! Protocol (โปรโตคอล) คือกฎเกณฑ์และข้อตกลงมาตรฐานที่ใช้ควบคุมรูปแบบและลำดับการรับส่งข้อมูล',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ จ. Protocol (โปรโตคอล) ซึ่งเป็นข้อตกลงมาตรฐานในการสื่อสารข้อมูล'
        },
        en: {
          ok: 'Correct! A Protocol is the standard set of rules governing the format and order of data communication.',
          no: 'Incorrect — The right answer is E. Protocol, the standard rules for communication.'
        }
      },
      q4: {
        correct: 'c',
        th: {
          ok: 'ถูกต้อง! Router ทำงานในระดับ Layer 3 (Network Layer) โดยใช้ IP Address เพื่อเลือกเส้นทางส่ง Packet ข้ามเครือข่าย',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. Layer 3 — Network Layer ซึ่งเป็นชั้นที่จัดการ IP Address และ Routing'
        },
        en: {
          ok: 'Correct! Routers operate at Layer 3 (Network Layer), using IP addresses to route packets between networks.',
          no: 'Incorrect — The right answer is C. Layer 3 — Network Layer, which handles IP addressing and routing.'
        }
      },
      q5: {
        correct: 'b',
        th: {
          ok: 'ถูกต้อง! หน่วยข้อมูล (PDU) ในชั้น Data Link Layer (Layer 2) เรียกว่า Frame (Layer 1 = Bits, Layer 3 = Packet, Layer 4 = Segment)',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ข. Frame ซึ่งเป็นหน่วยข้อมูลของ Layer 2 (Data Link Layer)'
        },
        en: {
          ok: 'Correct! The PDU at Layer 2 (Data Link Layer) is called a Frame (L1 = Bits, L3 = Packet, L4 = Segment).',
          no: 'Incorrect — The right answer is B. Frame, the PDU of the Data Link Layer (Layer 2).'
        }
      },
      q6: {
        correct: 'c',
        th: {
          ok: 'ถูกต้อง! Switch ทำงานที่ Layer 2 โดยเรียนรู้และอ่านค่า MAC Address เพื่อส่งข้อมูลไปยังพอร์ตปลายทางโดยตรง',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. Switch ซึ่งอ่าน MAC Address เพื่อส่งข้อมูลตรงพอร์ต ลดการชนกันของข้อมูลใน LAN'
        },
        en: {
          ok: 'Correct! A Switch operates at Layer 2 and forwards frames directly to the destination port using MAC addresses.',
          no: 'Incorrect — The right answer is C. Switch, which uses MAC addresses to forward traffic accurately in a LAN.'
        }
      },
      q7: {
        correct: 'd',
        th: {
          ok: 'ถูกต้อง! IPv6 มีขนาด 128 บิต ทำให้มีจำนวนหมายเลข IP มหาศาลเพื่อแก้ปัญหาหมายเลข IPv4 (32 บิต) ที่ไม่เพียงพอ',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ง. 128 บิต — แก้ปัญหาหมายเลข IPv4 ขาดแคลนไม่เพียงพอ'
        },
        en: {
          ok: 'Correct! IPv6 uses 128-bit addresses to solve IPv4 (32-bit) address exhaustion.',
          no: 'Incorrect — The right answer is D. 128-bit — designed to solve IPv4 address exhaustion.'
        }
      },
      q8: {
        correct: 'c',
        th: {
          ok: 'ถูกต้อง! DNS (Domain Name System) ใช้พอร์ตมาตรฐาน 53 ทำหน้าที่แปลงชื่อโดเมนให้เป็นหมายเลข IP Address',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. DNS — พอร์ต 53 ซึ่งทำหน้าที่แปลงชื่อโดเมนเป็นหมายเลข IP'
        },
        en: {
          ok: 'Correct! DNS (Domain Name System) uses port 53 to translate domain names into IP addresses.',
          no: 'Incorrect — The right answer is C. DNS — Port 53, which resolves domain names to IP addresses.'
        }
      },
      q9: {
        correct: 'a',
        th: {
          ok: 'ถูกต้อง! TCP เป็นแบบ Connection-oriented (3-Way Handshake) ที่ตรวจสอบความครบถ้วนของข้อมูล ส่วน UDP เร็วกว่าและไม่ส่งซ้ำ',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ก. TCP ตรวจสอบความครบถ้วนแบบ Connection-oriented ส่วน UDP เร็วกว่าแต่ไม่รับประกันการส่งซ้ำ'
        },
        en: {
          ok: 'Correct! TCP is connection-oriented with reliable delivery, while UDP is faster and connectionless without retransmission.',
          no: 'Incorrect — The right answer is A. TCP ensures reliable ordered delivery, while UDP is faster without retransmission.'
        }
      },
      q10: {
        correct: 'c',
        th: {
          ok: 'ถูกต้อง! Confidentiality (ความลับของข้อมูล) มุ่งป้องกันไม่ให้ผู้ที่ไม่มีสิทธิ์เปิดอ่านข้อมูล เช่น การเข้ารหัสและการใช้ HTTPS',
          no: 'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. Confidentiality (ความลับของข้อมูล)'
        },
        en: {
          ok: 'Correct! Confidentiality protects sensitive data from unauthorized disclosure through encryption and HTTPS.',
          no: 'Incorrect — The right answer is C. Confidentiality.'
        }
      }
    };

    const questionNames = Object.keys(answerKey);
    const progressBadge = document.getElementById('quiz-progress');
    const resetBtn = document.getElementById('quiz-reset');
    const summaryBox = document.getElementById('quiz-summary');
    let hasSubmitted = false;

    const updateProgress = () => {
      if (!progressBadge) return;
      let answered = 0;
      questionNames.forEach((qName) => {
        if (quizForm.querySelector(`input[name="${qName}"]:checked`)) {
          answered += 1;
        }
      });
      progressBadge.textContent =
        currentLang === 'en'
          ? `Answered ${answered} / ${questionNames.length}`
          : `ตอบแล้ว ${answered} / ${questionNames.length} ข้อ`;
    };

    const renderResults = (shouldScroll) => {
      let score = 0;
      let answeredCount = 0;

      questionNames.forEach((qName) => {
        const selected = quizForm.querySelector(`input[name="${qName}"]:checked`);
        const feedbackEl = document.getElementById(`feedback-${qName}`);
        const rule = answerKey[qName];
        const msg = rule[currentLang];

        if (!feedbackEl) return;

        feedbackEl.classList.remove('correct', 'incorrect');
        feedbackEl.classList.add('is-visible');

        if (!selected) {
          feedbackEl.classList.add('incorrect');
          feedbackEl.textContent =
            currentLang === 'en'
              ? 'Please select an answer for this question first.'
              : 'กรุณาเลือกคำตอบสำหรับข้อนี้ก่อนตรวจผล';
          return;
        }

        answeredCount += 1;
        if (selected.value === rule.correct) {
          score += 1;
          feedbackEl.classList.add('correct');
          feedbackEl.textContent = msg.ok;
        } else {
          feedbackEl.classList.add('incorrect');
          feedbackEl.textContent = msg.no;
        }
      });

      if (summaryBox) {
        const total = questionNames.length;
        const percent = Math.round((score / total) * 100);
        const titleEl = summaryBox.querySelector('h3');
        const descEl = summaryBox.querySelector('p');

        summaryBox.classList.add('is-visible');
        if (titleEl) {
          titleEl.textContent =
            currentLang === 'en'
              ? `Your Score: ${score} / ${total} (${percent}%)`
              : `ผลคะแนนของคุณ: ${score} / ${total} คะแนน (${percent}%)`;
        }
        if (descEl) {
          if (currentLang === 'en') {
            if (answeredCount < total) {
              descEl.textContent = `You answered ${answeredCount} of ${total} questions. Complete all questions and submit again.`;
            } else if (score >= 9) {
              descEl.textContent = 'Excellent! You have a strong mastery of computer networking fundamentals.';
            } else if (score >= 7) {
              descEl.textContent = 'Great job! Review the explanations above for any missed questions.';
            } else if (score >= 5) {
              descEl.textContent = 'Good pass! Consider reviewing OSI layers, devices, and protocols to score even higher.';
            } else {
              descEl.textContent = 'Good start! Review the Home, OSI Model, and Devices & Protocols lessons, then try again.';
            }
          } else {
            if (answeredCount < total) {
              descEl.textContent = `คุณตอบไปแล้ว ${answeredCount} จาก ${total} ข้อ ลองตอบให้ครบทุกข้อแล้วกดตรวจคำตอบอีกครั้ง`;
            } else if (score >= 9) {
              descEl.textContent = 'ยอดเยี่ยมมาก! คุณมีความเข้าใจเรื่องเครือข่ายคอมพิวเตอร์ในระดับดีเยี่ยม';
            } else if (score >= 7) {
              descEl.textContent = 'ดีมาก! พื้นฐานแข็งแรง ลองทบทวนคำอธิบายในข้อที่พลาดอีกเล็กน้อย';
            } else if (score >= 5) {
              descEl.textContent = 'ผ่านเกณฑ์พื้นฐาน แนะนำให้ทบทวนหัวข้อ OSI Model และอุปกรณ์/โปรโตคอลเพิ่มเติม';
            } else {
              descEl.textContent = 'เริ่มต้นได้ดี! ลองกลับไปอ่านทบทวนหน้าหลัก แบบจำลอง OSI และหน้าอุปกรณ์ & โปรโตคอล แล้วมาทำใหม่อีกครั้ง';
            }
          }
        }

        if (shouldScroll) {
          summaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    };

    refreshQuizUI = () => {
      updateProgress();
      if (hasSubmitted) {
        renderResults(false);
      }
    };

    quizForm.addEventListener('change', updateProgress);

    quizForm.addEventListener('submit', (event) => {
      event.preventDefault();
      hasSubmitted = true;
      renderResults(true);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        quizForm.reset();
        hasSubmitted = false;
        updateProgress();
        questionNames.forEach((qName) => {
          const feedbackEl = document.getElementById(`feedback-${qName}`);
          if (feedbackEl) {
            feedbackEl.classList.remove('is-visible', 'correct', 'incorrect');
            feedbackEl.textContent = '';
          }
        });
        if (summaryBox) {
          summaryBox.classList.remove('is-visible');
        }
      });
    }
  }

  // Initialize theme and language on load
  applyTheme(currentTheme);
  applyLanguage(currentLang);
});
