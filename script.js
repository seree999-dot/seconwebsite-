/* ==========================================================================
   Computer Network Learning Website — Interactive Script (script.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.textContent = isOpen ? 'ปิดเมนู' : 'เมนู';
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.textContent = 'เมนู';
        }
      });
    });
  }

  // 2. Interactive Quiz Handler (runs only on security.html)
  const quizForm = document.getElementById('network-quiz');
  if (!quizForm) {
    return;
  }

  const answerKey = {
    q1: {
      correct: 'b',
      explanation:
        'ถูกต้อง! LAN (Local Area Network) เป็นเครือข่ายเฉพาะที่ เช่น ภายในบ้าน อาคารสำนักงาน หรือห้องปฏิบัติการคอมพิวเตอร์',
      wrong:
        'ยังไม่ถูกต้อง — เครือข่ายภายในบ้านหรือสำนักงานขนาดเล็กคือ LAN (Local Area Network)'
    },
    q2: {
      correct: 'c',
      explanation:
        'ถูกต้อง! โทโพโลยีแบบ Star ใช้ Switch หรือ Hub เป็นจุดศูนย์กลาง หากสายของเครื่องใดขาดจะไม่กระทบกับเครื่องอื่น',
      wrong:
        'ยังไม่ถูกต้อง — โทโพโลยีที่เชื่อมต่อทุกเครื่องเข้ากับอุปกรณ์ศูนย์กลางและดูแลง่ายคือแบบ Star'
    },
    q3: {
      correct: 'b',
      explanation:
        'ถูกต้อง! Router ทำงานในระดับ Layer 3 (Network Layer) โดยใช้ IP Address เพื่อหาเส้นทางส่ง Packet ข้ามเครือข่าย',
      wrong:
        'ยังไม่ถูกต้อง — Router ทำงานใน Layer 3 (Network Layer) เพื่อทำ Routing ด้วย IP Address'
    },
    q4: {
      correct: 'c',
      explanation:
        'ถูกต้อง! โปรโตคอล HTTPS ใช้พอร์ตมาตรฐาน 443 และเข้ารหัสข้อมูลด้วย TLS/SSL เพื่อความปลอดภัยในการรับส่งข้อมูลเว็บ',
      wrong:
        'ยังไม่ถูกต้อง — พอร์ตมาตรฐานของ HTTPS คือ 443 (ส่วน 80 คือ HTTP และ 22 คือ SSH)'
    },
    q5: {
      correct: 'a',
      explanation:
        'ถูกต้อง! Confidentiality (ความลับ) มุ่งเน้นการป้องกันไม่ให้ผู้ที่ไม่มีสิทธิ์เข้าถึงข้อมูล เช่น การเข้ารหัสและการยืนยันตัวตน',
      wrong:
        'ยังไม่ถูกต้อง — การรักษาความลับของข้อมูลไม่ให้ผู้ไม่มีสิทธิ์เปิดอ่านได้คือ Confidentiality (ความลับ)'
    }
  };

  const resetBtn = document.getElementById('quiz-reset');
  const summaryBox = document.getElementById('quiz-summary');

  quizForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const questionNames = Object.keys(answerKey);
    let score = 0;
    let answeredCount = 0;

    questionNames.forEach((qName) => {
      const selected = quizForm.querySelector(`input[name="${qName}"]:checked`);
      const feedbackEl = document.getElementById(`feedback-${qName}`);
      const rule = answerKey[qName];

      if (!feedbackEl) return;

      feedbackEl.classList.remove('correct', 'incorrect');
      feedbackEl.classList.add('is-visible');

      if (!selected) {
        feedbackEl.classList.add('incorrect');
        feedbackEl.textContent = 'กรุณาเลือกคำตอบสำหรับข้อนี้ก่อนตรวจผล';
        return;
      }

      answeredCount += 1;
      if (selected.value === rule.correct) {
        score += 1;
        feedbackEl.classList.add('correct');
        feedbackEl.textContent = rule.explanation;
      } else {
        feedbackEl.classList.add('incorrect');
        feedbackEl.textContent = rule.wrong;
      }
    });

    if (summaryBox) {
      const total = questionNames.length;
      const titleEl = summaryBox.querySelector('h3');
      const descEl = summaryBox.querySelector('p');

      summaryBox.classList.add('is-visible');
      if (titleEl) {
        titleEl.textContent = `ผลคะแนนของคุณ: ${score} / ${total} คะแนน`;
      }
      if (descEl) {
        if (answeredCount < total) {
          descEl.textContent = `คุณตอบไปแล้ว ${answeredCount} จาก ${total} ข้อ ลองตอบให้ครบทุกข้อเพื่อวัดความเข้าใจทั้งหมด`;
        } else if (score === total) {
          descEl.textContent = 'ยอดเยี่ยม! คุณเข้าใจพื้นฐานเครือข่ายคอมพิวเตอร์ OSI Model โปรโตคอล และความปลอดภัยเป็นอย่างดี';
        } else if (score >= 3) {
          descEl.textContent = 'ดีมาก! มีพื้นฐานชัดเจน ลองทบทวนข้อที่ยังตอบไม่ถูกจากคำอธิบายด้านบนเพิ่มเติม';
        } else {
          descEl.textContent = 'เริ่มต้นได้ดี! แนะนำให้ลองกลับไปทบทวนหน้าหลัก แบบจำลอง OSI และหน้าอุปกรณ์และโปรโตคอลอีกครั้ง';
        }
      }

      summaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      quizForm.reset();
      Object.keys(answerKey).forEach((qName) => {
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
});
