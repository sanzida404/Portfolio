// ===== EDIT THIS FILE to update your portfolio. Image paths missing => placeholder shows automatically. =====
const D = {
nav: [["About","about"],["News","news"],["Projects","projects"],["Experience","experience"],["Research","research"],["Skills","skills"],["Achievements","achievements"],["Contact","contact"]],
keypoints: ["Full-Stack Developer","AI & Medical Research","UI/UX Design","STEM Educator"],
objective: "I’m a Computer Science and Engineering undergraduate who turns ideas into thoughtful, practical digital products. I build full-stack applications and AI-driven tools, with a focus on clear interfaces, reliable functionality, and responsible machine learning. Research, teaching, and hands-on projects have strengthened how I solve problems and communicate technical ideas. I bring curiosity, care, and a strong sense of ownership to my work. I’m also interested in pursuing higher education, especially to deepen my knowledge of artificial intelligence and large language models (LLMs).",
education: [
 {degree:"B.Sc. in Computer Science and Engineering", school:"Southeast University, Dhaka", year:"2023 – 2027", result:"CGPA 3.85 / 4.00"},
 {degree:"Higher Secondary Certificate · Science", school:"Shaheed Ramiz Uddin Cantonment College", year:"2022", result:"GPA 5.00 / 5.00"},
 {degree:"Secondary School Certificate · Science", school:"Badda Alatunnessa Higher Secondary School", year:"2020", result:"GPA 5.00 / 5.00"}
],

// Keep updates in chronological order; new updates go at the end of this list.
news: [
 {date:"2026", title:"Champion at Techathon Nationals & Rover Summit 2026", text:"Won 1st place in both the Hackathon and Poster Presentation segments at IUT."},
 {date:"2026", title:"Paper submitted to QPAIN 2026", text:"Explainable nested cross-validated ensemble for Type-2 diabetes classification."},
 {date:"2026", title:"Undergraduate thesis in progress", text:"OtoCare AI: explainable otoscopic image analysis with RAG."}
],

projects: [
 {title:"AIPFA – AI Personal Finance Assistant", text:"Full-stack finance platform with budgets, dashboards, AI assistance and receipt scanning. Secure auth, Docker deployment, multi-format report exports.", tags:["Node.js","Docker","Turso","AI"], live:"https://aipfa.me/", github:"https://github.com/sanzida404/AIPFA", imgs:["assets/img/projects/aipfa-1.png","assets/img/projects/aipfa-2.png","assets/img/projects/aipfa-3.png","assets/img/projects/aipfa-4.png"]},
 {title:"Taste Around – Street Food Discovery", text:"Explore global street food on an interactive Leaflet map, with recipes, shopping lists, and a food-lover community with posts, reviews and messaging.", tags:["Leaflet","Node.js","Vercel","Upstash Redis"], live:"https://taste-around.vercel.app/", github:"https://github.com/sanzida404/Taste-Around", imgs:["assets/img/projects/taste-1.png","assets/img/projects/taste-2.png","assets/img/projects/taste-3.png","assets/img/projects/taste-4.png","assets/img/projects/taste-5.png","assets/img/projects/taste-6.png","assets/img/projects/taste-7.png","assets/img/projects/taste-8.png","assets/img/projects/taste-9.png","assets/img/projects/taste-10.png","assets/img/projects/taste-11.png","assets/img/projects/taste-12.png","assets/img/projects/taste-13.png","assets/img/projects/taste-14.png"]},
 {title:"Smart Office Energy Monitoring (Team of 4)", text:"Real-time monitoring of 15 lights and fans with occupancy-based AI auto-off, energy waste analytics, RAG chatbot and Discord bot.", tags:["ChromaDB","RAG","Groq","Discord Bot"], github:"https://github.com/fhrahid/team2rjs", imgs:["assets/img/projects/energy-1.png","assets/img/projects/energy-2.png","assets/img/projects/energy-3.png"]},
 {title:"SEUvoice – University Social Platform", text:"Figma design of a student social app with feeds, messaging, group chats and a full admin panel with interactive prototypes.", tags:["Figma","UI/UX"], live:"https://www.figma.com/proto/inNNsHNxvaLqPCfbnjd0pK/SEUvoice?page-id=254%3A28&node-id=295-467&viewport=928%2C350%2C0.13&t=njqTowMxwSokaEwH-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=295%3A467", github:"https://github.com/sanzida404/SEUvoice", imgs:["assets/img/projects/seuvoice-1.png","assets/img/projects/seuvoice-2.png","assets/img/projects/seuvoice-3.png","assets/img/projects/seuvoice-4.png","assets/img/projects/seuvoice-5.png","assets/img/projects/seuvoice-6.png","assets/img/projects/seuvoice-7.png"]},
 {title:"3D Shoot Game – SEU Corridor Explorer", text:"First-person 3D zombie shooter in C++ and OpenGL with chase AI, collisions and a three-floor difficulty system.", tags:["C++","OpenGL"], github:"https://github.com/sanzida404/3D-Shoot-Game", imgs:["assets/img/projects/game-1.png","assets/img/projects/game-2.png","assets/img/projects/game-3.png"]},
 {title:"Line Following Robot (LFR)", text:"Embedded systems course project built on my own: a line-following robot.", tags:["Embedded","Robotics"], imgs:["assets/img/projects/lfr-1.jpeg","assets/img/projects/lfr-2.mp4"]},
 {title:"Exam Hall Attendance Management", text:"Menu-driven attendance system in 8086 Assembly with duplicate detection, search/delete and room/course-wise reports.", tags:["8086 Assembly","EMU8086"], github:"https://github.com/Nusrat-Nawal/Exam-hall-Attendance-Management-System", imgs:["assets/img/projects/attendance-1.png","assets/img/projects/attendance-2.png","assets/img/projects/attendance-3.png"]}
],

experience: [
 {role:"STEM Educator & Visual Content Designer", org:"The Tech Lab, Dhaka", date:"Apr 2024 – Feb 2025", points:["Delivered STEM sessions to school students under the Oporajita project with Phulki and Save the Children.","Guided students through hands-on STEM activities.","Designed social media visuals, banners and digital graphics."], imgs:["assets/img/experience/techlab-1.jpg"]},
 {role:"After-School Program Assistant", org:"SEMC · BAF Shaheen", date:"Volunteer experience", points:["Assisted children with technical components and activities in the SEMC after-school program at BAF Shaheen."], imgs:["assets/img/experience/baf-shaheen-assistant.jpeg"]},
 {role:"Private Tutor", org:"SSC & HSC Candidates", date:"Class 11 – 3rd year of university (~7 years)", points:["Taught SSC and HSC candidates consistently for around seven years.","Built strong communication and mentoring skills."], imgs:["assets/img/experience/tutor-study.jpg"], animate:false},
 {role:"Science Club & Math Club Representative", org:"Shaheed Ramiz Uddin Cantonment College", date:"College years", points:["Represented students in both clubs.","Helped with club events and activities."], imgs:["assets/img/experience/math-science-club.jpeg"], animate:false},
 {role:"IT Department Member (Social Media Design)", org:"Cultural Club, Southeast University", date:"~6 months", points:["Designed many social media posters for club pages.","One of the posters was published in a newspaper."], imgs:["assets/img/experience/it-department-1.png","assets/img/experience/it-department-2.png"]}
],

research: [
 {title:"An Explainable Nested Cross-Validated Ensemble for Type-2 Diabetes Classification Using a Bangladeshi Clinical Dataset", status:"In submission · QPAIN 2026", text:"Conference paper on an explainable ensemble approach built on a Bangladeshi clinical dataset."},
 {title:"An Explainable and Uncertainty-Aware Deep Learning Framework with Retrieval-Augmented Generation for Otoscopic Images", status:"Undergraduate thesis · In progress", text:"Explainable multi-task AI for ear disease classification, abnormal region detection and tympanic membrane segmentation. Uses transfer learning (ResNet, EfficientNet, ConvNeXt, ViT), a custom OtoNet-X architecture, medical RAG, confidence calibration and Grad-CAM heatmaps, to be released as the OtoCare AI web app."},
 {title:"An Explainable Hybrid ML Framework with Domain-Informed Feature Engineering and Ensemble Learning for Gallstone Disease Prediction", status:"Manuscript", text:"Hybrid explainable ML framework for gallstone disease prediction.", show:false}
],

skills: [
 ["Frontend",["HTML","CSS","JavaScript","React","React Native","Leaflet"]],
 ["Backend & Data",["Node.js","MySQL","Turso","Upstash Redis","ChromaDB","Vercel Functions"]],
 ["AI / ML",["Deep Learning","Transfer Learning","Ensemble ML","Explainable AI (Grad-CAM)","RAG","LLM Chatbots (Groq)"]],
 ["Languages & Systems",["C++","OpenGL","8086 Assembly","JavaScript"]],
 ["Design & Media",["UI/UX","Figma","Graphic Design","Video Editing","Creative Content"]],
 ["DevOps & Tools",["Docker","Render","Vercel","Git & GitHub"]],
 ["Languages",["Bengali (Native)","English (Fluent)","Japanese (Basic)"]],
 ["Soft Skills",["Teaching & Mentoring","Public Speaking","Research Presentation","Teamwork"]]
],

// varsity first, college after
achievements: [
 {title:"Champion – Techathon Nationals & Rover Summit 2026", rank:"1st · Hackathon & Poster", org:"IUT Robotics Society, Islamic University of Technology", text:"Won both segments (Teams 2R.JS and The Outliers). Covered by 15 media outlets including The Business Standard and Dhaka Post.", imgs:["assets/img/achievements/techathon-1.jpg","assets/img/achievements/techathon-2.jpg","assets/img/achievements/techathon-3.jpg","assets/img/achievements/techathon-4.jpeg","assets/img/achievements/techathon-5.jpeg","assets/img/achievements/techathon-6.jpeg"]},
 {title:"Finalist – Research Odyssey 2.0", rank:"Finalist", org:"AUST Research and Publication Club", text:"Selected for the Research Poster Pitch segment.", imgs:["assets/img/achievements/odyssey-1.jpeg","assets/img/achievements/odyssey-2.jpeg","assets/img/achievements/odyssey-3.jpeg"]},
 {title:"Top Finalist – 3-Minute Thesis, SciBlitz 2.0", rank:"Top Finalist", org:"IEEE CUET Student Branch", text:"Recognized for research presentation and science communication.", imgs:["assets/img/achievements/3mt-certificate.png"], animate:false},
 {title:"Inter Cantonment Math Olympiad", rank:"3rd Place", org:"Organized by SRCC Math Club", text:"College-level achievement.", imgs:["assets/img/achievements/math-1.jpeg","assets/img/achievements/math-2.jpeg"]},
 {title:"Brainstorming 2021 – Science Talk", rank:"Runner-up", org:"SRCC Science Club", text:"Science talk segment of the Brainstorming 2021 festival.", imgs:["assets/img/achievements/brainstorming-1.jpeg","assets/img/achievements/brainstorming-2.jpeg","assets/img/achievements/brainstorming-3.jpeg"]},
 {title:"Brainstorming 2021 – Fiction Writing", rank:"Winner", org:"SRCC Science Club", text:"Fiction writing segment of the same festival.", imgs:["assets/img/achievements/brainstorming-1.jpeg","assets/img/achievements/brainstorming-2.jpeg","assets/img/achievements/brainstorming-3.jpeg"]},
 {title:"Creative Dialogue Writing – SUPER SIX MIX", rank:"1st Place", org:"SRCCEC · 3rd Intra College English Language Festival 2021", text:"Won the creative dialogue writing segment.", imgs:["assets/img/achievements/dialogue-1.jpg"], animate:false}
],

contact: [
 {icon:"✉", label:"Email", value:"sanzidashormi30@gmail.com", href:"https://mail.google.com/mail/?view=cm&to=sanzidashormi30@gmail.com"},
 {icon:"💼", label:"LinkedIn", value:"sanzida-islam", href:"https://www.linkedin.com/in/sanzida-islam-961964400"},
 {icon:"🐙", label:"GitHub", value:"sanzida404 (Shormi)", href:"https://github.com/sanzida404"}
]
};
