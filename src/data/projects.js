export const PROJECT_CATEGORIES = [
  {
    id: "web-apps",
    name: "Web Apps",
    fullName: "Web Applications & Platforms",
    description:
      "Production-ready web applications built with modern frontend and backend technologies.",
    image:
      "https://res.cloudinary.com/dksfpirc6/image/upload/v1771135545/jclothing_iow31y.webp",
    color: "#6366f1",
    projects: [
      {
        id: 1,
        name: "Jobright",
        fullName: "Production Job Application Tracker",
        description:
          "Jobright is a high-performance, full-stack job application tracker and career pipeline manager built to streamline the job search with an interactive drag-and-drop Kanban interface, secure authentication, and cloud-native document vaulting.",
        tech: [
          "Next.js",
          "Firestore",
          "Better-Auth",
          "Tailwind CSS",
          "Cloudinary",
          "Vercel",
        ],
        githubLink:
          "https://github.com/janithwijethunga/Job-Application-Tracker",
        image:
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1791716654/jobright_w0zjvn.png",
        liveLink: "https://jobright.janithwijethunga.me/",
      },
      {
        id: 2,
        name: "Courier Service Management System",
        fullName: "Logistics Management System",
        description:
          "The courier part of the Online Enclosed Polytunnel Management (OEPM) system, a group project. I built driver management, delivery management and real-time driver tracking.",
        tech: ["MongoDB", "Express.js", "React", "Node.js"],
        githubLink: "https://github.com/AnjanaTinush/OEPM_System",
        image:
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1771135528/oepm_f4ft2g.webp",
      },
      {
        id: 3,
        name: "Jclothing Ecommerce Platform",
        fullName: "Ecommerce Web Application Frontend",
        description:
          "User-friendly interface for browsing products, managing cart, and seamless checkout experience.",
        tech: ["React"],
        githubLink: "https://github.com/janithwijethunga/JClothing",
        image:
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1771135545/jclothing_iow31y.webp",
      },
      {
        id: 4,
        text1: "Final-Year Research Project",
        name: "RFID-Based IoT Robot for Cucumber Polytunnels",
        fullName: "Autonomous Plant Identification & Precision Spraying",
        description:
          "Final-year research project by a 4-member team. An autonomous robot that follows a line through the polytunnel, identifies each cucumber plant by RFID, detects its leaves with a custom YOLOv8 model, and sprays only when downy or powdery mildew is found.",
        tech: [
          "ESP32",
          "Arduino",
          "YOLOv8",
          "FastAPI",
          "Firebase",
          "React Native",
        ],
        githubLink: "https://github.com/SulanaPeiris/polycrop",
        image:
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079050/2026_04_12_20_13_IMG_4726_wpdlhf.png",
        imageArray: [
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079050/2026_04_12_20_13_IMG_4726_wpdlhf.png",
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079048/2026_02_25_11_10_IMG_2649_ow2xsw.jpg",
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079036/2026_03_03_16_25_IMG_2910_ysboes.jpg",
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079035/2026_03_09_11_33_IMG_3124_iwgkkw.jpg",
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079035/2026_03_09_11_33_IMG_3129_xchscf.jpg",
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079035/2026_03_09_11_33_IMG_3122_xtvm4a.jpg",
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079031/2026_03_09_11_33_IMG_3119_duixlz.jpg",
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079030/2026_03_09_11_33_IMG_3109_xomh7d.jpg",
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795079030/2026_03_05_15_40_IMG_4725_punyp8.jpg",
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1795078165/2026_03_09_11_33_IMG_3124_ngnv8p.jpg",
        ],
        overview:
          "For our final-year research project at SLIIT, our 4-member team developed an autonomous RFID-based IoT robot for disease monitoring and precision spraying in cucumber polytunnels. Checking tall, vertically grown cucumber plants by hand is slow, and spraying the whole polytunnel wastes chemicals. My part was building the robot and the leaf detection model. I built the robot as a modular mobile platform using an ESP32 microcontroller and Arduino. IR sensors let it follow a line through the polytunnel on its own, and an MFRC522 RFID reader links each plant to its own digital health record. To inspect leaves at different heights, I built a stepper-driven vertical gantry that carries a phone camera. I trained a custom YOLOv8 model  to detect cucumber leaves in the phone's images. The detected leaves are then checked by the team's disease model for downy mildew and powdery mildew. The result is sent to the robot through Firebase Firestore, and if disease is found, the robot sprays the plant using two spray bottles and a servo-controlled nozzle. If no decision arrives in time, it does not spray. My teammates developed the React Native app used to capture images and view results.",
      },
    ],
  },
  {
    id: "mobile-apps",
    name: "Mobile Apps",
    fullName: "Mobile Application Development",
    description:
      "Immersive and high-performance native and cross-platform mobile applications.",
    image:
      "https://res.cloudinary.com/dksfpirc6/image/upload/v1771135537/brick_scimaj.webp",
    color: "#00adb5",
    projects: [
      {
        id: 1,
        name: "BrickBlaster Mania",
        fullName: "Mobile Game Application",
        description:
          "Bounce the ball to break bricks, track score, manage 3 lives, and store high-scores in Kotlin/Android Studio.",
        tech: ["Kotlin", "Android Studio"],
        githubLink: "https://github.com/janithwijethunga/The-Brick-Blaster",
        image:
          "https://res.cloudinary.com/dksfpirc6/image/upload/v1771135537/brick_scimaj.webp",
      },
    ],
  },
];
