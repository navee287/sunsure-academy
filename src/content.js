// =====================================================================
//  CONTENT FILE  -  change the words of your website here.
//  Only edit the text between the quote marks "like this".
//  Photos: put the picture in  public/photos  with the exact file name shown.
//  Each photo is used only ONE time on the website.
// =====================================================================

export const content = {
  // ---------- Name and menu ----------
  siteName: "Sunsure",
  logo: "logo.png", // logo in the top strip: file public/logo.png (replace it to change the logo)
  menu: [
    ["About", "#about"],
    ["Classes", "#classes"],
    ["After Class 12", "#level2"],
    ["Gallery", "#gallery"],
  ],
  applyButton: "Apply",


  // ---------- Top banner (big photo) ----------
  hero: {
    photo: "hero.jpg", // PHOTO 1: big photo at the top
    small: "Education for everyone",
    headline: "Where every child gets a fair chance to shine",
    text: "Sunsure aims to make advanced education and structured guidance accessible to students who may have limited resources: support across school classes, preparation for competitive and entrance examinations, and personal development.",
    button1: "See our classes",
    button2: "Our motto",
  },

  // ---------- Three small boxes under the banner ----------
  quick: [
    ["🌱", "Level 1", "School students, Classes 4 to 12", "#classes"],
    ["🎓", "Level 2", "After Class 12", "#level2"],
    ["💬", " live sessions", "#level2"],
  ],

  // ---------- About / Motto ----------
  about: {
    photo: "about.jpg", // PHOTO 2: teacher or classroom picture
    small: "Our motto",
    title: "Education should never depend on what a family can afford",
    motto: "To provide advanced educational support to students from economically weaker backgrounds, with a focus on Classes 5–12.",
    text: "Expert teachers, serving officers and a caring team guide each student, so no member of our family needs to buy a course anywhere else.",
  },

  // ---------- Level 1: one card for each class ----------
  classesSection: { small: "Level 1 · School students", title: "Find your class", readMore: "Learn more →" },
  classes: [
    { label: "Classes 4 & 5", photo: "class-4-5.jpg", // PHOTO 3
      points: ["Preparation for entrance examinations of Navodaya School, Sainik School, RMS and RIMC."] },
    { label: "Classes 6 & 7", photo: "class-6-7.jpg", // PHOTO 4
      points: ["School syllabus, basic concepts for higher-exam preparation like Medical, Engineering, UPSC, NDA, CDS, CAT, etc.",
        "Motivational and skill-development classes", "Spoken-English skills", "Interaction with officers",
        "Technology (computer and AI) skill", "Moral and Discipline classes"] },
    { label: "Classes 8 & 9", photo: "class-8-9.jpg", // PHOTO 5
      points: ["School syllabus, basic and advanced concepts", "Presentation and spoken-English skills", "Interaction with officers",
        "Physical activities with a professional trainer (army officers) for preparation for physical tests relevant to examinations such as NDA, Army and CAPFs",
        "Technology (computer and AI) skill", "Moral and Discipline classes"] },
    { label: "Class 10", photo: "class-10.jpg", // PHOTO 6
      points: ["School syllabus for board exam", "Advanced concepts and physical activities", "Interaction with officers"] },
    { label: "Class 11", photo: "class-11.jpg", // PHOTO 7
      points: ["Advanced concepts for NDA and other equivalent examinations", "Physical activities", "Interview preparation"] },
    { label: "Class 12", photo: "class-12.jpg", // PHOTO 8
      closed: true, closedText: "Closed for 2027",
      points: ["Admissions not available for the year 2027."] },
  ],

  // ---------- Video (middle of the website) ----------
  // Video file: public/video/sunsure.mp4   Cover picture: public/video/sunsure-poster.jpg
  video: {
    small: "See Sunsure in action",
    title: "A short look at Sunsure",
    file: "sunsure.mp4",
    poster: "sunsure-poster.jpg",
  },

  // ---------- Numbers that count up ----------
  counters: [
    [9, "Classes covered"],
    [6, "Subject areas"],
    [1, "Hour live, every day"],
    [26, "Max age for Level 2"],
  ],

  // ---------- Level 2: after Class 12 ----------
  level2: {
    small: "Level 2 · After Class 12",
    title: "Ready for the big exams",
    rule: "Only for students after Class 12, up to a maximum age of 26 years. Students above this age are not permitted in the study group; they are allowed only for work.",
    tabNames: ["Guidance", "Subjects", "Activities"],
    guidance: ["Graduation and subject-related guidance", "UPSC, State PCS, CLAT, UGC NET", "Competitive exams like SSC, Bank, DSSB, NTPC etc."],
    subjects: [
      ["Maths and Reasoning", "For SSC, CSAT and all other competitive exams."],
      ["History, Polity and Geography", "For UPSC, State PCS, SSC and other competitive exams."],
      ["Current Affairs", "For UPSC, State PCS, SSC and other competitive exams."],
      ["Science and Technology", "For UPSC, State PCS, SSC and other competitive exams."],
      ["Economics", "For UPSC, State PCS and other competitive exams."],
      ["Other subjects", "Covered as per the requirements of our family."],
    ],
    activities: [
      "A daily one-hour live interaction session with students", "Routine follow-up with students", "Guidance on time management",
      "Questions and answers with students", "Motivational classes by IAS, IPS officers", "Interview preparation",
      "Personality development", "Monitoring of grouping classes",
      "Physical activity training, yoga classes, dietician interaction (for student and family members)",
    ],
  },

  // ---------- Photo gallery (4 different photos) ----------
  gallery: {
    title: "Life at Sunsure",
    items: [
      { photo: "gallery-students.jpg", caption: "Students learning together" }, // PHOTO 9
      { photo: "gallery-army.jpg", caption: "Army cadets" },                    // PHOTO 10
      { photo: "gallery-sports.jpg", caption: "Sports and cricket" },           // PHOTO 11
      { photo: "gallery-teachers.jpg", caption: "Our teachers" },               // PHOTO 12
    ],
  },

  // ---------- Apply box (yellow) ----------
  // Yellow box at the bottom of the home page. Its button opens the Apply page.
  apply: {
    title: "Join the Sunsure family",
    text: "No member of our family needs to purchase any course from any other place. Those who have already joined a course elsewhere may continue there until completion, and also join our classes if needed.",
    button: "Apply now",
  },

  // ---------- Apply page (opens when someone clicks an Apply button) ----------
  // The form is in the folder  public/forms  (a PDF to download and a picture to show)
  applyPage: {
    back: "← Back to home",
    small: "Apply to Sunsure",
    title: "Download the registration form",
    intro: "Download the form, fill it in, and send it to us by email.",
    steps: [
      "Download this form and print it.",
      "Fill it in. The student and parent both sign.",
      "Send the filled form to the email below.",
    ],
    formPdf: "Sunsure-Registration-Form.pdf",
    formImage: "Sunsure-Registration-Form.jpg",
    downloadTitle: "Download this form",
    downloadButton: "Download this form",
    afterText: "After filling the form, send it to this email:",
    email: "sunsurestudy@gmail.com", 
    emailSubject: "Sunsure Registration Form",
    contact: "Managed by Smriti Kupale | 7067541874 • 7870150107",
  },

  footer: "Sunsure Academy · Education for everyone",
};
