/* ==========================================================================
   NetLearn TH — Website-Only Offline Q&A Chatbot (No API Key Required)
   Answers strictly from the Computer Network content on this website.
   ========================================================================== */

(function () {
  const KNOWLEDGE_BASE = [
    {
      id: 'network-def',
      keywords: [
        'เครือข่ายคอมพิวเตอร์คือ',
        'เครือข่ายคืออะไร',
        'computer network คือ',
        'what is computer network',
        'what is a computer network',
        'network definition',
        'ความหมายเครือข่าย',
        'เครือข่ายคอมพิวเตอร์'
      ],
      th: 'เครือข่ายคอมพิวเตอร์ (Computer Network) คือการเชื่อมต่อคอมพิวเตอร์และอุปกรณ์ตั้งแต่ 2 เครื่องขึ้นไปผ่านสื่อกลางส่งข้อมูล เพื่อแลกเปลี่ยนข้อมูล ใช้ทรัพยากรร่วมกัน (เช่น เครื่องพิมพ์ ฐานข้อมูล อินเทอร์เน็ต) และสื่อสารกันได้อย่างรวดเร็ว',
      en: 'A Computer Network connects two or more computers and devices via transmission media to exchange data, share resources (printers, databases, internet), and communicate efficiently.',
      url: 'index.html#fundamentals',
      sourceTh: 'อ่านเพิ่มเติม: หน้าหลัก — พื้นฐานเครือข่าย',
      sourceEn: 'Read more: Home — Network Fundamentals'
    },
    {
      id: 'components',
      keywords: [
        'องค์ประกอบ',
        '5 ประการ',
        'sender',
        'receiver',
        'transmission medium',
        'สื่อกลาง',
        'ผู้ส่ง',
        'ผู้รับ',
        'components',
        '5 components',
        'protocol คือ',
        'โปรโตคอลคือ'
      ],
      th: 'องค์ประกอบพื้นฐานของการสื่อสารข้อมูลมี 5 ประการ ได้แก่ 1) Sender (ผู้ส่งข้อมูล) 2) Receiver (ผู้รับข้อมูล) 3) Message (ข้อมูลข่าวสาร) 4) Transmission Medium (สื่อกลาง เช่น สาย UTP, Fiber Optic, Wi-Fi) และ 5) Protocol (กฎเกณฑ์มาตรฐาน เช่น TCP/IP, HTTP, DNS)',
      en: 'The 5 core components of data communication are: 1) Sender, 2) Receiver, 3) Message, 4) Transmission Medium (UTP, Fiber Optic, Wi-Fi, 5G), and 5) Protocol (standard communication rules like TCP/IP, HTTP, DNS).',
      url: 'index.html#fundamentals',
      sourceTh: 'อ่านเพิ่มเติม: องค์ประกอบ 5 ประการ',
      sourceEn: 'Read more: 5 Core Components'
    },
    {
      id: 'network-types',
      keywords: [
        'ประเภทเครือข่าย',
        'ประเภทของเครือข่าย',
        'pan',
        'lan',
        'man',
        'wan',
        'network types',
        'local area',
        'wide area',
        'personal area',
        'metropolitan area',
        'bluetooth'
      ],
      th: 'ประเภทเครือข่ายตามขนาดพื้นที่มี 4 แบบหลัก:\n• PAN (ไม่เกิน 10 ม.) — รอบตัว เช่น Bluetooth, NFC\n• LAN (10 ม.–1 กม.) — ในบ้าน ห้องเรียน สำนักงาน ความเร็วสูง (Ethernet, Wi-Fi)\n• MAN (1–50 กม.) — ระดับเมืองหรือวิทยาเขต (Fiber Optic)\n• WAN (>50 กม./ทั่วโลก) — ข้ามจังหวัด/ประเทศ เช่น อินเทอร์เน็ต',
      en: 'There are 4 main network types by area:\n• PAN (up to 10 m) — personal devices (Bluetooth, NFC)\n• LAN (10 m–1 km) — homes, labs, offices (Ethernet, Wi-Fi)\n• MAN (1–50 km) — city or campus networks (Fiber Optic)\n• WAN (>50 km / global) — countries and the Internet.',
      url: 'index.html',
      sourceTh: 'อ่านเพิ่มเติม: ประเภทเครือข่าย (PAN–WAN)',
      sourceEn: 'Read more: Network Types (PAN–WAN)'
    },
    {
      id: 'topologies',
      keywords: [
        'โทโพโลยี',
        'topology',
        'topologies',
        'bus',
        'star',
        'ring',
        'mesh',
        'แบบดาว',
        'แบบบัส',
        'แบบวงแหวน',
        'แบบตาข่าย',
        'terminator',
        'token'
      ],
      th: 'โทโพโลยีเครือข่ายหลักบนเว็บไซต์มี 4 แบบ:\n• Bus — ใช้สายหลักเส้นเดียว ประหยัดแต่สายหลักขาดจะล่มทั้งระบบ\n• Star (นิยมสุด) — ทุกเครื่องต่อเข้า Switch ศูนย์กลาง ดูแลง่าย สายเส้นเดียวขาดไม่กระทบเครื่องอื่น\n• Ring — ต่อเป็นวงปิด ส่งข้อมูลตามสิทธิ์ Token\n• Mesh — เชื่อมหลายเส้นทางสำรอง เสถียรสูงสุดแต่ต้นทุนสูง',
      en: 'The 4 main network topologies covered are:\n• Bus — single backbone cable; cheap but a main cable break downs the network.\n• Star (most popular) — every device connects to a central switch; easy to manage.\n• Ring — closed loop using token passing.\n• Mesh — redundant paths with highest fault tolerance and highest cost.',
      url: 'index.html',
      sourceTh: 'อ่านเพิ่มเติม: โทโพโลยีเครือข่าย',
      sourceEn: 'Read more: Network Topologies'
    },
    {
      id: 'osi-model',
      keywords: [
        'osi',
        '7 ชั้น',
        '7 layers',
        'layer',
        'application layer',
        'presentation layer',
        'session layer',
        'transport layer',
        'network layer',
        'data link',
        'physical layer',
        'แบบจำลอง osi'
      ],
      th: 'แบบจำลอง OSI แบ่งออกเป็น 7 ชั้น (จากบนลงล่าง):\n7. Application (HTTP, DNS)\n6. Presentation (TLS/SSL, เข้ารหัส)\n5. Session (จัดการเซสชัน)\n4. Transport (TCP, UDP, Port)\n3. Network (IP, Router, Routing)\n2. Data Link (MAC, Switch, Ethernet)\n1. Physical (สัญญาณบิต 0/1, สาย UTP, Fiber)',
      en: 'The OSI Model has 7 layers (top to bottom):\n7. Application (HTTP, DNS)\n6. Presentation (TLS/SSL, encryption)\n5. Session (session state)\n4. Transport (TCP, UDP, ports)\n3. Network (IP, Router, routing)\n2. Data Link (MAC, Switch, Ethernet)\n1. Physical (bits 0/1, UTP, Fiber).',
      url: 'osi-tcpip.html#osi-layers',
      sourceTh: 'อ่านเพิ่มเติม: ตาราง OSI 7 Layers',
      sourceEn: 'Read more: OSI 7 Layers Table'
    },
    {
      id: 'tcpip-model',
      keywords: [
        'tcp/ip',
        'tcpip',
        '4 ชั้น',
        '4 layers',
        'internet layer',
        'network access',
        'เปรียบเทียบ osi'
      ],
      th: 'สถาปัตยกรรม TCP/IP ที่ใช้งานจริงบนอินเทอร์เน็ตมี 4 ชั้น:\n4. Application (รวม OSI ชั้น 5–7)\n3. Transport (ตรงกับ OSI ชั้น 4: TCP/UDP)\n2. Internet (ตรงกับ OSI ชั้น 3: IPv4/IPv6)\n1. Network Access (รวม OSI ชั้น 1–2: Ethernet/Wi-Fi)',
      en: 'The practical TCP/IP Suite has 4 layers:\n4. Application (combines OSI L5–L7)\n3. Transport (OSI L4: TCP/UDP)\n2. Internet (OSI L3: IPv4/IPv6)\n1. Network Access (combines OSI L1–L2: Ethernet/Wi-Fi).',
      url: 'osi-tcpip.html',
      sourceTh: 'อ่านเพิ่มเติม: เปรียบเทียบ OSI และ TCP/IP',
      sourceEn: 'Read more: OSI vs. TCP/IP Comparison'
    },
    {
      id: 'pdu-encapsulation',
      keywords: [
        'pdu',
        'encapsulation',
        'decapsulation',
        'frame',
        'packet',
        'segment',
        'bits',
        'ห่อหุ้ม',
        'หน่วยข้อมูล'
      ],
      th: 'หน่วยข้อมูล (PDU) ในแต่ละชั้นของ OSI เรียงจากบนลงล่างคือ Data (ชั้น 5–7) → Segment (ชั้น 4) → Packet (ชั้น 3) → Frame (ชั้น 2) → Bits (ชั้น 1) โดยผู้ส่งจะเติม Header ทีละชั้นเรียกว่า Encapsulation และผู้รับจะแกะออกทีละชั้นเรียกว่า Decapsulation',
      en: 'PDUs from top to bottom are: Data (L5–7) → Segment (L4) → Packet (L3) → Frame (L2) → Bits (L1). Wrapping headers from L7 down to L1 is Encapsulation; unwrapping at the receiver is Decapsulation.',
      url: 'osi-tcpip.html',
      sourceTh: 'อ่านเพิ่มเติม: PDU & Encapsulation',
      sourceEn: 'Read more: PDU & Encapsulation'
    },
    {
      id: 'devices',
      keywords: [
        'อุปกรณ์เครือข่าย',
        'network devices',
        'switch',
        'router',
        'hub',
        'nic',
        'access point',
        'modem',
        'สวิตช์',
        'เราเตอร์',
        'ฮับ',
        'mac address',
        'ต่างจาก router',
        'switch vs router'
      ],
      th: 'อุปกรณ์เครือข่ายสำคัญบนเว็บไซต์:\n• NIC — การ์ดเครือข่ายที่มี MAC Address\n• Hub (L1) — กระจายสัญญาณทุกพอร์ต ทำให้ชนกันง่าย\n• Switch (L2) — อ่าน MAC Address ส่งตรงพอร์ตในวง LAN\n• Router (L3) — ใช้ IP Address หาเส้นทางข้ามเครือข่าย\n• Access Point — กระจาย Wi-Fi\n• Modem — แปลงสัญญาณ ISP และ Firewall — กรองทราฟฟิก',
      en: 'Key network devices covered:\n• NIC — network card with a permanent MAC address\n• Hub (L1) — broadcasts to all ports\n• Switch (L2) — forwards frames in a LAN using MAC addresses\n• Router (L3) — routes packets across networks using IP addresses\n• Access Point — provides Wi-Fi; Modem — ISP signal conversion; Firewall — filters traffic.',
      url: 'devices-protocols.html',
      sourceTh: 'อ่านเพิ่มเติม: อุปกรณ์เครือข่ายสำคัญ',
      sourceEn: 'Read more: Network Devices'
    },
    {
      id: 'ip-address',
      keywords: [
        'ipv4',
        'ipv6',
        'ip address',
        'subnet',
        'subnet mask',
        'private ip',
        '192.168',
        '128 บิต',
        '32 บิต',
        'หมายเลข ip',
        'เลขที่อยู่ ip'
      ],
      th: 'ระบบ IP Address:\n• IPv4 (32 บิต) เช่น 192.168.1.1 รองรับ ~4.3 พันล้านหมายเลข (Private IP: 10.x, 172.16–31.x, 192.168.x)\n• IPv6 (128 บิต) เช่น 2001:0db8::1 แก้ปัญหา IPv4 ขาดแคลน\n• Subnet Mask เช่น 255.255.255.0 (/24) ใช้แยก Network ID ออกจาก Host ID',
      en: 'IP Addressing:\n• IPv4 (32-bit, e.g., 192.168.1.1) supports ~4.3B addresses (Private ranges: 10.x, 172.16–31.x, 192.168.x).\n• IPv6 (128-bit) solves IPv4 exhaustion with ~3.4×10³⁸ addresses.\n• Subnet Mask (e.g., 255.255.255.0 /24) separates Network ID from Host ID.',
      url: 'devices-protocols.html',
      sourceTh: 'อ่านเพิ่มเติม: IPv4, IPv6 และ Subnet Mask',
      sourceEn: 'Read more: IPv4, IPv6 & Subnet Mask'
    },
    {
      id: 'ports-protocols',
      keywords: [
        'port',
        'พอร์ต',
        'http',
        'https',
        'dns',
        'dhcp',
        'ssh',
        'ftp',
        'smtp',
        'imap',
        'pop3',
        '443',
        '80',
        '53',
        '22',
        '25'
      ],
      th: 'พอร์ตและโปรโตคอลมาตรฐานบนเว็บไซต์:\n• HTTP (80) — เว็บไม่เข้ารหัส\n• HTTPS (443) — เว็บเข้ารหัส TLS/SSL\n• DNS (53) — แปลงชื่อโดเมนเป็น IP\n• DHCP (67/68) — แจก IP อัตโนมัติ\n• SSH (22) — ควบคุมเซิร์ฟเวอร์แบบเข้ารหัส\n• FTP (20/21) — โอนย้ายไฟล์\n• SMTP (25), POP3 (110), IMAP (143) — อีเมล',
      en: 'Common protocols & ports on this site:\n• HTTP (80) — unencrypted web\n• HTTPS (443) — TLS/SSL encrypted web\n• DNS (53) — domain-to-IP resolution\n• DHCP (67/68) — automatic IP assignment\n• SSH (22) — secure remote shell\n• FTP (20/21) — file transfer\n• SMTP (25), POP3 (110), IMAP (143) — email.',
      url: 'devices-protocols.html#ports',
      sourceTh: 'อ่านเพิ่มเติม: ตารางพอร์ตมาตรฐาน',
      sourceEn: 'Read more: Common Ports Table'
    },
    {
      id: 'tcp-vs-udp',
      keywords: [
        'tcp',
        'udp',
        '3-way handshake',
        'handshake',
        'connection-oriented',
        'connectionless',
        'tcp กับ udp',
        'tcp vs udp'
      ],
      th: 'เปรียบเทียบ TCP กับ UDP (Layer 4):\n• TCP: Connection-oriented (ทำ 3-Way Handshake) น่าเชื่อถือสูง ตรวจข้อมูลสูญหายและส่งซ้ำ เหมาะกับเว็บ (HTTP/HTTPS), อีเมล, SSH\n• UDP: Connectionless เร็วกว่า ความหน่วงต่ำ Header เล็ก (8 bytes) ไม่ส่งซ้ำ เหมาะกับวิดีโอคอล สตรีมมิงสด เกมออนไลน์ และ DNS',
      en: 'TCP vs. UDP (Layer 4):\n• TCP: Connection-oriented (3-Way Handshake), reliable ordered delivery with retransmission — used for Web, Email, SSH.\n• UDP: Connectionless, fast, low latency, 8-byte header, no retransmission — used for video calls, streaming, gaming, and DNS.',
      url: 'devices-protocols.html',
      sourceTh: 'อ่านเพิ่มเติม: เปรียบเทียบ TCP กับ UDP',
      sourceEn: 'Read more: TCP vs. UDP Comparison'
    },
    {
      id: 'cia-triad',
      keywords: [
        'cia',
        'cia triad',
        'confidentiality',
        'integrity',
        'availability',
        'ความลับ',
        'ความถูกต้องสมบูรณ์',
        'ความพร้อมใช้งาน',
        'ความปลอดภัยเครือข่าย',
        'network security'
      ],
      th: 'หลักการ CIA Triad ประกอบด้วย 3 เสาหลัก:\n• Confidentiality (ความลับ) — ป้องกันผู้ไม่มีสิทธิ์อ่านข้อมูล เช่น เข้ารหัส, HTTPS\n• Integrity (ความถูกต้องสมบูรณ์) — ป้องกันการปลอมแปลง เช่น SHA-256, Digital Signature\n• Availability (ความพร้อมใช้งาน) — ระบบพร้อมใช้งานเสมอ เช่น Backup, Load Balancer, กัน DDoS',
      en: 'The CIA Triad has 3 security pillars:\n• Confidentiality — protects data from unauthorized reading (Encryption, HTTPS)\n• Integrity — ensures data is not tampered with (SHA-256, Digital Signatures)\n• Availability — keeps systems accessible (Backups, Load Balancing, DDoS protection).',
      url: 'security.html',
      sourceTh: 'อ่านเพิ่มเติม: เสาหลัก CIA Triad',
      sourceEn: 'Read more: CIA Triad Security'
    },
    {
      id: 'threats-defenses',
      keywords: [
        'phishing',
        'ddos',
        'mitm',
        'man-in-the-middle',
        'ransomware',
        'malware',
        'firewall',
        'vpn',
        'wpa3',
        'mfa',
        '2fa',
        'ภัยคุกคาม',
        'การโจมตี',
        'วิธีป้องกัน'
      ],
      th: 'ภัยคุกคามที่พบบ่อยบนเว็บไซต์: Phishing (หลอกขโมยรหัส), DDoS (ยิงทราฟฟิกให้ระบบล่ม), Man-in-the-Middle (ดักฟังระหว่างทาง) และ Ransomware/Malware\nแนวทางป้องกัน: Firewall & IDS/IPS, เข้ารหัสด้วย TLS/HTTPS & VPN, Wi-Fi WPA3, ยืนยันตัวตน MFA/2FA และอัปเดตซอฟต์แวร์สม่ำเสมอ',
      en: 'Common threats covered: Phishing, DDoS, Man-in-the-Middle (MitM), and Ransomware/Malware.\nCore defenses: Firewall & IDS/IPS, TLS/HTTPS & VPN encryption, Wi-Fi WPA3, MFA/2FA, and regular software patching.',
      url: 'security.html',
      sourceTh: 'อ่านเพิ่มเติม: ภัยคุกคามและวิธีป้องกัน',
      sourceEn: 'Read more: Threats & Defenses'
    },
    {
      id: 'quiz-info',
      keywords: [
        'แบบทดสอบ',
        'ข้อสอบ',
        'quiz',
        'กี่ข้อ',
        '5 ตัวเลือก',
        'ตรวจคะแนน',
        'ทดสอบความรู้'
      ],
      th: 'เว็บไซต์มีหน้าแบบทดสอบปรนัย 5 ตัวเลือก (ก–จ) จำนวน 10 ข้อ ครอบคลุมทุกบทเรียน พร้อมระบบตรวจคะแนน คิดเปอร์เซ็นต์ และแสดงคำอธิบายเฉลยรายข้อทันทีครับ',
      en: 'This website includes a 10-question multiple-choice quiz (5 options A–E per question) covering every lesson, with instant scoring, percentage calculation, and per-question explanations.',
      url: 'quiz.html',
      sourceTh: 'ไปที่หน้าแบบทดสอบ 10 ข้อ',
      sourceEn: 'Go to 10-Question Quiz'
    },
    {
      id: 'site-features',
      keywords: [
        'โหมดกลางคืน',
        'โหมดกลางวัน',
        'dark mode',
        'light mode',
        'เปลี่ยนภาษา',
        'ภาษาอังกฤษ',
        'ภาษาไทย',
        'เว็บไซต์นี้มีอะไร',
        'มีหน้าอะไรบ้าง'
      ],
      th: 'เว็บไซต์ NetLearn TH มีทั้งหมด 5 หน้า (หน้าหลัก, OSI & TCP/IP, อุปกรณ์ & โปรโตคอล, ความปลอดภัย, แบบทดสอบ 10 ข้อ) รองรับปุ่มสลับโหมดกลางวัน/กลางคืน และสลับภาษาไทย/อังกฤษที่มุมขวาบนครับ',
      en: 'NetLearn TH has 5 pages (Home, OSI & TCP/IP, Devices & Protocols, Security, and a 10-Question Quiz), plus Day/Night mode and Thai/English toggle buttons in the top-right header.',
      url: 'index.html',
      sourceTh: 'ไปที่หน้าหลัก',
      sourceEn: 'Go to Home'
    }
  ];

  const GREETINGS = [
    'สวัสดี',
    'หวัดดี',
    'ดีครับ',
    'ดีค่ะ',
    'hello',
    'hi',
    'hey',
    'ช่วยอะไรได้',
    'help',
    'ถามอะไรได้'
  ];

  const UI_TEXT = {
    th: {
      fab: '💬 ถาม-ตอบเว็บนี้',
      title: 'ผู้ช่วยถาม-ตอบ NetLearn',
      subtitle: 'ตอบเฉพาะข้อมูลในเว็บไซต์นี้ (ไม่ต้องใช้ API)',
      placeholder: 'พิมพ์คำถามเกี่ยวกับเครือข่ายคอมพิวเตอร์...',
      send: 'ส่ง',
      welcome:
        'สวัสดีครับ! ผมเป็นผู้ช่วยถาม-ตอบสำหรับเนื้อหาในเว็บไซต์นี้เท่านั้น (ทำงานแบบออฟไลน์ไม่ใช้ API) ลองถามเรื่อง PAN/LAN/WAN, โทโพโลยี, OSI 7 ชั้น, Switch/Router, IP, พอร์ต, TCP/UDP หรือ CIA Triad ได้เลยครับ',
      greetingReply:
        'สวัสดีครับ! คุณสามารถถามผมได้ทุกหัวข้อที่มีในเว็บไซต์นี้ เช่น พื้นฐานเครือข่าย, ประเภท PAN/LAN/MAN/WAN, โทโพโลยี, OSI & TCP/IP, อุปกรณ์ Switch/Router, IPv4/IPv6, พอร์ตมาตรฐาน, TCP vs UDP, ความปลอดภัย CIA Triad และแบบทดสอบ 10 ข้อครับ',
      outOfScope:
        'ขออภัยครับ ระบบ Chatbot นี้ตอบคำถามได้เฉพาะเนื้อหาภายในเว็บไซต์เครือข่ายคอมพิวเตอร์ (NetLearn TH) เท่านั้น ไม่สามารถตอบเรื่องนอกเว็บไซต์ได้ ลองเลือกถามจากหัวข้อแนะนำด้านล่างได้เลยครับ',
      chips: [
        'LAN กับ WAN ต่างกันอย่างไร?',
        'OSI มีกี่ชั้น?',
        'Switch ต่างจาก Router อย่างไร?',
        'TCP กับ UDP ต่างกันอย่างไร?',
        'CIA Triad คืออะไร?'
      ]
    },
    en: {
      fab: '💬 Site Q&A Bot',
      title: 'NetLearn Q&A Assistant',
      subtitle: 'Website-only answers (Offline • No API)',
      placeholder: 'Ask a question about this website...',
      send: 'Send',
      welcome:
        'Hello! I answer questions strictly from the Computer Network content on this website (offline, no API key). Ask me about PAN/LAN/WAN, Topologies, OSI 7 Layers, Switch/Router, IP, Ports, TCP/UDP, or the CIA Triad!',
      greetingReply:
        'Hi there! You can ask me about any topic covered on this site: Network Fundamentals, PAN/LAN/MAN/WAN, Topologies, OSI & TCP/IP, Network Devices, IPv4/IPv6, Common Ports, TCP vs. UDP, CIA Triad Security, or the 10-Question Quiz.',
      outOfScope:
        'Sorry, this chatbot can only answer questions based on the Computer Network content on this website. Please ask about topics covered here or pick one of the quick questions below.',
      chips: [
        'Difference between LAN and WAN?',
        'How many layers in OSI?',
        'Switch vs Router?',
        'TCP vs UDP?',
        'What is CIA Triad?'
      ]
    }
  };

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function matchKeyword(normalizedQuery, keyword) {
    const kw = keyword.toLowerCase();
    // Use word boundaries for pure ASCII alphanumeric keywords so "lan" doesn't match "plan"
    if (/^[a-z0-9\-\/\.]+$/.test(kw)) {
      const re = new RegExp(`(^|[^a-z0-9])${escapeRegExp(kw)}($|[^a-z0-9])`, 'i');
      return re.test(normalizedQuery);
    }
    return normalizedQuery.includes(kw);
  }

  function findWebsiteAnswer(rawQuery, lang) {
    const query = rawQuery.trim().toLowerCase();
    if (!query) return null;

    let bestItem = null;
    let bestScore = 0;

    for (const item of KNOWLEDGE_BASE) {
      let score = 0;
      for (const kw of item.keywords) {
        if (matchKeyword(query, kw)) {
          // Longer, more specific phrases get higher weight
          score += kw.length >= 8 ? 3 : kw.length >= 4 ? 2 : 1.5;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    }

    if (bestItem && bestScore >= 1.5) {
      return {
        text: lang === 'en' ? bestItem.en : bestItem.th,
        url: bestItem.url,
        sourceLabel: lang === 'en' ? bestItem.sourceEn : bestItem.sourceTh
      };
    }

    // Check greetings only if no knowledge base topic matched
    for (const greet of GREETINGS) {
      if (matchKeyword(query, greet)) {
        return {
          text: UI_TEXT[lang].greetingReply,
          url: null,
          sourceLabel: null
        };
      }
    }

    return {
      text: UI_TEXT[lang].outOfScope,
      url: null,
      sourceLabel: null
    };
  }

  // Export for Node.js verification tests when running outside browser
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { findWebsiteAnswer, KNOWLEDGE_BASE };
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const getLang = () =>
      document.documentElement.lang === 'en' ? 'en' : 'th';

    // Build Floating Launcher + Chat Panel
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'chatbot-fab';
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'netlearn-chatbot-panel');

    const panel = document.createElement('section');
    panel.id = 'netlearn-chatbot-panel';
    panel.className = 'chatbot-panel';
    panel.setAttribute('aria-label', 'Website Q&A Chatbot');

    panel.innerHTML = `
      <div class="chatbot-header">
        <div>
          <h2 class="chatbot-title" id="chatbot-title"></h2>
          <span class="chatbot-subtitle" id="chatbot-subtitle"></span>
        </div>
        <button type="button" class="chatbot-close" id="chatbot-close" aria-label="Close">&times;</button>
      </div>
      <div class="chatbot-messages" id="chatbot-messages" aria-live="polite"></div>
      <div class="chatbot-chips" id="chatbot-chips"></div>
      <form class="chatbot-form" id="chatbot-form">
        <input type="text" class="chatbot-input" id="chatbot-input" autocomplete="off" required />
        <button type="submit" class="chatbot-send" id="chatbot-send"></button>
      </form>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const titleEl = document.getElementById('chatbot-title');
    const subtitleEl = document.getElementById('chatbot-subtitle');
    const closeBtn = document.getElementById('chatbot-close');
    const messagesEl = document.getElementById('chatbot-messages');
    const chipsEl = document.getElementById('chatbot-chips');
    const formEl = document.getElementById('chatbot-form');
    const inputEl = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');

    let welcomeEl = null;

    const appendMessage = (sender, text, url, sourceLabel) => {
      const msg = document.createElement('div');
      msg.className = `chatbot-msg ${sender}`;

      const lines = text.split('\n');
      lines.forEach((line, idx) => {
        if (idx > 0) msg.appendChild(document.createElement('br'));
        msg.appendChild(document.createTextNode(line));
      });

      if (url && sourceLabel) {
        msg.appendChild(document.createElement('br'));
        const link = document.createElement('a');
        link.className = 'chatbot-source';
        link.href = url;
        link.textContent = `${sourceLabel} →`;
        msg.appendChild(link);
      }

      messagesEl.appendChild(msg);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return msg;
    };

    const handleQuestion = (questionText) => {
      const trimmed = questionText.trim();
      if (!trimmed) return;
      const lang = getLang();

      appendMessage('user', trimmed);
      const reply = findWebsiteAnswer(trimmed, lang);
      if (reply) {
        appendMessage('bot', reply.text, reply.url, reply.sourceLabel);
      }
    };

    const renderChips = (lang) => {
      chipsEl.innerHTML = '';
      UI_TEXT[lang].chips.forEach((chipText) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chatbot-chip';
        chip.textContent = chipText;
        chip.addEventListener('click', () => handleQuestion(chipText));
        chipsEl.appendChild(chip);
      });
    };

    const syncLanguageUI = () => {
      const lang = getLang();
      const t = UI_TEXT[lang];
      fab.textContent = t.fab;
      titleEl.textContent = t.title;
      subtitleEl.textContent = t.subtitle;
      inputEl.placeholder = t.placeholder;
      sendBtn.textContent = t.send;
      renderChips(lang);

      if (!welcomeEl) {
        welcomeEl = appendMessage('bot', t.welcome);
      } else {
        welcomeEl.textContent = t.welcome;
      }
    };

    const togglePanel = (forceOpen) => {
      const isOpen =
        typeof forceOpen === 'boolean'
          ? panel.classList.toggle('open', forceOpen)
          : panel.classList.toggle('open');
      fab.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        inputEl.focus();
      }
    };

    fab.addEventListener('click', () => togglePanel());
    closeBtn.addEventListener('click', () => togglePanel(false));

    formEl.addEventListener('submit', (event) => {
      event.preventDefault();
      const q = inputEl.value;
      inputEl.value = '';
      handleQuestion(q);
    });

    window.addEventListener('netlearn:langchange', syncLanguageUI);
    syncLanguageUI();
  });
})();
