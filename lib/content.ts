export type Treatment = {
  slug: string;
  name: string;
  short: string;
  description: string;
  definition: string;
  symptoms: string[];
  causes: string;
  evaluation: string;
  approaches: string;
  laser: string;
  urgent: string;
  source: string;
  sources?: { label: string; url: string }[];
  color: string;
};
export const treatments: Treatment[] = [
  {
    slug: "varicose-veins",
    name: "Varicose Veins Treatment",
    short: "Varicose Veins",
    description:
      "Professional evaluation and treatment options for visible or enlarged veins, heaviness, swelling, aching, or related concerns.",
    definition:
      "Varicose veins are enlarged, twisted veins, commonly in the legs. They can cause discomfort, although not every visible vein needs treatment.",
    symptoms: [
      "Visible, enlarged veins",
      "Aching or heavy legs",
      "Ankle swelling or itchy skin",
    ],
    causes:
      "Changes in vein valves can affect blood flow. Age, family history, pregnancy and prolonged standing can increase the likelihood.",
    evaluation:
      "Your clinician reviews symptoms and examines your legs. A duplex ultrasound may help assess blood flow and plan care.",
    approaches:
      "Options may include symptom management, clinically prescribed compression, thermal ablation, foam sclerotherapy or surgery.",
    laser:
      "Endovenous laser treatment uses heat to close a selected vein. An assessment determines whether this or another approach is suitable.",
    urgent:
      "Seek urgent care for bleeding veins. Sudden leg swelling or pain also needs prompt medical assessment.",
    source: "https://www.nhs.uk/conditions/varicose-veins/",
    color: "teal",
  },
  {
    slug: "fistula-fissure",
    name: "Fistula / Fissure Treatment",
    short: "Fistula / Fissure",
    description:
      "Private evaluation and treatment guidance for symptoms associated with anal fistulas and anal fissures.",
    definition:
      "An anal fistula is a channel between the anal canal and nearby skin, often following an abscess. An anal fissure is a small tear at the anal opening. They are different conditions and need individual assessment.",
    symptoms: [
      "Recurring discharge, swelling or irritation",
      "Sharp pain during or after bowel movements",
      "Small amounts of bright red blood",
    ],
    causes:
      "A fistula commonly develops after an anal abscess. A fissure can be linked to hard stools, constipation or frequent diarrhoea. Other causes may need investigation.",
    evaluation:
      "A clinician reviews your symptoms and examines the area with your consent. Imaging such as MRI may be advised for a fistula, while further assessment depends on the findings.",
    approaches:
      "Fistula treatment may include fistulotomy, a seton or a sphincter-preserving procedure. Fissure care may include stool-softening measures, prescribed topical treatment, injections or surgery for selected persistent cases.",
    laser:
      "Laser closure may be discussed for selected fistulas. Laser is not a routine first-line fissure treatment. Your clinician should explain suitability, evidence, risks and alternatives.",
    urgent:
      "Fever with worsening pain, redness or swelling may indicate an abscess and needs prompt care. Heavy or ongoing bleeding and severe pain also require urgent medical assessment.",
    source: "https://www.nhs.uk/conditions/anal-fistula/",
    sources: [
      {
        label: "NHS: Anal fistula",
        url: "https://www.nhs.uk/conditions/anal-fistula/",
      },
      {
        label: "NHS: Anal fissure",
        url: "https://www.nhs.uk/conditions/anal-fissure/",
      },
    ],
    color: "blue",
  },
  {
    slug: "piles-hemorrhoids",
    name: "Piles / Hemorrhoids Treatment",
    short: "Piles / Hemorrhoids",
    description:
      "Private consultation and treatment options for hemorrhoid-related discomfort, swelling, itching, bleeding, or related symptoms.",
    definition:
      "Hemorrhoids are enlarged vascular cushions in or around the anus. Internal and external hemorrhoids affect different areas.",
    symptoms: [
      "Itching or discomfort",
      "Lumps or swelling",
      "Bright red bleeding after bowel movements",
    ],
    causes:
      "Straining, constipation, pregnancy and increasing age can contribute. Bleeding should not automatically be attributed to hemorrhoids.",
    evaluation:
      "Your clinician reviews symptoms and may examine the area. Additional investigations depend on your history and findings.",
    approaches:
      "Options include bowel habit changes, medicines, banding, other outpatient procedures or surgery depending on severity.",
    laser:
      "Laser-based procedures may be discussed in selected cases. Compare their evidence, benefits, risks and alternatives with your clinician.",
    urgent:
      "Seek emergency care for heavy or continuous bleeding or severe pain. Fever or discharge needs prompt assessment.",
    source: "https://www.nhs.uk/conditions/piles-haemorrhoids/",
    color: "rose",
  },
];
export const benefits = [
  [
    "Specialized Care",
    "Focused care for varicose veins, fistula/fissure, and piles/hemorrhoids.",
  ],
  [
    "Modern Treatment Approach",
    "Modern medical techniques where clinically appropriate.",
  ],
  [
    "Confidential Consultation",
    "A private environment for discussing sensitive concerns.",
  ],
  [
    "Patient-Focused Care",
    "Clear communication guided by your individual needs.",
  ],
  [
    "Professional Guidance",
    "Support to understand the available options and next steps.",
  ],
  ["Follow-Up Support", "Appropriate guidance before and after treatment."],
];
export const journey = [
  ["Contact Us", "Call, WhatsApp, or submit our consultation form."],
  [
    "Free Consultation",
    "Speak privately with our team and explain your concerns.",
  ],
  [
    "Medical Evaluation",
    "A qualified healthcare professional can evaluate your condition and discuss appropriate options.",
  ],
  [
    "Treatment & Follow-Up",
    "If treatment is recommended, discuss preparation, risks, recovery, and follow-up.",
  ],
];
export const generalFAQs = [
  [
    "What does the free consultation include?",
    "The free consultation call offers initial counselling and guidance about next steps. It does not replace an in-person medical assessment. Ask the team about any charges for examinations, tests or treatment.",
  ],
  [
    "Do I need to choose a treatment before contacting you?",
    "No. You can discuss your concerns first. A qualified healthcare professional can explain the options after assessing your circumstances.",
  ],
  [
    "Is laser treatment suitable for everyone?",
    "No. Suitability depends on the condition, examination findings and individual circumstances. Other approaches may be more appropriate.",
  ],
  [
    "Will my enquiry be private?",
    "We aim to handle enquiries respectfully and confidentially. Share only the information needed for a callback; avoid sending medical records through this form.",
  ],
];
export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  author: string;
  featuredImage: string;
  featuredImageAlt: string;
  seoTitle?: string;
  seoDescription?: string;
  sections: { heading: string; text: string; items?: string[] }[];
  treatment?: string;
};
export const formatArticleDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
export const articles: Article[] = [
  {
    slug: "fistula-fissure-treatment",
    title: "Fistula / Fissure Treatment: Symptoms, Diagnosis and Care Options",
    category: "Fistula / Fissure",
    excerpt:
      "Understand the difference between an anal fistula and fissure, common symptoms, diagnosis and treatment options.",
    date: "2026-12-11",
    author: "Dr Deepak Thapa Magar",
    featuredImage: "/images/dr-deepak-hero-approved.webp",
    featuredImageAlt: "Dr Deepak Thapa Magar at Deepsara Clinic",
    seoTitle: "Fistula / Fissure Treatment | Deepsara Clinic",
    seoDescription:
      "Learn the difference between fistula and fissure, common symptoms, diagnosis and treatment options at Deepsara MultiSPECIALITY Clinic.",
    treatment: "fistula-fissure",
    sections: [
      {
        heading: "What is an anal fissure?",
        text: "An anal fissure is a small tear in the skin or lining near the anus. It may develop after passing a hard stool, constipation or repeated diarrhoea.",
        items: [
          "Sharp pain during bowel movements",
          "Burning pain that continues afterward",
          "Bright-red blood on toilet paper or in the toilet",
          "Spasm or tightness around the anal muscles",
        ],
      },
      {
        heading: "What is an anal fistula?",
        text: "An anal fistula is a small channel between the bowel and the skin near the anus. It commonly develops after an anal abscess drains but leaves a tunnel behind.",
        items: [
          "Repeated swelling near the anus",
          "Throbbing or constant pain",
          "Pus, blood or unpleasant-smelling discharge",
          "Skin irritation",
          "Fever or redness if an abscess is present",
        ],
      },
      {
        heading: "Fistula and fissure: what is the difference?",
        text: "A fissure is a tear. A fistula is a tunnel, often linked to a previous infection. Severe pain during and after passing stool with bright-red bleeding may occur with a fissure. Repeated discharge from a small opening near the anus may suggest a fistula. Symptoms can overlap with piles, abscesses and other conditions, so self-diagnosis is unreliable.",
      },
      {
        heading: "How is the problem diagnosed?",
        text: "During a consultation, the clinician may ask about your symptoms, bowel habits, previous abscesses or procedures, bowel conditions and any changes in bowel control. A gentle examination may be enough for some fissures. Fistulas may need imaging or examination under anaesthesia. The right treatment depends on the diagnosis, location and your general health.",
      },
      {
        heading: "Fistula / fissure treatment options",
        text: "Treatment is selected according to the condition and your examination findings.",
      },
      {
        heading: "Treatment for an anal fissure",
        text: "A clinician may recommend measures to keep stools soft, warm baths, prescription creams or a procedure if the fissure is persistent or keeps returning. Do not use prescription creams or laxatives without appropriate medical advice.",
        items: [
          "Fibre and fluids to help keep stools soft",
          "Treatment for constipation",
          "Warm baths for comfort",
          "Prescription creams that support healing or relax the anal muscles",
          "A procedure or surgery for selected persistent fissures",
        ],
      },
      {
        heading: "Treatment for an anal fistula",
        text: "Fistula treatment may involve treating an abscess or active infection, a fistulotomy for selected fistulas, a seton or another staged procedure. Other techniques are chosen according to the fistula’s path and the muscles involved. Laser or minimally invasive treatment may suit some patients, but it is not appropriate for every fistula or fissure.",
        items: [
          "Treatment of an abscess or active infection",
          "Fistulotomy for selected fistulas",
          "A seton or another staged procedure",
          "Sphincter-preserving techniques when clinically appropriate",
        ],
      },
      {
        heading: "When should you seek medical advice?",
        text: "Arrange a consultation if you have persistent pain, bleeding, discharge, a recurring lump or symptoms that interfere with work and daily life. Seek urgent medical care for severe pain with fever or chills, rapidly increasing swelling, heavy bleeding, black stools or feeling very unwell.",
      },
      {
        heading: "Practical steps while waiting for assessment",
        text: "These steps may improve comfort, but they do not replace diagnosis or treatment.",
        items: [
          "Drink enough water",
          "Include fibre-rich foods if they suit you",
          "Avoid straining or delaying bowel movements",
          "Keep the area gently clean and dry",
          "Do not squeeze a lump or try to drain it yourself",
        ],
      },
      {
        heading: "Frequently asked questions",
        text: "Many fissures improve with non-surgical care. Fistulas more often require a procedure, but the recommended approach depends on the individual case. Piles, fissures, abscesses and fistulas can all cause pain or bleeding, so an examination is important. Laser or minimally invasive treatment may be considered in selected cases, but suitability must be assessed by a surgeon. Recurrent pain, bleeding, swelling or discharge deserves professional assessment.",
      },
      {
        heading: "Book a consultation",
        text: "At DEEPSARA MultiSPECIALITY AND LASER CLINIC, Dr Deepak Thapa Magar can discuss your symptoms, examine the problem and explain suitable treatment options. Book a consultation to begin a private conversation.",
      },
    ],
  },
  {
    slug: "laser-varicose-vein-treatment",
    title: "Laser Treatment for Varicose Vein: What Patients Should Know",
    category: "Varicose Veins",
    excerpt:
      "Learn how laser treatment for varicose vein concerns is assessed, what the procedure involves and which questions to ask before deciding.",
    date: "2026-12-09",
    author: "Dr Deepak Thapa Magar",
    featuredImage: "/images/dr-deepak-hero-approved.webp",
    featuredImageAlt: "Dr Deepak Thapa Magar at Deepsara Clinic",
    seoTitle: "Laser Treatment for Varicose Vein | Deepsara Clinic",
    seoDescription:
      "Learn about laser treatment for varicose vein concerns, assessment, recovery and questions to ask at Deepsara Clinic in Nepal.",
    treatment: "varicose-veins",
    sections: [
      {
        heading: "What are varicose veins?",
        text: "Varicose veins are enlarged, twisted veins, usually in the legs. They may cause visible bulging veins, aching, heaviness, swelling or itching. Some visible veins cause no symptoms, while persistent or worsening symptoms deserve an assessment.",
      },
      {
        heading: "What is laser treatment for varicose vein concerns?",
        text: "Laser treatment for varicose vein concerns, also called endovenous laser treatment or EVLT, uses a thin catheter and ultrasound guidance to apply laser energy inside a selected vein. The energy closes that vein so blood can travel through healthier veins.",
      },
      {
        heading: "Who should consider an assessment?",
        text: "People with ongoing leg pain, heaviness, swelling, skin changes, recurrent symptoms or a painful hard vein may benefit from professional evaluation. Teachers, cooks, barbers, doctors, nurses and traffic or police workers should mention how standing or sitting affects their symptoms.",
      },
      {
        heading: "How is treatment planned?",
        text: "A clinician reviews your symptoms and medical history. A duplex ultrasound may be used to confirm the diagnosis, assess blood flow and plan treatment. Laser treatment is not suitable for everyone; other options may include foam sclerotherapy or surgery.",
      },
      {
        heading: "What happens during and after the procedure?",
        text: "Your clinician explains the procedure, anaesthetic, activity guidance and follow-up before treatment. Temporary bruising, tightness or tenderness can occur. Recovery varies, so follow the instructions given for walking, compression, wound care and returning to work.",
      },
      {
        heading: "Questions to ask before deciding",
        text: "Ask why the treatment is recommended, what alternatives are available, what investigations you need, what recovery may involve, what risks to watch for, how much it will cost and who to contact after the procedure.",
      },
      {
        heading: "Frequently asked questions",
        text: "Is it painful? Local anaesthetic is commonly used, although pressure or temporary tenderness may occur. Can veins return? New veins or symptoms may develop later. How much does it cost? The cost depends on your assessment, investigations and treatment plan, so request an individualized estimate.",
      },
    ],
  },
  {
    slug: "understanding-varicose-veins",
    title: "Understanding Varicose Veins",
    category: "Varicose Veins",
    excerpt:
      "A clear introduction to vein concerns and the value of a professional assessment.",
    date: "2026-10-03",
    author: "Deepsara Clinic Team",
    featuredImage: "/images/dr-deepak-hero-approved.webp",
    featuredImageAlt: "Dr Deepak Thapa Magar at Deepsara Clinic",
    seoTitle: "Understanding Varicose Veins | Deepsara Clinic",
    seoDescription:
      "Learn about varicose vein symptoms, evaluation and treatment conversations from the Deepsara Clinic team.",
    treatment: "varicose-veins",
    sections: [
      {
        heading: "Start with an assessment",
        text: "Visible veins alone do not tell you which treatment you need. A consultation is an opportunity to explain how your concerns affect your daily life.",
      },
      {
        heading: "Make the conversation useful",
        text: "Note when your discomfort occurs, how long it has been present, and what questions you want to ask. Your clinician can explain whether further evaluation is appropriate.",
      },
    ],
  },
  {
    slug: "common-symptoms-of-hemorrhoids",
    title: "Common Symptoms of Hemorrhoids",
    category: "Piles / Hemorrhoids",
    excerpt:
      "A short guide to itching, swelling, discomfort and bleeding, and when to seek advice.",
    date: "2026-10-03",
    author: "Deepsara Clinic Team",
    featuredImage: "/images/dr-deepak-hero-approved.webp",
    featuredImageAlt: "Dr Deepak Thapa Magar at Deepsara Clinic",
    treatment: "piles-hemorrhoids",
    sections: [
      {
        heading: "Common signs and symptoms",
        text: "Hemorrhoids may cause itching, discomfort, a lump or swelling, and bright red bleeding after a bowel movement. Other conditions can cause similar symptoms, so an assessment is important.",
      },
      {
        heading: "When to seek advice",
        text: "Speak with a healthcare professional if symptoms persist or you notice bleeding. Seek urgent care for heavy or continuous bleeding or severe pain.",
      },
    ],
  },
  {
    slug: "what-is-an-anal-fissure",
    title: "What Is an Anal Fissure?",
    category: "Fissure",
    excerpt:
      "A simple introduction to anal fissures, common symptoms and available treatment options.",
    date: "2026-10-03",
    author: "Deepsara Clinic Team",
    featuredImage: "/images/dr-deepak-hero-approved.webp",
    featuredImageAlt: "Dr Deepak Thapa Magar at Deepsara Clinic",
    treatment: "fistula-fissure",
    sections: [
      {
        heading: "What is an anal fissure?",
        text: "An anal fissure is a small tear at the anal opening. It can cause sharp pain during a bowel movement, burning afterwards and a small amount of bright red blood.",
      },
      {
        heading: "Common causes",
        text: "Hard stools, constipation or frequent diarrhoea may contribute. Pain or bleeding can have other causes, so a professional assessment is important.",
      },
      {
        heading: "Treatment options",
        text: "Treatment may include steps to soften stools, prescribed creams, injections or a procedure for selected persistent fissures. A clinician can explain what is suitable for you.",
      },
    ],
  },
  {
    slug: "understanding-anal-fistula",
    title: "Understanding Anal Fistula",
    category: "Fistula",
    excerpt: "What to discuss when seeking guidance for a possible fistula.",
    date: "2026-10-03",
    author: "Deepsara Clinic Team",
    featuredImage: "/images/dr-deepak-hero-approved.webp",
    featuredImageAlt: "Dr Deepak Thapa Magar at Deepsara Clinic",
    treatment: "fistula-fissure",
    sections: [
      {
        heading: "Explain your concerns",
        text: "Tell the clinician about the duration of symptoms and any previous assessments or procedures. You can ask for an explanation of each examination before giving consent.",
      },
      {
        heading: "Ask about the options",
        text: "Treatment planning is individual. Ask about the proposed procedure, its alternatives, possible risks and how the team will support follow-up.",
      },
    ],
  },
  {
    slug: "questions-before-a-medical-procedure",
    title: "Questions to Ask Before a Medical Procedure",
    category: "Laser Treatment",
    excerpt:
      "A practical checklist for understanding suitability, risks and alternatives.",
    date: "2026-10-03",
    author: "Deepsara Clinic Team",
    featuredImage: "/images/dr-deepak-hero-approved.webp",
    featuredImageAlt: "Dr Deepak Thapa Magar discussing treatment options",
    sections: [
      {
        heading: "Understand the recommendation",
        text: "Ask: Why is this procedure recommended for me? What are the alternatives, including waiting? What evidence supports this approach?",
      },
      {
        heading: "Plan for afterwards",
        text: "Ask about anaesthesia, possible complications, costs, recovery guidance, follow-up appointments and who to contact if you have concerns. Request information in a form you can review.",
      },
    ],
  },
  {
    slug: "your-first-consultation",
    title: "What to Expect During Your First Consultation",
    category: "Patient Education",
    excerpt: "Simple ways to prepare for a private, productive conversation.",
    date: "2026-10-03",
    author: "Deepsara Clinic Team",
    featuredImage: "/images/dr-deepak-hero-approved.webp",
    featuredImageAlt: "Dr Deepak Thapa Magar at Deepsara Clinic",
    sections: [
      {
        heading: "Prepare your questions",
        text: "Make a short list of your questions. For a clinical appointment, bring a medication list and relevant reports if the clinic requests them. Avoid uploading records to a marketing form.",
      },
      {
        heading: "Take your time",
        text: "Ask for unfamiliar terms to be explained. A consultation helps you understand next steps; it does not require you to commit to a procedure. You can ask about costs before proceeding.",
      },
    ],
  },
];
