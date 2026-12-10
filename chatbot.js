/* ==========================================================================
   NetLearn TH — Complete Website-Only Offline Q&A Chatbot (No API Key)
   Strictly answers from this website's Computer Network content (TH & EN).
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'netlearn-chat-history-v2';
  const OPEN_STATE_KEY = 'netlearn-chat-open';
  const API_KEY_STORAGE = 'netlearn-google-api-key';
  const API_MODEL_STORAGE = 'netlearn-google-api-model';
  const DEFAULT_MODEL = 'gemini-2.5-flash';
  const SUPPORTED_MODELS = [
    'gemini-2.5-flash',
    'gemini-2.5-flash-lite',
    'gemini-3.5-flash',
    'gemini-3.5-flash-lite'
  ];

  const KNOWLEDGE_BASE = [
    // --- 1. Fundamentals ---
    {
      id: 'network-def',
      specificity: 1,
      keywords: [
        'เครือข่ายคอมพิวเตอร์คือ',
        'เครือข่ายคืออะไร',
        'computer network คือ',
        'what is computer network',
        'what is a computer network',
        'ความหมายเครือข่าย',
        'เครือข่ายคอมพิวเตอร์'
      ],
      th: 'เครือข่ายคอมพิวเตอร์ (Computer Network) คือการเชื่อมต่อคอมพิวเตอร์และอุปกรณ์ตั้งแต่ 2 เครื่องขึ้นไปผ่านสื่อกลางส่งข้อมูล เพื่อแลกเปลี่ยนข้อมูล ใช้ทรัพยากรร่วมกัน (เช่น เครื่องพิมพ์ ฐานข้อมูล อินเทอร์เน็ต) และสื่อสารกันได้อย่างรวดเร็ว',
      en: 'A Computer Network connects two or more computers and devices via transmission media to exchange data, share resources (printers, databases, internet), and communicate efficiently.',
      url: 'index.html#fundamentals',
      sourceTh: 'หน้าหลัก: พื้นฐานเครือข่าย',
      sourceEn: 'Home: Network Fundamentals',
      followUpTh: ['องค์ประกอบ 5 ประการมีอะไรบ้าง?', 'ประเภทเครือข่ายมีอะไรบ้าง?', 'โทโพโลยีมีกี่แบบ?'],
      followUpEn: ['What are the 5 components?', 'What are the network types?', 'What are network topologies?']
    },
    {
      id: 'components',
      specificity: 2,
      keywords: [
        'องค์ประกอบ',
        '5 ประการ',
        'sender',
        'receiver',
        'transmission medium',
        'สื่อกลาง',
        'ผู้ส่ง',
        'ผู้รับ',
        '5 components',
        'components of network',
        'protocol คือ',
        'โปรโตคอลคือ'
      ],
      th: 'องค์ประกอบพื้นฐานของการสื่อสารข้อมูลมี 5 ประการ:\n• Sender (ผู้ส่งข้อมูล) — อุปกรณ์ต้นทาง เช่น คอมพิวเตอร์ มือถือ\n• Receiver (ผู้รับข้อมูล) — อุปกรณ์ปลายทาง เช่น เซิร์ฟเวอร์ เครื่องพิมพ์\n• Message (ข้อมูลข่าวสาร) — ข้อความ ภาพ เสียง วิดีโอ หรือไฟล์\n• Transmission Medium (สื่อกลาง) — สาย UTP, Fiber Optic, Wi-Fi, 5G\n• Protocol (โปรโตคอล) — กฎเกณฑ์มาตรฐาน เช่น TCP/IP, HTTP, DNS',
      en: 'The 5 core components of data communication are:\n• Sender — source device (PC, smartphone, server)\n• Receiver — destination device (client, printer, server)\n• Message — text, images, audio, video, or files\n• Transmission Medium — UTP cable, Fiber Optic, Wi-Fi, 5G\n• Protocol — standard rules such as TCP/IP, HTTP, DNS',
      url: 'index.html#fundamentals',
      sourceTh: 'หน้าหลัก: องค์ประกอบ 5 ประการ',
      sourceEn: 'Home: 5 Core Components',
      followUpTh: ['ประเภทเครือข่ายมีอะไรบ้าง?', 'โปรโตคอลสำคัญมีอะไรบ้าง?'],
      followUpEn: ['What are the network types?', 'What are common protocols?']
    },

    // --- 2. Network Types ---
    {
      id: 'network-types-overview',
      specificity: 1,
      keywords: [
        'ประเภทเครือข่าย',
        'ประเภทของเครือข่าย',
        'network types',
        'pan lan man wan',
        'ขนาดพื้นที่'
      ],
      th: 'ประเภทเครือข่ายตามขนาดพื้นที่มี 4 แบบหลัก:\n• PAN (ไม่เกิน 10 ม.) — รอบตัว เช่น Bluetooth, NFC\n• LAN (10 ม.–1 กม.) — ในบ้าน ห้องเรียน สำนักงาน (Ethernet, Wi-Fi)\n• MAN (1–50 กม.) — ระดับเมืองหรือวิทยาเขต (Fiber Optic)\n• WAN (>50 กม./ทั่วโลก) — ข้ามประเทศ เช่น อินเทอร์เน็ต',
      en: 'There are 4 main network types by area:\n• PAN (up to 10 m) — personal devices (Bluetooth, NFC)\n• LAN (10 m–1 km) — homes, classrooms, offices (Ethernet, Wi-Fi)\n• MAN (1–50 km) — city or campus networks (Fiber Optic)\n• WAN (>50 km / global) — countries and the Internet',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: ประเภทเครือข่าย (PAN–WAN)',
      sourceEn: 'Home: Network Types (PAN–WAN)',
      followUpTh: ['LAN กับ WAN ต่างกันอย่างไร?', 'PAN คืออะไร?', 'MAN คืออะไร?'],
      followUpEn: ['LAN vs WAN?', 'What is PAN?', 'What is MAN?']
    },
    {
      id: 'type-lan-vs-wan',
      specificity: 2,
      keywords: [
        'lan กับ wan',
        'lan ต่างจาก wan',
        'lan vs wan',
        'wan vs lan',
        'ความต่าง lan wan'
      ],
      th: 'ความแตกต่างระหว่าง LAN กับ WAN:\n• LAN (Local Area Network): ครอบคลุมระยะ 10 ม.–1 กม. ภายในบ้านหรือสำนักงาน ความเร็วสูงมาก (1–10 Gbps) ใช้สาย Ethernet (Cat6) หรือ Wi-Fi\n• WAN (Wide Area Network): ครอบคลุมมากกว่า 50 กม. ข้ามจังหวัด/ประเทศทั่วโลก ใช้ Fiber ใต้ทะเล, MPLS, 4G/5G หรือดาวเทียม เช่น อินเทอร์เน็ต',
      en: 'LAN vs. WAN:\n• LAN (Local Area Network): 10 m–1 km inside a home or office; very high speed (1–10 Gbps) over Ethernet/Wi-Fi.\n• WAN (Wide Area Network): >50 km across cities or globally over submarine fiber, MPLS, 4G/5G, or satellites (e.g., the Internet).',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: ตารางเปรียบเทียบ PAN–WAN',
      sourceEn: 'Home: PAN–WAN Comparison Table',
      followUpTh: ['MAN คืออะไร?', 'Switch ต่างจาก Router อย่างไร?'],
      followUpEn: ['What is MAN?', 'Switch vs Router?']
    },
    {
      id: 'type-pan',
      specificity: 2,
      keywords: ['pan', 'personal area', 'bluetooth', 'nfc', 'เครือข่ายส่วนบุคคล'],
      th: 'PAN (Personal Area Network) คือเครือข่ายส่วนบุคคลระยะใกล้ไม่เกิน 10 เมตร ใช้เทคโนโลยีเช่น Bluetooth, NFC, USB, Zigbee ตัวอย่างเช่น การเชื่อมต่อหูฟังไร้สาย สมาร์ตวอตช์ หรือ AirDrop',
      en: 'PAN (Personal Area Network) is a short-range personal network (up to 10 m) using Bluetooth, NFC, USB, or Zigbee—such as connecting wireless earbuds, smartwatches, or AirDrop.',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: ประเภทเครือข่าย PAN',
      sourceEn: 'Home: PAN Network',
      followUpTh: ['LAN คืออะไร?', 'LAN กับ WAN ต่างกันอย่างไร?'],
      followUpEn: ['What is LAN?', 'LAN vs WAN?']
    },
    {
      id: 'type-lan',
      specificity: 2,
      keywords: ['lan', 'local area', 'เครือข่ายเฉพาะที่', 'ในบ้าน', 'สำนักงาน'],
      th: 'LAN (Local Area Network) คือเครือข่ายเฉพาะที่ระยะ 10 เมตร–1 กิโลเมตร เช่น ภายในบ้าน ห้องปฏิบัติการ หรืออาคารสำนักงาน ความเร็วสูงมาก (1–10 Gbps) ใช้ Ethernet (UTP Cat6) หรือ Wi-Fi 6/6E และดูแลติดตั้งได้ง่าย',
      en: 'LAN (Local Area Network) covers 10 m–1 km inside homes, labs, or offices with very high speeds (1–10 Gbps) via Ethernet (UTP Cat6) or Wi-Fi 6/6E.',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: ประเภทเครือข่าย LAN',
      sourceEn: 'Home: LAN Network',
      followUpTh: ['LAN กับ WAN ต่างกันอย่างไร?', 'Switch คืออะไร?'],
      followUpEn: ['LAN vs WAN?', 'What is a Switch?']
    },
    {
      id: 'type-man',
      specificity: 2,
      keywords: ['man', 'metropolitan area', 'ระดับเมือง', 'วิทยาเขต'],
      th: 'MAN (Metropolitan Area Network) คือเครือข่ายระดับเมืองหรือวิทยาเขตขนาดใหญ่ ระยะ 1–50 กิโลเมตร เชื่อมต่อหลาย LAN เข้าด้วยกันโดยนิยมใช้ Fiber Optic หรือ Metro Ethernet เช่น เครือข่ายมหาวิทยาลัยหลายอาคาร',
      en: 'MAN (Metropolitan Area Network) spans 1–50 km across a city or large campus, linking multiple LANs via Fiber Optic or Metro Ethernet (e.g., multi-building university campuses).',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: ประเภทเครือข่าย MAN',
      sourceEn: 'Home: MAN Network',
      followUpTh: ['WAN คืออะไร?', 'LAN กับ WAN ต่างกันอย่างไร?'],
      followUpEn: ['What is WAN?', 'LAN vs WAN?']
    },
    {
      id: 'type-wan',
      specificity: 2,
      keywords: ['wan', 'wide area', 'บริเวณกว้าง', 'ข้ามประเทศ'],
      th: 'WAN (Wide Area Network) คือเครือข่ายบริเวณกว้างระยะมากกว่า 50 กิโลเมตรจนถึงทั่วโลก เชื่อมโยงข้ามจังหวัดหรือประเทศด้วย MPLS, Fiber ใต้ทะเล, 4G/5G หรือดาวเทียม เช่น อินเทอร์เน็ตและเครือข่ายสาขาธนาคาร',
      en: 'WAN (Wide Area Network) spans >50 km to global scale using MPLS, submarine fiber, 4G/5G, or satellites—such as the Internet and multinational branch networks.',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: ประเภทเครือข่าย WAN',
      sourceEn: 'Home: WAN Network',
      followUpTh: ['LAN กับ WAN ต่างกันอย่างไร?', 'Router คืออะไร?'],
      followUpEn: ['LAN vs WAN?', 'What is a Router?']
    },

    // --- 3. Topologies ---
    {
      id: 'topologies-overview',
      specificity: 1,
      keywords: ['โทโพโลยี', 'topology', 'topologies', 'โครงสร้างการเชื่อมต่อ', 'รูปแบบการเชื่อมต่อ'],
      th: 'โทโพโลยีเครือข่ายหลักบนเว็บไซต์มี 4 แบบ:\n• Bus (แบบบัส) — ใช้สายแกนหลักเส้นเดียว ประหยัดแต่สายหลักขาดจะล่มทั้งระบบ\n• Star (แบบดาว — นิยมสุด) — ทุกเครื่องต่อเข้า Switch ศูนย์กลาง ดูแลง่าย\n• Ring (แบบวงแหวน) — ต่อเป็นวงปิด ส่งตามสิทธิ์ Token\n• Mesh (แบบตาข่าย — เสถียรสุด) — เชื่อมหลายเส้นทางสำรอง ทนทานสูง',
      en: 'The 4 main network topologies on this site are:\n• Bus — single backbone cable; low cost but a main break downs the network\n• Star (most popular) — every device connects to a central switch; easy to manage\n• Ring — closed loop using token passing\n• Mesh (most resilient) — multiple redundant paths for instant failover',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: โทโพโลยีเครือข่าย',
      sourceEn: 'Home: Network Topologies',
      followUpTh: ['Star Topology มีข้อดีข้อเสียอะไร?', 'Bus Topology คืออะไร?', 'Mesh Topology คืออะไร?'],
      followUpEn: ['Pros and cons of Star Topology?', 'What is Bus Topology?', 'What is Mesh Topology?']
    },
    {
      id: 'topo-bus',
      specificity: 2,
      keywords: ['bus', 'แบบบัส', 'terminator', 'สายแกนหลัก', 'backbone'],
      th: 'Bus Topology (แบบบัส): ทุกเครื่องเชื่อมเข้ากับสายแกนหลักเส้นเดียวกัน มีตัวปิดปลายสาย (Terminator) ทั้งสองด้าน\n• ข้อดี: ใช้สายน้อย ติดตั้งง่าย ประหยัดในเครือข่ายเล็ก\n• ข้อเสีย: หากสายหลักขาดทั้งเครือข่ายจะล่ม และเกิดการชนกันของข้อมูลได้ง่าย',
      en: 'Bus Topology connects all devices to a single backbone cable with terminators on both ends.\n• Pros: Less cabling, cheap for tiny networks.\n• Cons: A main cable break downs the whole network; prone to collisions.',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: Bus Topology',
      sourceEn: 'Home: Bus Topology',
      followUpTh: ['Star Topology มีข้อดีข้อเสียอะไร?', 'Ring Topology คืออะไร?'],
      followUpEn: ['What is Star Topology?', 'What is Ring Topology?']
    },
    {
      id: 'topo-star',
      specificity: 2,
      keywords: ['star', 'แบบดาว', 'นิยมสูงสุด'],
      th: 'Star Topology (แบบดาว — นิยมสูงสุด): ทุกเครื่องเชื่อมต่อตรงมายังอุปกรณ์ศูนย์กลาง เช่น Switch หรือ Hub\n• ข้อดี: หากสายของเครื่องใดขาดจะไม่กระทบเครื่องอื่น เพิ่ม/ถอดเครื่องและตรวจซ่อมง่าย\n• ข้อเสีย: หาก Switch ศูนย์กลางเสียทั้งวงจะใช้งานไม่ได้ และใช้สายมากกว่าแบบ Bus',
      en: 'Star Topology (most popular) connects every device directly to a central Switch or Hub.\n• Pros: One broken cable does not affect other nodes; easy to expand and troubleshoot.\n• Cons: If the central switch fails, the segment goes down; uses more cabling than Bus.',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: Star Topology',
      sourceEn: 'Home: Star Topology',
      followUpTh: ['Mesh Topology คืออะไร?', 'Switch คืออะไร?'],
      followUpEn: ['What is Mesh Topology?', 'What is a Switch?']
    },
    {
      id: 'topo-ring',
      specificity: 2,
      keywords: ['ring', 'แบบวงแหวน', 'วงแหวน', 'token'],
      th: 'Ring Topology (แบบวงแหวน): เชื่อมต่อแต่ละเครื่องเรียงต่อกันเป็นวงปิด ส่งข้อมูลเป็นทอด ๆ ในทิศทางเดียวกันด้วย Token\n• ข้อดี: ลดการชนกันของข้อมูลและระยะส่งสม่ำเสมอ\n• ข้อเสีย: หากจุดหนึ่งเสียในวงแหวนเดี่ยวระบบอาจหยุดชะงัก และเพิ่มเครื่องยาก',
      en: 'Ring Topology connects nodes in a closed loop passing data in one direction with a token.\n• Pros: Reduces collisions with predictable timing.\n• Cons: A single node failure can disrupt a single ring; harder to add devices.',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: Ring Topology',
      sourceEn: 'Home: Ring Topology',
      followUpTh: ['Star Topology คืออะไร?', 'Mesh Topology คืออะไร?'],
      followUpEn: ['What is Star Topology?', 'What is Mesh Topology?']
    },
    {
      id: 'topo-mesh',
      specificity: 2,
      keywords: ['mesh', 'แบบตาข่าย', 'ตาข่าย', 'full mesh', 'partial mesh'],
      th: 'Mesh Topology (แบบตาข่าย — เสถียรสูงสุด): อุปกรณ์เชื่อมต่อถึงกันหลายเส้นทาง (Full หรือ Partial Mesh)\n• ข้อดี: ทนทานต่อความเสียหายสูงมาก หากเส้นทางหนึ่งขาดเปลี่ยนเส้นทางได้ทันที\n• ข้อเสีย: ต้นทุนสายและการตั้งค่าสูงมาก นิยมใช้ใน Backbone และ Data Center',
      en: 'Mesh Topology (highest resilience) interconnects nodes via multiple redundant links (Full or Partial Mesh).\n• Pros: Very high fault tolerance with instant rerouting.\n• Cons: High cabling and setup cost; common in backbones and data centers.',
      url: 'index.html',
      sourceTh: 'หน้าหลัก: Mesh Topology',
      sourceEn: 'Home: Mesh Topology',
      followUpTh: ['โทโพโลยีมีกี่แบบ?', 'OSI มีกี่ชั้น?'],
      followUpEn: ['Compare all topologies', 'How many layers in OSI?']
    },

    // --- 4. OSI & TCP/IP Models ---
    {
      id: 'osi-overview',
      specificity: 1,
      keywords: ['osi', '7 ชั้น', '7 layers', 'แบบจำลอง osi', 'osi มีกี่ชั้น', 'osi model'],
      th: 'แบบจำลอง OSI แบ่งออกเป็น 7 ชั้น (จากบนลงล่าง):\n• 7. Application (Data) — HTTP, DNS, SMTP\n• 6. Presentation (Data) — TLS/SSL, เข้ารหัส/บีบอัด\n• 5. Session (Data) — จัดการเซสชัน\n• 4. Transport (Segment) — TCP, UDP, Port\n• 3. Network (Packet) — IP, Router, Routing\n• 2. Data Link (Frame) — MAC, Switch, Ethernet\n• 1. Physical (Bits) — สัญญาณ 0/1, สาย UTP, Fiber',
      en: 'The OSI Model has 7 layers (top to bottom):\n• 7. Application (Data) — HTTP, DNS, SMTP\n• 6. Presentation (Data) — TLS/SSL, encoding\n• 5. Session (Data) — session management\n• 4. Transport (Segment) — TCP, UDP, ports\n• 3. Network (Packet) — IP, Router, routing\n• 2. Data Link (Frame) — MAC, Switch, Ethernet\n• 1. Physical (Bits) — 0/1 signals, UTP, Fiber',
      url: 'osi-tcpip.html#osi-layers',
      sourceTh: 'หน้า OSI: ตาราง OSI 7 Layers',
      sourceEn: 'OSI Page: 7 Layers Table',
      followUpTh: ['OSI ต่างจาก TCP/IP อย่างไร?', 'PDU คืออะไร?', 'Encapsulation คืออะไร?'],
      followUpEn: ['OSI vs TCP/IP?', 'What is PDU?', 'What is Encapsulation?']
    },
    {
      id: 'tcpip-overview',
      specificity: 2,
      keywords: ['tcp/ip', 'tcpip', '4 ชั้น', '4 layers', 'osi ต่างจาก tcp', 'osi vs tcp', 'เปรียบเทียบ osi'],
      th: 'แบบจำลอง TCP/IP ที่ใช้งานจริงบนอินเทอร์เน็ตมี 4 ชั้น เทียบกับ OSI 7 ชั้นได้ดังนี้:\n• 4. Application — รวม OSI ชั้น 5, 6, 7 (HTTP, HTTPS, DNS, SSH)\n• 3. Transport — ตรงกับ OSI ชั้น 4 (TCP, UDP)\n• 2. Internet — ตรงกับ OSI ชั้น 3 (IPv4, IPv6, ICMP)\n• 1. Network Access — รวม OSI ชั้น 1, 2 (Ethernet, Wi-Fi)',
      en: 'The practical TCP/IP Suite has 4 layers mapped to OSI:\n• 4. Application — combines OSI L5–7 (HTTP, HTTPS, DNS, SSH)\n• 3. Transport — OSI L4 (TCP, UDP)\n• 2. Internet — OSI L3 (IPv4, IPv6, ICMP)\n• 1. Network Access — combines OSI L1–2 (Ethernet, Wi-Fi)',
      url: 'osi-tcpip.html',
      sourceTh: 'หน้า OSI: เปรียบเทียบ OSI และ TCP/IP',
      sourceEn: 'OSI Page: OSI vs. TCP/IP',
      followUpTh: ['PDU คืออะไร?', 'Layer 3 ทำหน้าที่อะไร?'],
      followUpEn: ['What is PDU?', 'What does Layer 3 do?']
    },
    {
      id: 'osi-l1',
      specificity: 2,
      keywords: ['layer 1', 'physical layer', 'ชั้นกายภาพ', 'ชั้น 1', 'ชั้นที่ 1'],
      th: 'Layer 1 — Physical Layer (ชั้นกายภาพ): ส่งบิต 0 และ 1 เป็นสัญญาณไฟฟ้า แสง หรือคลื่นวิทยุผ่านสื่อกลาง หน่วยข้อมูล (PDU) คือ `Bits` อุปกรณ์ตัวอย่างได้แก่ สาย UTP, Fiber Optic, Hub และ Repeater',
      en: 'Layer 1 — Physical Layer transmits raw 0s and 1s as electrical, optical, or radio signals. Its PDU is `Bits`. Examples: UTP cables, Fiber Optic, Hub, Repeater.',
      url: 'osi-tcpip.html#osi-layers',
      sourceTh: 'หน้า OSI: Layer 1 Physical',
      sourceEn: 'OSI Page: Layer 1 Physical',
      followUpTh: ['Layer 2 ทำหน้าที่อะไร?', 'PDU คืออะไร?'],
      followUpEn: ['What does Layer 2 do?', 'What is PDU?']
    },
    {
      id: 'osi-l2',
      specificity: 2,
      keywords: ['layer 2', 'data link', 'ชั้นเชื่อมโยง', 'ชั้น 2', 'ชั้นที่ 2'],
      th: 'Layer 2 — Data Link Layer (ชั้นเชื่อมโยงข้อมูล): อ้างอิง Physical Address (`MAC Address`) และตรวจจับความผิดพลาดระดับเฟรม หน่วยข้อมูล (PDU) คือ `Frame` มาตรฐานและอุปกรณ์ได้แก่ Ethernet (802.3), Wi-Fi (802.11), Switch, Bridge และ NIC',
      en: 'Layer 2 — Data Link Layer handles physical `MAC Address` delivery and frame error detection. Its PDU is `Frame`. Examples: Ethernet (802.3), Wi-Fi (802.11), Switch, NIC.',
      url: 'osi-tcpip.html#osi-layers',
      sourceTh: 'หน้า OSI: Layer 2 Data Link',
      sourceEn: 'OSI Page: Layer 2 Data Link',
      followUpTh: ['Layer 3 ทำหน้าที่อะไร?', 'Switch คืออะไร?'],
      followUpEn: ['What does Layer 3 do?', 'What is a Switch?']
    },
    {
      id: 'osi-l3',
      specificity: 2,
      keywords: ['layer 3', 'network layer', 'ชั้นเครือข่าย', 'ชั้น 3', 'ชั้นที่ 3', 'routing'],
      th: 'Layer 3 — Network Layer (ชั้นเครือข่าย): กำหนด Logical Address (`IP Address`) และเลือกเส้นทางส่งข้อมูลข้ามเครือข่าย (Routing) หน่วยข้อมูล (PDU) คือ `Packet` โปรโตคอลและอุปกรณ์ได้แก่ IPv4, IPv6, ICMP, OSPF และ Router',
      en: 'Layer 3 — Network Layer manages logical `IP Address` assignment and path selection (Routing). Its PDU is `Packet`. Examples: IPv4, IPv6, ICMP, OSPF, Router.',
      url: 'osi-tcpip.html#osi-layers',
      sourceTh: 'หน้า OSI: Layer 3 Network',
      sourceEn: 'OSI Page: Layer 3 Network',
      followUpTh: ['Layer 4 ทำหน้าที่อะไร?', 'Router คืออะไร?'],
      followUpEn: ['What does Layer 4 do?', 'What is a Router?']
    },
    {
      id: 'osi-l4',
      specificity: 2,
      keywords: ['layer 4', 'transport layer', 'ชั้นขนส่ง', 'ชั้น 4', 'ชั้นที่ 4'],
      th: 'Layer 4 — Transport Layer (ชั้นขนส่ง): แบ่งข้อมูล ระบุหมายเลขพอร์ต (Port) และควบคุมความถูกต้องในการส่งแบบ End-to-End หน่วยข้อมูล (PDU) คือ `Segment` โปรโตคอลหลักคือ `TCP` และ `UDP`',
      en: 'Layer 4 — Transport Layer handles segmentation, port addressing, and end-to-end reliability. Its PDU is `Segment`. Core protocols: `TCP` and `UDP`.',
      url: 'osi-tcpip.html#osi-layers',
      sourceTh: 'หน้า OSI: Layer 4 Transport',
      sourceEn: 'OSI Page: Layer 4 Transport',
      followUpTh: ['TCP กับ UDP ต่างกันอย่างไร?', 'พอร์ตมาตรฐานมีอะไรบ้าง?'],
      followUpEn: ['TCP vs UDP?', 'What are common ports?']
    },
    {
      id: 'osi-l567',
      specificity: 2,
      keywords: [
        'layer 5',
        'layer 6',
        'layer 7',
        'session layer',
        'presentation layer',
        'application layer',
        'ชั้น 5',
        'ชั้น 6',
        'ชั้น 7',
        'ชั้นประยุกต์',
        'ชั้นนำเสนอ',
        'ชั้นเซสชัน'
      ],
      th: 'OSI ชั้นบน (L5–L7) มีหน่วยข้อมูล (PDU) คือ `Data`:\n• Layer 5 (Session) — สร้าง รักษา และปิดเซสชันการเชื่อมต่อ (NetBIOS, RPC)\n• Layer 6 (Presentation) — เข้ารหัส ถอดรหัส แปลงรหัสอักขระ และบีบอัด (TLS/SSL, UTF-8, JPEG)\n• Layer 7 (Application) — โต้ตอบกับซอฟต์แวร์ผู้ใช้โดยตรง (HTTP, HTTPS, DNS, FTP, SMTP)',
      en: 'Upper OSI Layers (L5–L7) use PDU `Data`:\n• Layer 5 (Session) — establishes, maintains, and closes sessions\n• Layer 6 (Presentation) — encryption, encoding, compression (TLS/SSL, UTF-8, JPEG)\n• Layer 7 (Application) — interfaces with user software (HTTP, HTTPS, DNS, FTP, SMTP)',
      url: 'osi-tcpip.html#osi-layers',
      sourceTh: 'หน้า OSI: Layer 5–7',
      sourceEn: 'OSI Page: Layers 5–7',
      followUpTh: ['OSI ต่างจาก TCP/IP อย่างไร?', 'Encapsulation คืออะไร?'],
      followUpEn: ['OSI vs TCP/IP?', 'What is Encapsulation?']
    },
    {
      id: 'pdu',
      specificity: 2,
      keywords: ['pdu', 'protocol data unit', 'หน่วยข้อมูล', 'frame', 'packet', 'segment', 'bits'],
      th: 'หน่วยข้อมูล (PDU: Protocol Data Unit) ในแต่ละชั้นของ OSI เรียงจากบนลงล่าง:\n• ชั้น 5–7 (Application/Presentation/Session) → `Data`\n• ชั้น 4 (Transport) → `Segment`\n• ชั้น 3 (Network) → `Packet`\n• ชั้น 2 (Data Link) → `Frame`\n• ชั้น 1 (Physical) → `Bits` (0/1)',
      en: 'Protocol Data Units (PDUs) from top to bottom:\n• L5–L7 → `Data`\n• L4 (Transport) → `Segment`\n• L3 (Network) → `Packet`\n• L2 (Data Link) → `Frame`\n• L1 (Physical) → `Bits` (0/1)',
      url: 'osi-tcpip.html',
      sourceTh: 'หน้า OSI: สรุป PDU',
      sourceEn: 'OSI Page: PDU Summary',
      followUpTh: ['Encapsulation คืออะไร?', 'OSI มีกี่ชั้น?'],
      followUpEn: ['What is Encapsulation?', 'How many layers in OSI?']
    },
    {
      id: 'encapsulation',
      specificity: 2,
      keywords: ['encapsulation', 'decapsulation', 'ห่อหุ้ม', 'แกะ header', 'การไหลของข้อมูล'],
      th: 'Encapsulation คือกระบวนการที่เครื่องผู้ส่งเติม Header ห่อหุ้มข้อมูลทีละชั้นจาก Layer 7 ลงไป Layer 1 (`Data` → `L4 Header` → `IP` → `MAC + FCS` → `Bits`) ส่วน Decapsulation คือการที่ผู้รับแกะ Header ออกทีละชั้นจาก Layer 1 กลับขึ้นไป Layer 7',
      en: 'Encapsulation wraps headers around data from Layer 7 down to Layer 1 (`Data` → `L4 Header` → `IP` → `MAC + FCS` → `Bits`). Decapsulation strips those headers back up from Layer 1 to Layer 7 at the receiver.',
      url: 'osi-tcpip.html',
      sourceTh: 'หน้า OSI: Encapsulation & Decapsulation',
      sourceEn: 'OSI Page: Encapsulation & Decapsulation',
      followUpTh: ['PDU คืออะไร?', 'OSI มีกี่ชั้น?'],
      followUpEn: ['What is PDU?', 'How many layers in OSI?']
    },

    // --- 5. Network Devices ---
    {
      id: 'devices-overview',
      specificity: 1,
      keywords: ['อุปกรณ์เครือข่าย', 'network devices', 'ฮาร์ดแวร์เครือข่าย', 'อุปกรณ์สำคัญ'],
      th: 'อุปกรณ์เครือข่ายสำคัญบนเว็บไซต์มี 7 ชนิด:\n• NIC (L1–2) — การ์ดเครือข่ายที่มี MAC Address\n• Hub (L1) — กระจายสัญญาณทุกพอร์ต\n• Switch (L2) — ส่งเฟรมตรงพอร์ตใน LAN ด้วย MAC\n• Router (L3) — หาเส้นทางข้ามเครือข่ายด้วย IP\n• Access Point — กระจายสัญญาณ Wi-Fi\n• Modem — แปลงสัญญาณ ISP และ Firewall — กรองทราฟฟิก',
      en: 'Key network devices covered:\n• NIC (L1–2) — network interface with MAC address\n• Hub (L1) — broadcasts signals to all ports\n• Switch (L2) — forwards LAN frames via MAC address\n• Router (L3) — routes packets across networks via IP\n• Access Point — Wi-Fi bridge; Modem — ISP signal converter; Firewall — traffic filter',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: อุปกรณ์เครือข่ายสำคัญ',
      sourceEn: 'Devices Page: Network Devices',
      followUpTh: ['Switch ต่างจาก Router อย่างไร?', 'Hub ต่างจาก Switch อย่างไร?', 'MAC Address คืออะไร?'],
      followUpEn: ['Switch vs Router?', 'Hub vs Switch?', 'What is MAC Address?']
    },
    {
      id: 'switch-vs-router',
      specificity: 2,
      keywords: ['switch vs router', 'router vs switch', 'switch ต่างจาก router', 'router ต่างจาก switch', 'switch กับ router'],
      th: 'ความแตกต่างระหว่าง Switch กับ Router:\n• Switch (Layer 2): เชื่อมอุปกรณ์ภายในวง LAN เดียวกัน อ่านค่า `MAC Address` เพื่อส่ง `Frame` ไปยังพอร์ตปลายทางโดยตรง\n• Router (Layer 3): เชื่อมโยงเครือข่ายต่างวงเข้าด้วยกัน (เช่น LAN กับอินเทอร์เน็ต) ใช้ `IP Address` และ Routing Table เพื่อส่ง `Packet` ข้ามเครือข่าย',
      en: 'Switch vs. Router:\n• Switch (Layer 2): Connects devices within the same LAN using `MAC Address` to forward `Frames` directly to the right port.\n• Router (Layer 3): Connects different networks (e.g., LAN to Internet) using `IP Address` and routing tables to forward `Packets`.',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: Switch และ Router',
      sourceEn: 'Devices Page: Switch & Router',
      followUpTh: ['Hub ต่างจาก Switch อย่างไร?', 'IPv4 กับ IPv6 ต่างกันอย่างไร?'],
      followUpEn: ['Hub vs Switch?', 'IPv4 vs IPv6?']
    },
    {
      id: 'device-nic-mac',
      specificity: 2,
      keywords: ['nic', 'mac address', 'การ์ดเครือข่าย', 'physical address'],
      th: 'NIC (Network Interface Card) คือการ์ดเครือข่ายในเครื่องคอมพิวเตอร์หรือมือถือ ทำงานใน Layer 1–2 โดยมีหมายเลขประจำตัวถาวรเรียกว่า `MAC Address` ใช้สำหรับการสื่อสารระดับ Frame ภายในวง LAN',
      en: 'NIC (Network Interface Card) is the network hardware in computers/phones operating at Layers 1–2, carrying a permanent `MAC Address` for frame-level LAN communication.',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: NIC & MAC Address',
      sourceEn: 'Devices Page: NIC & MAC Address',
      followUpTh: ['Switch คืออะไร?', 'Layer 2 ทำหน้าที่อะไร?'],
      followUpEn: ['What is a Switch?', 'What does Layer 2 do?']
    },
    {
      id: 'device-hub',
      specificity: 2,
      keywords: ['hub', 'ฮับ', 'hub ต่างจาก switch', 'hub vs switch'],
      th: 'Hub (ฮับ — Layer 1) เป็นอุปกรณ์รุ่นเก่าที่กระจายสัญญาณไปยังทุกพอร์ตพร้อมกัน (Broadcast) ทำให้เกิดการชนกันของข้อมูลได้ง่าย ปัจจุบันถูกแทนที่ด้วย Switch (Layer 2) ซึ่งส่งข้อมูลตรงไปยังพอร์ตปลายทางด้วย MAC Address',
      en: 'A Hub (Layer 1) is a legacy device that broadcasts signals to all ports simultaneously, causing collisions. Modern networks replace Hubs with Switches (Layer 2) that forward frames directly using MAC addresses.',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: Hub และ Switch',
      sourceEn: 'Devices Page: Hub & Switch',
      followUpTh: ['Switch ต่างจาก Router อย่างไร?', 'Star Topology คืออะไร?'],
      followUpEn: ['Switch vs Router?', 'What is Star Topology?']
    },
    {
      id: 'device-switch',
      specificity: 2,
      keywords: ['switch', 'สวิตช์'],
      th: 'Switch (สวิตช์) ทำงานใน Layer 2 (Data Link Layer) ใช้เชื่อมต่ออุปกรณ์ภายในวง LAN เดียวกัน โดยอ่านค่า `MAC Address` เพื่อส่งข้อมูลตรงไปยังพอร์ตปลายทาง ช่วยลดการชนกันของข้อมูล',
      en: 'A Switch operates at Layer 2 (Data Link Layer), connecting devices in a LAN and reading `MAC Address` tables to forward frames directly to the target port.',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: Switch (Layer 2)',
      sourceEn: 'Devices Page: Switch (Layer 2)',
      followUpTh: ['Switch ต่างจาก Router อย่างไร?', 'Hub ต่างจาก Switch อย่างไร?'],
      followUpEn: ['Switch vs Router?', 'Hub vs Switch?']
    },
    {
      id: 'device-router',
      specificity: 2,
      keywords: ['router', 'เราเตอร์'],
      th: 'Router (เราเตอร์) ทำงานใน Layer 3 (Network Layer) ทำหน้าที่เชื่อมโยงเครือข่ายต่างวงเข้าด้วยกัน ใช้ `IP Address` และตารางเส้นทาง (Routing Table) เพื่อเลือกเส้นทางส่ง `Packet` ไปยังเครือข่ายปลายทาง',
      en: 'A Router operates at Layer 3 (Network Layer), interconnecting different networks using `IP Address` and routing tables to deliver `Packets` along the best path.',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: Router (Layer 3)',
      sourceEn: 'Devices Page: Router (Layer 3)',
      followUpTh: ['Switch ต่างจาก Router อย่างไร?', 'Subnet Mask คืออะไร?'],
      followUpEn: ['Switch vs Router?', 'What is a Subnet Mask?']
    },
    {
      id: 'device-ap-modem-fw',
      specificity: 2,
      keywords: ['access point', 'modem', 'โมเด็ม', 'firewall', 'ไฟร์วอลล์', 'wifi', 'wi-fi'],
      th: '• Access Point (AP — Layer 2): กระจายสัญญาณ Wi-Fi เชื่อมอุปกรณ์ไร้สายเข้ากับวง LAN\n• Modem: แปลงสัญญาณจากผู้ให้บริการอินเทอร์เน็ต (ISP)\n• Firewall (Layer 3–7): ตรวจสอบและปิดกั้นทราฟฟิกหรือพอร์ตที่ไม่ได้รับอนุญาต',
      en: '• Access Point (AP — Layer 2): Broadcasts Wi-Fi and bridges wireless clients to a wired LAN.\n• Modem: Modulates/demodulates signals from an ISP.\n• Firewall (Layers 3–7): Inspects and blocks unauthorized network traffic.',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: AP, Modem & Firewall',
      sourceEn: 'Devices Page: AP, Modem & Firewall',
      followUpTh: ['ภัยคุกคามและวิธีป้องกันมีอะไรบ้าง?', 'CIA Triad คืออะไร?'],
      followUpEn: ['Common threats & defenses?', 'What is CIA Triad?']
    },

    // --- 6. IP Addressing & Protocols ---
    {
      id: 'ip-v4-v6',
      specificity: 2,
      keywords: ['ipv4', 'ipv6', 'ip address', 'หมายเลข ip', 'เลขที่อยู่ ip', '128 บิต', '32 บิต'],
      th: 'เปรียบเทียบ IPv4 กับ IPv6:\n• IPv4 (32 บิต): เลขฐานสิบ 4 ชุด เช่น `192.168.1.1` รองรับ ~4.3 พันล้านหมายเลข เริ่มไม่เพียงพอ\n• IPv6 (128 บิต): เลขฐานสิบหก 8 ชุด เช่น `2001:0db8::1` รองรับถึง 3.4×10³⁸ หมายเลข แก้ปัญหา IPv4 ขาดแคลนในยุค IoT/5G และรองรับ IPsec ในตัว',
      en: 'IPv4 vs. IPv6:\n• IPv4 (32-bit, e.g., `192.168.1.1`) supports ~4.3 billion addresses and is nearing exhaustion.\n• IPv6 (128-bit, e.g., `2001:0db8::1`) provides ~3.4×10³⁸ addresses, solving IPv4 exhaustion with built-in IPsec support.',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: IPv4 และ IPv6',
      sourceEn: 'Devices Page: IPv4 & IPv6',
      followUpTh: ['Private IP มีช่วงไหนบ้าง?', 'Subnet Mask คืออะไร?'],
      followUpEn: ['What are Private IP ranges?', 'What is a Subnet Mask?']
    },
    {
      id: 'private-ip-subnet',
      specificity: 2,
      keywords: ['private ip', 'subnet', 'subnet mask', '255.255.255.0', '/24', 'network id', 'host id', '192.168'],
      th: 'Private IP (IPv4) และ Subnet Mask:\n• Class A: `10.0.0.0 – 10.255.255.255`\n• Class B: `172.16.0.0 – 172.31.255.255`\n• Class C: `192.168.0.0 – 192.168.255.255`\n• Subnet Mask เช่น `255.255.255.0` (`/24`) ใช้แยก `Network ID` (ชื่อวงเครือข่าย) ออกจาก `Host ID` (เลขประจำเครื่อง)',
      en: 'Private IPv4 ranges & Subnet Mask:\n• Class A: `10.0.0.0 – 10.255.255.255`\n• Class B: `172.16.0.0 – 172.31.255.255`\n• Class C: `192.168.0.0 – 192.168.255.255`\n• A Subnet Mask (e.g., `255.255.255.0` or `/24`) separates the `Network ID` from the `Host ID`.',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: Private IP & Subnet Mask',
      sourceEn: 'Devices Page: Private IP & Subnet Mask',
      followUpTh: ['IPv4 กับ IPv6 ต่างกันอย่างไร?', 'DHCP ทำหน้าที่อะไร?'],
      followUpEn: ['IPv4 vs IPv6?', 'What does DHCP do?']
    },
    {
      id: 'ports-overview',
      specificity: 1,
      keywords: ['port', 'พอร์ตมาตรฐาน', 'common ports', 'โปรโตคอลสำคัญ', 'protocols'],
      th: 'พอร์ตมาตรฐานสำคัญบนเว็บไซต์:\n• `HTTP` (80/TCP) — เว็บไม่เข้ารหัส\n• `HTTPS` (443/TCP) — เว็บเข้ารหัส TLS/SSL\n• `DNS` (53/UDP,TCP) — แปลงโดเมนเป็น IP\n• `DHCP` (67/68 UDP) — แจก IP อัตโนมัติ\n• `SSH` (22/TCP) — รีโมตเซิร์ฟเวอร์แบบเข้ารหัส\n• `FTP` (20/21 TCP) — โอนย้ายไฟล์\n• `SMTP` (25), `POP3` (110), `IMAP` (143) — อีเมล',
      en: 'Common protocols & ports on this site:\n• `HTTP` (80/TCP) — unencrypted web\n• `HTTPS` (443/TCP) — TLS/SSL encrypted web\n• `DNS` (53/UDP,TCP) — domain-to-IP lookup\n• `DHCP` (67/68 UDP) — automatic IP assignment\n• `SSH` (22/TCP) — encrypted remote shell\n• `FTP` (20/21 TCP) — file transfer\n• `SMTP` (25), `POP3` (110), `IMAP` (143) — email',
      url: 'devices-protocols.html#ports',
      sourceTh: 'หน้าอุปกรณ์: ตารางพอร์ตมาตรฐาน',
      sourceEn: 'Devices Page: Common Ports Table',
      followUpTh: ['HTTP กับ HTTPS ต่างกันอย่างไร?', 'DNS ใช้พอร์ตอะไร?', 'TCP กับ UDP ต่างกันอย่างไร?'],
      followUpEn: ['HTTP vs HTTPS?', 'What port does DNS use?', 'TCP vs UDP?']
    },
    {
      id: 'proto-http-https',
      specificity: 2,
      keywords: ['http', 'https', '443', '80', 'tls', 'ssl'],
      th: '• `HTTP` (พอร์ต `80` / TCP): รับส่งข้อมูลหน้าเว็บไซต์แบบไม่เข้ารหัส\n• `HTTPS` (พอร์ต `443` / TCP): รับส่งข้อมูลหน้าเว็บไซต์แบบเข้ารหัสด้วย `TLS/SSL` เพื่อป้องกันการดักฟังและรักษาความปลอดภัยของข้อมูล',
      en: '• `HTTP` (Port `80` / TCP): Transfers unencrypted web pages.\n• `HTTPS` (Port `443` / TCP): Encrypts web traffic with `TLS/SSL` to protect confidentiality.',
      url: 'devices-protocols.html#ports',
      sourceTh: 'หน้าอุปกรณ์: HTTP & HTTPS',
      sourceEn: 'Devices Page: HTTP & HTTPS',
      followUpTh: ['DNS ใช้พอร์ตอะไร?', 'CIA Triad คืออะไร?'],
      followUpEn: ['What port does DNS use?', 'What is CIA Triad?']
    },
    {
      id: 'proto-dns',
      specificity: 2,
      keywords: ['dns', '53', 'โดเมน', 'domain name'],
      th: '`DNS` (Domain Name System) ใช้พอร์ตมาตรฐาน `53` (UDP/TCP) ทำหน้าที่แปลงชื่อโดเมนเว็บไซต์ที่มนุษย์จำง่าย (เช่น example.com) ให้เป็นหมายเลข IP Address',
      en: '`DNS` (Domain Name System) uses standard port `53` (UDP/TCP) to translate human-readable domain names (e.g., example.com) into IP addresses.',
      url: 'devices-protocols.html#ports',
      sourceTh: 'หน้าอุปกรณ์: DNS (Port 53)',
      sourceEn: 'Devices Page: DNS (Port 53)',
      followUpTh: ['DHCP ทำหน้าที่อะไร?', 'พอร์ตมาตรฐานมีอะไรบ้าง?'],
      followUpEn: ['What does DHCP do?', 'Show all common ports']
    },
    {
      id: 'proto-dhcp',
      specificity: 2,
      keywords: ['dhcp', '67', '68', 'แจก ip'],
      th: '`DHCP` ใช้พอร์ต `67 / 68` (UDP) ทำหน้าที่แจกจ่ายหมายเลข IP Address, Subnet Mask และ Default Gateway ให้กับอุปกรณ์ในเครือข่ายโดยอัตโนมัติ',
      en: '`DHCP` uses UDP ports `67 / 68` to automatically assign IP addresses, subnet masks, and gateways to devices joining a network.',
      url: 'devices-protocols.html#ports',
      sourceTh: 'หน้าอุปกรณ์: DHCP (Ports 67/68)',
      sourceEn: 'Devices Page: DHCP (Ports 67/68)',
      followUpTh: ['Subnet Mask คืออะไร?', 'DNS ใช้พอร์ตอะไร?'],
      followUpEn: ['What is a Subnet Mask?', 'What port does DNS use?']
    },
    {
      id: 'proto-ssh-ftp-mail',
      specificity: 2,
      keywords: ['ssh', '22', 'ftp', '20', '21', 'smtp', '25', 'imap', '143', 'pop3', '110', 'อีเมล', 'โอนย้ายไฟล์'],
      th: '• `SSH` (พอร์ต `22` / TCP): เชื่อมต่อและควบคุมเซิร์ฟเวอร์ระยะไกลแบบเข้ารหัส\n• `FTP` (พอร์ต `20 / 21` / TCP): รับส่งและอัปโหลดไฟล์ระหว่างเครื่องลูกข่ายกับเซิร์ฟเวอร์\n• อีเมล (TCP): `SMTP` (25) ใช้ส่งอีเมล, `POP3` (110) และ `IMAP` (143) ใช้รับอีเมล',
      en: '• `SSH` (Port `22` / TCP): Secure encrypted remote command-line access.\n• `FTP` (Ports `20 / 21` / TCP): File transfer between client and server.\n• Email (TCP): `SMTP` (25) sends mail; `POP3` (110) and `IMAP` (143) retrieve mail.',
      url: 'devices-protocols.html#ports',
      sourceTh: 'หน้าอุปกรณ์: SSH, FTP & Email Ports',
      sourceEn: 'Devices Page: SSH, FTP & Email Ports',
      followUpTh: ['HTTP กับ HTTPS ต่างกันอย่างไร?', 'TCP กับ UDP ต่างกันอย่างไร?'],
      followUpEn: ['HTTP vs HTTPS?', 'TCP vs UDP?']
    },
    {
      id: 'tcp-vs-udp',
      specificity: 2,
      keywords: ['tcp', 'udp', '3-way handshake', 'handshake', 'connection-oriented', 'connectionless'],
      th: 'เปรียบเทียบ `TCP` กับ `UDP` (Layer 4):\n• TCP: Connection-oriented (ทำ 3-Way Handshake) น่าเชื่อถือสูง ตรวจข้อมูลตกหล่นและส่งซ้ำ Header 20+ bytes เหมาะกับเว็บ (HTTP/HTTPS), อีเมล, ดาวน์โหลดไฟล์, SSH\n• UDP: Connectionless เร็วกว่า ความหน่วงต่ำ Header เล็ก 8 bytes ไม่ส่งซ้ำ เหมาะกับวิดีโอคอล สตรีมมิงสด เกมออนไลน์, VoIP และ DNS',
      en: '`TCP` vs. `UDP` (Layer 4):\n• TCP: Connection-oriented (3-Way Handshake), reliable ordered delivery, 20+ byte header — used for Web, Email, Downloads, SSH.\n• UDP: Connectionless, fast, low latency, 8-byte header, no retransmission — used for video calls, live streaming, gaming, VoIP, DNS.',
      url: 'devices-protocols.html',
      sourceTh: 'หน้าอุปกรณ์: ตารางเปรียบเทียบ TCP กับ UDP',
      sourceEn: 'Devices Page: TCP vs. UDP Table',
      followUpTh: ['Layer 4 ทำหน้าที่อะไร?', 'พอร์ตมาตรฐานมีอะไรบ้าง?'],
      followUpEn: ['What does Layer 4 do?', 'What are common ports?']
    },

    // --- 7. Security ---
    {
      id: 'cia-triad',
      specificity: 2,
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
      th: 'หลักการ CIA Triad ประกอบด้วย 3 เสาหลัก:\n• Confidentiality (ความลับ) — ป้องกันผู้ไม่มีสิทธิ์อ่านข้อมูล เช่น เข้ารหัส, HTTPS\n• Integrity (ความถูกต้องสมบูรณ์) — ป้องกันการปลอมแปลงข้อมูล เช่น Hash (SHA-256), Digital Signature\n• Availability (ความพร้อมใช้งาน) — ระบบพร้อมใช้งานเสมอ เช่น Backup, Load Balancer, ป้องกัน DDoS',
      en: 'The CIA Triad consists of 3 security pillars:\n• Confidentiality — prevents unauthorized disclosure (Encryption, HTTPS)\n• Integrity — ensures data is unaltered (SHA-256, Digital Signatures)\n• Availability — keeps systems online for authorized users (Backups, Load Balancing, DDoS defense)',
      url: 'security.html',
      sourceTh: 'หน้าความปลอดภัย: CIA Triad',
      sourceEn: 'Security Page: CIA Triad',
      followUpTh: ['ภัยคุกคามที่พบบ่อยมีอะไรบ้าง?', 'วิธีป้องกันเครือข่ายมีอะไรบ้าง?'],
      followUpEn: ['Common network threats?', 'How to defend a network?']
    },
    {
      id: 'threats',
      specificity: 2,
      keywords: ['phishing', 'ddos', 'mitm', 'man-in-the-middle', 'ransomware', 'malware', 'ภัยคุกคาม', 'การโจมตี', 'ดักฟัง'],
      th: 'ภัยคุกคามเครือข่ายที่พบบ่อยบนเว็บไซต์:\n• Phishing — หลอกลวงผ่านอีเมลหรือเว็บปลอมเพื่อขโมยรหัสผ่าน\n• DDoS — ส่งทราฟฟิกจำนวนมหาศาลจนระบบล่ม\n• Man-in-the-Middle (MitM) — ดักฟังหรือแก้ไขข้อมูลระหว่างทาง\n• Ransomware & Malware — เข้ารหัสไฟล์เรียกค่าไถ่หรือแพร่กระจายใน LAN',
      en: 'Common network threats on this site:\n• Phishing — fake emails/websites stealing credentials\n• DDoS — flooding a service with traffic until it crashes\n• Man-in-the-Middle (MitM) — eavesdropping or altering data in transit\n• Ransomware & Malware — encrypting files for ransom or spreading across a LAN',
      url: 'security.html',
      sourceTh: 'หน้าความปลอดภัย: ภัยคุกคามที่พบบ่อย',
      sourceEn: 'Security Page: Common Threats',
      followUpTh: ['วิธีป้องกันเครือข่ายมีอะไรบ้าง?', 'CIA Triad คืออะไร?'],
      followUpEn: ['Core network defenses?', 'What is CIA Triad?']
    },
    {
      id: 'defenses',
      specificity: 2,
      keywords: ['วิธีป้องกัน', 'ป้องกันเครือข่าย', 'vpn', 'wpa3', 'mfa', '2fa', 'ids', 'ips', 'defenses', 'patching'],
      th: 'แนวทางป้องกันเครือข่ายเบื้องต้นบนเว็บไซต์:\n• Firewall & IDS/IPS — คัดกรองพอร์ตและตรวจจับพฤติกรรมน่าสงสัยแบบเรียลไทม์\n• TLS / HTTPS & VPN — เข้ารหัสการสื่อสาร ป้องกันการดักฟัง\n• Wi-Fi WPA3 — ใช้มาตรฐานเข้ารหัสไร้สายรุ่นใหม่และรหัสผ่านที่รัดกุม\n• MFA / 2FA & Patching — ยืนยันตัวตนหลายชั้นและอัปเดตซอฟต์แวร์สม่ำเสมอ',
      en: 'Core network defenses covered:\n• Firewall & IDS/IPS — port filtering and real-time intrusion detection\n• TLS / HTTPS & VPN — encrypt traffic against eavesdropping\n• Wi-Fi WPA3 — modern wireless encryption with strong passphrases\n• MFA / 2FA & Patching — multi-factor authentication and regular updates',
      url: 'security.html',
      sourceTh: 'หน้าความปลอดภัย: แนวทางป้องกัน',
      sourceEn: 'Security Page: Core Defenses',
      followUpTh: ['CIA Triad คืออะไร?', 'แบบทดสอบมีกี่ข้อ?'],
      followUpEn: ['What is CIA Triad?', 'How many quiz questions?']
    },

    // --- 8. Quiz & Site Features ---
    {
      id: 'quiz-info',
      specificity: 2,
      keywords: ['แบบทดสอบ', 'ข้อสอบ', 'quiz', 'กี่ข้อ', '5 ตัวเลือก', 'ตรวจคะแนน', 'ทดสอบความรู้'],
      th: 'หน้าแบบทดสอบของเว็บไซต์มีข้อสอบปรนัย **5 ตัวเลือก (ก–จ) จำนวน 10 ข้อ** ครอบคลุมทุกบทเรียน พร้อมแถบแสดงความคืบหน้า ระบบตรวจคะแนนพร้อมเปอร์เซ็นต์ และคำอธิบายเฉลยรายข้อทันทีครับ',
      en: 'The Quiz page offers **10 multiple-choice questions (5 options A–E each)** covering all lessons, with a live progress badge, instant percentage scoring, and per-question explanations.',
      url: 'quiz.html',
      sourceTh: 'ไปที่หน้าแบบทดสอบ 10 ข้อ',
      sourceEn: 'Go to 10-Question Quiz',
      followUpTh: ['เว็บไซต์นี้มีหัวข้ออะไรบ้าง?', 'OSI มีกี่ชั้น?'],
      followUpEn: ['What topics are on this site?', 'How many layers in OSI?']
    },
    {
      id: 'site-features',
      specificity: 2,
      keywords: [
        'โหมดกลางคืน',
        'โหมดกลางวัน',
        'dark mode',
        'light mode',
        'เปลี่ยนภาษา',
        'ภาษาอังกฤษ',
        'ภาษาไทย',
        'เว็บไซต์นี้มีอะไร',
        'มีหน้าอะไรบ้าง',
        'หัวข้อทั้งหมด',
        'topics'
      ],
      th: 'เว็บไซต์ NetLearn TH มีทั้งหมด 5 หน้า:\n• หน้าหลัก — พื้นฐาน 5 องค์ประกอบ, PAN–WAN, โทโพโลยี (Bus/Star/Ring/Mesh)\n• OSI & TCP/IP — แบบจำลอง 7 ชั้น vs 4 ชั้น, PDU, Encapsulation\n• อุปกรณ์ & โปรโตคอล — Switch, Router, IPv4/IPv6, Subnet, พอร์ต, TCP vs UDP\n• ความปลอดภัย — CIA Triad, ภัยคุกคาม และวิธีป้องกัน\n• แบบทดสอบ — ข้อสอบปรนัย 5 ตัวเลือก 10 ข้อ\nรองรับโหมดกลางวัน/กลางคืน และสลับภาษาไทย/อังกฤษที่มุมขวาบนครับ',
      en: 'NetLearn TH includes 5 pages:\n• Home — 5 components, PAN–WAN, Topologies (Bus/Star/Ring/Mesh)\n• OSI & TCP/IP — 7 vs 4 layers, PDUs, Encapsulation\n• Devices & Protocols — Switch, Router, IPv4/IPv6, Subnetting, Ports, TCP vs UDP\n• Security — CIA Triad, Threats & Defenses\n• Quiz — 10 five-choice questions\nSupports Day/Night mode and Thai/English switching in the top-right bar.',
      url: 'index.html',
      sourceTh: 'ไปที่หน้าหลัก',
      sourceEn: 'Go to Home',
      followUpTh: ['LAN กับ WAN ต่างกันอย่างไร?', 'OSI มีกี่ชั้น?', 'Switch ต่างจาก Router อย่างไร?'],
      followUpEn: ['LAN vs WAN?', 'How many layers in OSI?', 'Switch vs Router?']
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
      subtitleOffline: 'โหมดออฟไลน์ • เฉพาะข้อมูลในเว็บ',
      subtitleOnline: 'เชื่อมต่อ Google Gemini AI แล้ว',
      apiBtn: '⚙️ API',
      topicsBtn: 'หัวข้อ',
      clearBtn: 'ล้าง',
      placeholder: 'พิมพ์คำถามเกี่ยวกับเครือข่ายคอมพิวเตอร์...',
      send: 'ส่ง',
      apiKeyLabel: 'Google Gemini API Key (เก็บเฉพาะในเครื่องของคุณ)',
      apiModelLabel: 'โมเดล Gemini',
      apiSave: 'บันทึกและเชื่อมต่อ',
      apiTest: 'ทดสอบการเชื่อมต่อ',
      apiRemove: 'ลบคีย์ (ใช้ออฟไลน์)',
      apiNote:
        'คีย์จะถูกเก็บไว้ใน localStorage ของเบราว์เซอร์คุณเท่านั้น ไม่ได้บันทึกไว้ในโค้ดหรือ GitHub • สร้างคีย์ฟรีได้ที่ Google AI Studio',
      apiStatusOffline: 'สถานะ: โหมดออฟไลน์ (ยังไม่ได้เชื่อมต่อ Google API Key)',
      apiStatusConnected: 'สถานะ: เชื่อมต่อ Google Gemini API แล้ว',
      apiTesting: 'กำลังทดสอบการเชื่อมต่อกับ Google Gemini API...',
      apiTestOk: 'เชื่อมต่อสำเร็จ! พร้อมตอบคำถามด้วย Google Gemini AI (เฉพาะข้อมูลในเว็บไซต์)',
      apiTestFail: 'เชื่อมต่อไม่สำเร็จ: ',
      apiFallbackNote: '(ไม่สามารถเรียก Google API ได้ จึงสลับมาใช้คำตอบแบบออฟไลน์แทน)',
      welcome:
        'สวัสดีครับ! ผมเป็นผู้ช่วยถาม-ตอบสำหรับเนื้อหาในเว็บไซต์นี้เท่านั้น ใช้งานได้ทันทีแบบออฟไลน์ หรือกดปุ่ม "⚙️ API" ด้านบนเพื่อเชื่อมต่อ Google Gemini API Key ของคุณครับ',
      greetingReply:
        'สวัสดีครับ! ลองถามคำถามเจาะจงเกี่ยวกับเนื้อหาในเว็บไซต์นี้ได้เลย เช่น "Switch ต่างจาก Router อย่างไร?", "Layer 3 ทำหน้าที่อะไร?", "พอร์ต 443 คืออะไร?" หรือกดปุ่ม "หัวข้อ" ด้านบนเพื่อดูหัวข้อทั้งหมดครับ',
      outOfScope:
        'ขออภัยครับ ระบบ Chatbot นี้ตอบคำถามได้เฉพาะเนื้อหาภายในเว็บไซต์เครือข่ายคอมพิวเตอร์ (NetLearn TH) เท่านั้น ไม่สามารถตอบเรื่องนอกเว็บไซต์ได้ กรุณาถามเกี่ยวกับเนื้อหาในเว็บไซต์หรือเลือกจากคำถามแนะนำด้านล่างครับ',
      defaultChips: [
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
      subtitleOffline: 'Offline Mode • Website-only answers',
      subtitleOnline: 'Connected to Google Gemini AI',
      apiBtn: '⚙️ API',
      topicsBtn: 'Topics',
      clearBtn: 'Clear',
      placeholder: 'Ask about any Computer Network topic here...',
      send: 'Send',
      apiKeyLabel: 'Google Gemini API Key (stored locally in your browser)',
      apiModelLabel: 'Gemini Model',
      apiSave: 'Save & Connect',
      apiTest: 'Test Connection',
      apiRemove: 'Remove Key (Offline)',
      apiNote:
        'Your key is stored only in your browser localStorage—never committed to GitHub. Get a key at Google AI Studio.',
      apiStatusOffline: 'Status: Offline Mode (No Google API Key configured)',
      apiStatusConnected: 'Status: Connected to Google Gemini API',
      apiTesting: 'Testing connection to Google Gemini API...',
      apiTestOk: 'Connected! Ready to answer with Google Gemini AI (website content only).',
      apiTestFail: 'Connection failed: ',
      apiFallbackNote: '(Could not reach Google API; fell back to offline site answer.)',
      welcome:
        'Hello! I answer questions strictly from this website’s Computer Network content. Use me offline right away, or click "⚙️ API" above to connect your Google Gemini API Key!',
      greetingReply:
        'Hi there! Ask me any specific question about this site—such as "Switch vs Router?", "What does Layer 3 do?", "What port does DNS use?"—or click "Topics" above to browse all covered topics.',
      outOfScope:
        'Sorry, this chatbot can only answer questions based on the Computer Network content on this website. Please ask about topics covered here or pick a suggested question below.',
      defaultChips: [
        'LAN vs WAN?',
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

  function normalizeQuery(raw) {
    return raw
      .trim()
      .toLowerCase()
      .replace(/ชั้นที่\s*([1-7])/g, 'layer $1')
      .replace(/ชั้น\s*([1-7])/g, 'layer $1')
      .replace(/\bl([1-7])\b/g, 'layer $1')
      .replace(/เราเตอร์/g, 'router')
      .replace(/สวิตช์/g, 'switch')
      .replace(/ฮับ/g, 'hub')
      .replace(/ไฟร์วอลล์/g, 'firewall')
      .replace(/โมเด็ม/g, 'modem')
      .replace(/พอร์ต/g, 'port')
      .replace(/ต่างกันอย่างไร|ต่างกันยังไง|แตกต่างกันอย่างไร|แตกต่าง/g, 'vs');
  }

  function matchKeyword(normalizedQuery, keyword) {
    const kw = keyword.toLowerCase();
    if (/^[a-z0-9\-\/\.]+$/.test(kw)) {
      const re = new RegExp(`(^|[^a-z0-9])${escapeRegExp(kw)}($|[^a-z0-9])`, 'i');
      return re.test(normalizedQuery);
    }
    return normalizedQuery.includes(kw);
  }

  function findWebsiteAnswer(rawQuery, lang) {
    const normalized = normalizeQuery(rawQuery);
    const rawLower = rawQuery.trim().toLowerCase();
    if (!normalized) return null;

    let bestItem = null;
    let bestScore = 0;

    for (const item of KNOWLEDGE_BASE) {
      let score = 0;
      let matchCount = 0;

      for (const kw of item.keywords) {
        if (matchKeyword(normalized, kw) || matchKeyword(rawLower, kw)) {
          matchCount += 1;
          score += kw.length >= 10 ? 4 : kw.length >= 6 ? 3 : kw.length >= 4 ? 2.2 : 1.8;
        }
      }

      if (matchCount > 0) {
        // Strongly favor specific entries over broad overviews when both match
        score += (item.specificity || 1) * 2.5;
        if (matchCount >= 2) {
          score += 1.2;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    }

    if (bestItem && bestScore >= 2.2) {
      return {
        id: bestItem.id,
        text: lang === 'en' ? bestItem.en : bestItem.th,
        url: bestItem.url,
        sourceLabel: lang === 'en' ? bestItem.sourceEn : bestItem.sourceTh,
        followUps: lang === 'en' ? bestItem.followUpEn : bestItem.followUpTh
      };
    }

    for (const greet of GREETINGS) {
      if (matchKeyword(normalized, greet) || matchKeyword(rawLower, greet)) {
        return {
          id: 'greeting',
          text: UI_TEXT[lang].greetingReply,
          url: null,
          sourceLabel: null,
          followUps: UI_TEXT[lang].defaultChips
        };
      }
    }

    return {
      id: 'out-of-scope',
      text: UI_TEXT[lang].outOfScope,
      url: null,
      sourceLabel: null,
      followUps: UI_TEXT[lang].defaultChips
    };
  }

  function buildWebsiteSystemPrompt(lang) {
    const contextText = KNOWLEDGE_BASE.map((item) => {
      const content = lang === 'en' ? item.en : item.th;
      return `[${item.id}] ${content}`;
    }).join('\n\n');

    if (lang === 'en') {
      return (
        'You are the NetLearn TH Computer Network website assistant.\n' +
        'STRICT RULES:\n' +
        '1. Answer ONLY using the website knowledge base provided below. Do NOT answer questions about topics outside this website (such as weather, cooking, sports, politics, travel, or unrelated coding).\n' +
        '2. If the user asks something outside this website, politely decline and state that you only answer questions about the Computer Network content on this website.\n' +
        '3. Reply concisely in English. Use bullet points starting with "• " and backticks `code` for technical terms/ports where helpful.\n\n' +
        'WEBSITE KNOWLEDGE BASE:\n' +
        contextText
      );
    }

    return (
      'คุณคือผู้ช่วยถาม-ตอบของเว็บไซต์สื่อการเรียนรู้เครือข่ายคอมพิวเตอร์ NetLearn TH\n' +
      'กฎสำคัญ (ต้องปฏิบัติตามอย่างเคร่งครัด):\n' +
      '1. ตอบคำถามโดยอ้างอิงจาก "ฐานความรู้ของเว็บไซต์" ด้านล่างนี้เท่านั้น ห้ามตอบเรื่องนอกเนื้อหาเว็บไซต์ (เช่น สภาพอากาศ ทำอาหาร กีฬา การเมือง ท่องเที่ยว หรือเรื่องที่ไม่เกี่ยวข้อง)\n' +
      '2. หากผู้ใช้ถามเรื่องนอกเหนือจากเนื้อหาในเว็บไซต์ ให้ปฏิเสธอย่างสุภาพว่าคุณตอบได้เฉพาะเนื้อหาภายในเว็บไซต์เครือข่ายคอมพิวเตอร์ (NetLearn TH) เท่านั้น\n' +
      '3. ตอบเป็นภาษาไทยที่กระชับ ชัดเจน อ่านง่าย ใช้หัวข้อย่อยขึ้นต้นด้วย "• " และครอบศัพท์เทคนิคหรือพอร์ตด้วย `code` ตามความเหมาะสม\n\n' +
      'ฐานความรู้ของเว็บไซต์:\n' +
      contextText
    );
  }

  async function askGeminiAPI(question, lang, apiKey, model, chatHistory) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`;

    const recentTurns = (chatHistory || []).slice(-6).map((entry) => ({
      role: entry.sender === 'user' ? 'user' : 'model',
      parts: [{ text: entry.text }]
    }));

    // Ensure the latest user message is included
    const contents = [
      ...recentTurns,
      { role: 'user', parts: [{ text: question }] }
    ];

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: buildWebsiteSystemPrompt(lang) }]
        },
        contents,
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 512
        }
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const errMsg =
        (data && data.error && data.error.message) ||
        `HTTP ${response.status}`;
      throw new Error(errMsg);
    }

    const candidateText =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts
        ? data.candidates[0].content.parts
            .map((p) => p.text || '')
            .join('')
            .trim()
        : '';

    if (!candidateText) {
      throw new Error('Empty response from Gemini API');
    }

    return candidateText;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { findWebsiteAnswer, buildWebsiteSystemPrompt, KNOWLEDGE_BASE };
    return;
  }

  function getTimeStamp() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function appendFormattedInline(container, text) {
    // Safely render `code` and **bold** spans without innerHTML injection
    const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
    parts.forEach((part) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        const codeEl = document.createElement('code');
        codeEl.textContent = part.slice(1, -1);
        container.appendChild(codeEl);
      } else if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        const strongEl = document.createElement('strong');
        strongEl.textContent = part.slice(2, -2);
        container.appendChild(strongEl);
      } else if (part) {
        container.appendChild(document.createTextNode(part));
      }
    });
  }

  function renderRichText(container, text) {
    const lines = text.split('\n');
    let currentList = null;

    lines.forEach((line) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('• ')) {
        if (!currentList) {
          currentList = document.createElement('ul');
          currentList.className = 'chatbot-msg-list';
          container.appendChild(currentList);
        }
        const li = document.createElement('li');
        appendFormattedInline(li, trimmed.slice(2));
        currentList.appendChild(li);
      } else {
        currentList = null;
        const p = document.createElement('div');
        appendFormattedInline(p, line);
        container.appendChild(p);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const getLang = () =>
      document.documentElement.lang === 'en' ? 'en' : 'th';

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
        <div class="chatbot-header-actions">
          <button type="button" class="chatbot-icon-btn" id="chatbot-api-btn"></button>
          <button type="button" class="chatbot-icon-btn" id="chatbot-topics-btn"></button>
          <button type="button" class="chatbot-icon-btn" id="chatbot-clear-btn"></button>
          <button type="button" class="chatbot-close" id="chatbot-close" aria-label="Close">&times;</button>
        </div>
      </div>
      <div class="chatbot-settings" id="chatbot-settings">
        <div>
          <label for="chatbot-api-key-input" id="chatbot-api-key-label"></label>
          <input type="password" id="chatbot-api-key-input" placeholder="AIza..." autocomplete="off" />
        </div>
        <div>
          <label for="chatbot-api-model-select" id="chatbot-api-model-label"></label>
          <select id="chatbot-api-model-select">
            ${SUPPORTED_MODELS.map((m) => `<option value="${m}">${m}</option>`).join('')}
          </select>
        </div>
        <div class="chatbot-settings-actions">
          <button type="button" class="chatbot-settings-btn primary" id="chatbot-api-save"></button>
          <button type="button" class="chatbot-settings-btn" id="chatbot-api-test"></button>
          <button type="button" class="chatbot-settings-btn danger" id="chatbot-api-remove"></button>
        </div>
        <div class="chatbot-settings-status" id="chatbot-api-status"></div>
        <div class="chatbot-settings-note">
          <span id="chatbot-api-note"></span>
          <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">aistudio.google.com/apikey</a>
        </div>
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
    const apiBtn = document.getElementById('chatbot-api-btn');
    const topicsBtn = document.getElementById('chatbot-topics-btn');
    const clearBtn = document.getElementById('chatbot-clear-btn');
    const closeBtn = document.getElementById('chatbot-close');
    const settingsEl = document.getElementById('chatbot-settings');
    const apiKeyLabel = document.getElementById('chatbot-api-key-label');
    const apiKeyInput = document.getElementById('chatbot-api-key-input');
    const apiModelLabel = document.getElementById('chatbot-api-model-label');
    const apiModelSelect = document.getElementById('chatbot-api-model-select');
    const apiSaveBtn = document.getElementById('chatbot-api-save');
    const apiTestBtn = document.getElementById('chatbot-api-test');
    const apiRemoveBtn = document.getElementById('chatbot-api-remove');
    const apiStatusEl = document.getElementById('chatbot-api-status');
    const apiNoteEl = document.getElementById('chatbot-api-note');
    const messagesEl = document.getElementById('chatbot-messages');
    const chipsEl = document.getElementById('chatbot-chips');
    const formEl = document.getElementById('chatbot-form');
    const inputEl = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');

    const getApiKey = () => {
      try {
        return (localStorage.getItem(API_KEY_STORAGE) || '').trim();
      } catch (_) {
        return '';
      }
    };

    const getApiModel = () => {
      try {
        const saved = localStorage.getItem(API_MODEL_STORAGE);
        return saved && SUPPORTED_MODELS.includes(saved) ? saved : DEFAULT_MODEL;
      } catch (_) {
        return DEFAULT_MODEL;
      }
    };

    const updateApiStatusUI = (customMsg, stateClass) => {
      const lang = getLang();
      const t = UI_TEXT[lang];
      const hasKey = Boolean(getApiKey());
      const model = getApiModel();

      apiBtn.classList.toggle('connected', hasKey);
      subtitleEl.textContent = hasKey
        ? `${t.subtitleOnline} (${model})`
        : t.subtitleOffline;

      apiStatusEl.classList.remove('ok', 'err');
      if (customMsg) {
        apiStatusEl.textContent = customMsg;
        if (stateClass) apiStatusEl.classList.add(stateClass);
      } else if (hasKey) {
        apiStatusEl.textContent = `${t.apiStatusConnected} (${model})`;
        apiStatusEl.classList.add('ok');
      } else {
        apiStatusEl.textContent = t.apiStatusOffline;
      }
    };

    let history = [];
    let activeChips = null;

    const saveHistory = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-30)));
      } catch (_) {
        // Ignore storage errors in restricted modes
      }
    };

    const loadHistory = () => {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch (_) {
        // Ignore parse errors
      }
      return [];
    };

    const renderMessageNode = (entry) => {
      const msg = document.createElement('div');
      msg.className = `chatbot-msg ${entry.sender}`;

      if (entry.sender === 'bot') {
        renderRichText(msg, entry.text);
      } else {
        msg.textContent = entry.text;
      }

      if (entry.url && entry.sourceLabel) {
        const link = document.createElement('a');
        link.className = 'chatbot-source';
        link.href = entry.url;
        link.textContent = `${entry.sourceLabel} →`;
        msg.appendChild(link);
      }

      if (entry.time) {
        const meta = document.createElement('span');
        meta.className = 'chatbot-msg-meta';
        meta.textContent = entry.time;
        msg.appendChild(meta);
      }

      messagesEl.appendChild(msg);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return msg;
    };

    const renderChips = (chipList) => {
      const lang = getLang();
      const list = chipList && chipList.length ? chipList : UI_TEXT[lang].defaultChips;
      activeChips = list;
      chipsEl.innerHTML = '';
      list.forEach((chipText) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chatbot-chip';
        chip.textContent = chipText;
        chip.addEventListener('click', () => handleQuestion(chipText));
        chipsEl.appendChild(chip);
      });
    };

    const showTyping = () => {
      const typing = document.createElement('div');
      typing.className = 'chatbot-typing';
      typing.innerHTML =
        '<span class="chatbot-dot"></span><span class="chatbot-dot"></span><span class="chatbot-dot"></span>';
      messagesEl.appendChild(typing);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return typing;
    };

    const handleQuestion = async (questionText) => {
      const trimmed = questionText.trim();
      if (!trimmed) return;
      const lang = getLang();
      const previousHistory = history.slice();

      const userEntry = {
        sender: 'user',
        text: trimmed,
        time: getTimeStamp()
      };
      history.push(userEntry);
      renderMessageNode(userEntry);
      saveHistory();

      const typingEl = showTyping();
      const apiKey = getApiKey();
      const model = getApiModel();
      const localMatch = findWebsiteAnswer(trimmed, lang);

      if (apiKey) {
        try {
          const aiText = await askGeminiAPI(
            trimmed,
            lang,
            apiKey,
            model,
            previousHistory
          );
          typingEl.remove();
          const botEntry = {
            sender: 'bot',
            text: aiText,
            url: localMatch && localMatch.url ? localMatch.url : null,
            sourceLabel:
              localMatch && localMatch.sourceLabel ? localMatch.sourceLabel : null,
            time: getTimeStamp()
          };
          history.push(botEntry);
          renderMessageNode(botEntry);
          saveHistory();
          if (localMatch && localMatch.followUps) {
            renderChips(localMatch.followUps);
          }
          return;
        } catch (err) {
          typingEl.remove();
          const fallbackText = localMatch
            ? `${localMatch.text}\n${UI_TEXT[lang].apiFallbackNote}`
            : `${UI_TEXT[lang].apiTestFail}${err.message}`;
          const botEntry = {
            sender: 'bot',
            text: fallbackText,
            url: localMatch ? localMatch.url : null,
            sourceLabel: localMatch ? localMatch.sourceLabel : null,
            time: getTimeStamp()
          };
          history.push(botEntry);
          renderMessageNode(botEntry);
          saveHistory();
          updateApiStatusUI(`${UI_TEXT[lang].apiTestFail}${err.message}`, 'err');
          return;
        }
      }

      window.setTimeout(() => {
        typingEl.remove();
        if (localMatch) {
          const botEntry = {
            sender: 'bot',
            text: localMatch.text,
            url: localMatch.url,
            sourceLabel: localMatch.sourceLabel,
            time: getTimeStamp()
          };
          history.push(botEntry);
          renderMessageNode(botEntry);
          saveHistory();
          if (localMatch.followUps) {
            renderChips(localMatch.followUps);
          }
        }
      }, 220);
    };

    const renderWelcome = () => {
      const lang = getLang();
      messagesEl.innerHTML = '';
      renderMessageNode({
        sender: 'bot',
        text: UI_TEXT[lang].welcome,
        time: getTimeStamp()
      });
    };

    const syncLanguageUI = () => {
      const lang = getLang();
      const t = UI_TEXT[lang];
      fab.textContent = t.fab;
      titleEl.textContent = t.title;
      apiBtn.textContent = t.apiBtn;
      topicsBtn.textContent = t.topicsBtn;
      clearBtn.textContent = t.clearBtn;
      apiKeyLabel.textContent = t.apiKeyLabel;
      apiModelLabel.textContent = t.apiModelLabel;
      apiSaveBtn.textContent = t.apiSave;
      apiTestBtn.textContent = t.apiTest;
      apiRemoveBtn.textContent = t.apiRemove;
      apiNoteEl.textContent = t.apiNote + ' ';
      inputEl.placeholder = t.placeholder;
      sendBtn.textContent = t.send;

      apiKeyInput.value = getApiKey();
      apiModelSelect.value = getApiModel();
      updateApiStatusUI();

      renderChips(t.defaultChips);
      if (history.length === 0) {
        renderWelcome();
      }
    };

    const togglePanel = (forceOpen) => {
      const isOpen =
        typeof forceOpen === 'boolean'
          ? panel.classList.toggle('open', forceOpen)
          : panel.classList.toggle('open');
      fab.setAttribute('aria-expanded', String(isOpen));
      try {
        sessionStorage.setItem(OPEN_STATE_KEY, isOpen ? '1' : '0');
      } catch (_) {
        // Ignore
      }
      if (isOpen) {
        inputEl.focus();
      }
    };

    fab.addEventListener('click', () => togglePanel());
    closeBtn.addEventListener('click', () => togglePanel(false));

    apiBtn.addEventListener('click', () => {
      settingsEl.classList.toggle('open');
      if (settingsEl.classList.contains('open')) {
        apiKeyInput.focus();
      }
    });

    apiSaveBtn.addEventListener('click', () => {
      const key = apiKeyInput.value.trim();
      const model = apiModelSelect.value;
      try {
        if (key) {
          localStorage.setItem(API_KEY_STORAGE, key);
        } else {
          localStorage.removeItem(API_KEY_STORAGE);
        }
        localStorage.setItem(API_MODEL_STORAGE, model);
      } catch (_) {
        // Ignore storage errors
      }
      updateApiStatusUI();
    });

    apiTestBtn.addEventListener('click', async () => {
      const lang = getLang();
      const t = UI_TEXT[lang];
      const key = apiKeyInput.value.trim();
      const model = apiModelSelect.value;
      if (!key) {
        updateApiStatusUI(t.apiStatusOffline, 'err');
        return;
      }
      updateApiStatusUI(t.apiTesting);
      try {
        await askGeminiAPI(
          lang === 'en' ? 'What is LAN?' : 'LAN คืออะไร?',
          lang,
          key,
          model,
          []
        );
        try {
          localStorage.setItem(API_KEY_STORAGE, key);
          localStorage.setItem(API_MODEL_STORAGE, model);
        } catch (_) {
          // Ignore
        }
        updateApiStatusUI(t.apiTestOk, 'ok');
      } catch (err) {
        updateApiStatusUI(`${t.apiTestFail}${err.message}`, 'err');
      }
    });

    apiRemoveBtn.addEventListener('click', () => {
      apiKeyInput.value = '';
      try {
        localStorage.removeItem(API_KEY_STORAGE);
      } catch (_) {
        // Ignore
      }
      updateApiStatusUI();
    });

    topicsBtn.addEventListener('click', () => {
      const lang = getLang();
      handleQuestion(lang === 'en' ? 'What topics are on this site?' : 'เว็บไซต์นี้มีอะไรบ้าง?');
    });

    clearBtn.addEventListener('click', () => {
      history = [];
      saveHistory();
      renderWelcome();
      renderChips(UI_TEXT[getLang()].defaultChips);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && panel.classList.contains('open')) {
        togglePanel(false);
        fab.focus();
      }
    });

    formEl.addEventListener('submit', (event) => {
      event.preventDefault();
      const q = inputEl.value;
      inputEl.value = '';
      handleQuestion(q);
    });

    // Restore chat history across pages
    history = loadHistory();
    syncLanguageUI();
    if (history.length > 0) {
      messagesEl.innerHTML = '';
      history.forEach((entry) => renderMessageNode(entry));
    }

    try {
      if (sessionStorage.getItem(OPEN_STATE_KEY) === '1') {
        togglePanel(true);
      }
    } catch (_) {
      // Ignore
    }

    window.addEventListener('netlearn:langchange', syncLanguageUI);
  });
})();
