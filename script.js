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

  // 2. Interactive 10-Question 5-Choice Quiz Handler (runs on quiz.html)
  const quizForm = document.getElementById('network-quiz');
  if (!quizForm) {
    return;
  }

  const answerKey = {
    q1: {
      correct: 'b',
      explanation:
        'ถูกต้อง! LAN (Local Area Network) เป็นเครือข่ายเฉพาะที่ เช่น ภายในบ้าน ห้องปฏิบัติการ หรืออาคารสำนักงานขนาดเล็ก',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ข. LAN (Local Area Network) ซึ่งเป็นเครือข่ายเฉพาะที่ภายในบ้านหรือสำนักงาน'
    },
    q2: {
      correct: 'c',
      explanation:
        'ถูกต้อง! Star Topology เชื่อมต่อทุกเครื่องเข้ากับอุปกรณ์ศูนย์กลาง (Switch/Hub) ทำให้หากสายของเครื่องใดขาดจะไม่กระทบเครื่องอื่น',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. Star Topology เพราะทุกเครื่องเชื่อมตรงกับอุปกรณ์ศูนย์กลางจึงแยกปัญหาได้ง่าย'
    },
    q3: {
      correct: 'e',
      explanation:
        'ถูกต้อง! Protocol (โปรโตคอล) คือกฎเกณฑ์และข้อตกลงมาตรฐานที่ใช้ควบคุมรูปแบบและลำดับการรับส่งข้อมูล',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ จ. Protocol (โปรโตคอล) ซึ่งเป็นข้อตกลงมาตรฐานในการสื่อสารข้อมูล'
    },
    q4: {
      correct: 'c',
      explanation:
        'ถูกต้อง! Router ทำงานในระดับ Layer 3 (Network Layer) โดยใช้ IP Address เพื่อเลือกเส้นทางส่ง Packet ข้ามเครือข่าย',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. Layer 3 — Network Layer ซึ่งเป็นชั้นที่จัดการ IP Address และ Routing'
    },
    q5: {
      correct: 'b',
      explanation:
        'ถูกต้อง! หน่วยข้อมูล (PDU) ในชั้น Data Link Layer (Layer 2) เรียกว่า Frame (ส่วน Layer 1 = Bits, Layer 3 = Packet, Layer 4 = Segment)',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ข. Frame ซึ่งเป็นหน่วยข้อมูลของ Layer 2 (Data Link Layer)'
    },
    q6: {
      correct: 'c',
      explanation:
        'ถูกต้อง! Switch ทำงานที่ Layer 2 โดยเรียนรู้และอ่านค่า MAC Address เพื่อส่งข้อมูลไปยังพอร์ตปลายทางโดยตรง',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. Switch ซึ่งอ่าน MAC Address เพื่อส่งข้อมูลตรงพอร์ต ลดการชนกันของข้อมูลใน LAN'
    },
    q7: {
      correct: 'd',
      explanation:
        'ถูกต้อง! IPv6 มีขนาด 128 บิต ทำให้มีจำนวนหมายเลข IP มหาศาลเพื่อแก้ปัญหาหมายเลข IPv4 (32 บิต) ที่ไม่เพียงพอ',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ง. 128 บิต — แก้ปัญหาหมายเลข IPv4 ขาดแคลนไม่เพียงพอ'
    },
    q8: {
      correct: 'c',
      explanation:
        'ถูกต้อง! DNS (Domain Name System) ใช้พอร์ตมาตรฐาน 53 ทำหน้าที่แปลงชื่อโดเมนให้เป็นหมายเลข IP Address',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. DNS — พอร์ต 53 ซึ่งทำหน้าที่แปลงชื่อโดเมนเป็นหมายเลข IP'
    },
    q9: {
      correct: 'a',
      explanation:
        'ถูกต้อง! TCP เป็นแบบ Connection-oriented (3-Way Handshake) ที่ตรวจสอบความครบถ้วนของข้อมูล ส่วน UDP เร็วกว่าและไม่ส่งซ้ำ',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ก. TCP ตรวจสอบความครบถ้วนแบบ Connection-oriented ส่วน UDP เร็วกว่าแต่ไม่รับประกันการส่งซ้ำ'
    },
    q10: {
      correct: 'c',
      explanation:
        'ถูกต้อง! Confidentiality (ความลับของข้อมูล) มุ่งป้องกันไม่ให้ผู้ที่ไม่มีสิทธิ์เปิดอ่านข้อมูล เช่น การเข้ารหัสและการใช้ HTTPS',
      wrong:
        'ยังไม่ถูกต้อง — คำตอบที่ถูกคือ ค. Confidentiality (ความลับของข้อมูล)'
    }
  };

  const questionNames = Object.keys(answerKey);
  const progressBadge = document.getElementById('quiz-progress');
  const resetBtn = document.getElementById('quiz-reset');
  const summaryBox = document.getElementById('quiz-summary');

  const updateProgress = () => {
    if (!progressBadge) return;
    let answered = 0;
    questionNames.forEach((qName) => {
      if (quizForm.querySelector(`input[name="${qName}"]:checked`)) {
        answered += 1;
      }
    });
    progressBadge.textContent = `ตอบแล้ว ${answered} / ${questionNames.length} ข้อ`;
  };

  quizForm.addEventListener('change', updateProgress);
  updateProgress();

  quizForm.addEventListener('submit', (event) => {
    event.preventDefault();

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
      const percent = Math.round((score / total) * 100);
      const titleEl = summaryBox.querySelector('h3');
      const descEl = summaryBox.querySelector('p');

      summaryBox.classList.add('is-visible');
      if (titleEl) {
        titleEl.textContent = `ผลคะแนนของคุณ: ${score} / ${total} คะแนน (${percent}%)`;
      }
      if (descEl) {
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

      summaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      quizForm.reset();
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
});
