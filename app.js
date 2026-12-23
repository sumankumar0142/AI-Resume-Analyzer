// Initialize Lucide icons & PDF.js worker
lucide.createIcons();
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

// Comprehensive Tech & SWE Skill Dictionary for NLP Matching
const TECH_DICTIONARY = [
  "python", "c++", "java", "javascript", "typescript", "sql", "html", "css",
  "react", "node.js", "fastapi", "flask", "django", "rest api", "websockets",
  "machine learning", "deep learning", "scikit-learn", "shap", "explainable ai",
  "pandas", "numpy", "nlp", "llm", "generative ai", "git", "github", "docker",
  "aws", "linux", "mongodb", "postgresql", "mysql", "tailwind", "data structures",
  "algorithms", "oop", "oops", "operating systems", "computer networks", "dbms",
  "ci/cd", "agile", "unit testing", "pytest", "cybersecurity", "anomaly detection"
];

const ACTION_VERBS = [
  "engineered", "developed", "built", "architected", "implemented", "designed",
  "optimized", "automated", "deployed", "integrated", "reduced", "improved",
  "analyzed", "trained", "created", "led", "streamlined", "solved"
];

// DOM Elements
const resumeFileInput = document.getElementById("resumeFile");
const dropZone = document.getElementById("dropZone");
const fileStatus = document.getElementById("fileStatus");
const resumeTextEl = document.getElementById("resumeText");
const jdTextEl = document.getElementById("jdText");
const apiKeyInput = document.getElementById("apiKeyInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearJdBtn = document.getElementById("clearJdBtn");

// File Upload & Drag-Drop Handlers
resumeFileInput.addEventListener("change", (e) => {
  if (e.target.files.length > 0) handleFileUpload(e.target.files[0]);
});

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("border-cyan-400", "bg-slate-900");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("border-cyan-400", "bg-slate-900");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("border-cyan-400", "bg-slate-900");
  if (e.dataTransfer.files.length > 0) handleFileUpload(e.dataTransfer.files[0]);
});

async function handleFileUpload(file) {
  fileStatus.textContent = `Parsing: ${file.name}...`;
  fileStatus.className = "text-xs text-cyan-400 font-medium";

  try {
    if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let extractedText = "";

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const strings = content.items.map((item) => item.str);
        extractedText += strings.join(" ") + "\n";
      }

      resumeTextEl.value = extractedText.trim();
      fileStatus.textContent = `Loaded: ${file.name} (${pdf.numPages} page)`;
      fileStatus.className = "text-xs text-emerald-400 font-medium";
    } else {
      const text = await file.text();
      resumeTextEl.value = text.trim();
      fileStatus.textContent = `Loaded: ${file.name}`;
      fileStatus.className = "text-xs text-emerald-400 font-medium";
    }
  } catch (err) {
    console.error(err);
    fileStatus.textContent = "Error reading PDF";
    fileStatus.className = "text-xs text-rose-400 font-medium";
  }
}

// Load Sample Demo Data
sampleBtn.addEventListener("click", () => {
  resumeTextEl.value = `Suman Kumar
Software Engineer | Python, C++, FastAPI, React, Machine Learning
GitHub: github.com/sumankumar0142 | LinkedIn: linkedin.com/in/sumankumar

SUMMARY
Final-year Computer Science Engineering student proficient in Python and C++. Experienced in building real-time full-stack web applications and Explainable AI systems.

TECHNICAL SKILLS
Languages: Python, C++, Java, SQL, JavaScript, HTML, CSS
Frameworks & AI: FastAPI, React, WebSockets, Scikit-Learn, SHAP, Pandas, NumPy
Tools & Core: Git, GitHub, Linux, Data Structures, Algorithms, OOP, DBMS, REST API

PROJECTS
Explainable Multi-Agent AI for Network Threat Detection
- Engineered a 5-agent threat detection framework using Python, FastAPI, and React to monitor network traffic in real time with sub-2s WebSocket latency.
- Integrated Random Forest and Isolation Forest models achieving 94% detection accuracy across known attacks and zero-day anomalies.
- Implemented SHAP feature attribution and automated firewall mitigation rules.

CODING PRACTICE
- Solved 250+ Data Structures and Algorithms problems in C++ and Python across LeetCode and GeeksforGeeks.`;

  jdTextEl.value = `Software Development Engineer (SDE - Fresher / 2027 Batch)
We are looking for a strong Software Engineer with hands-on programming skills in Python, C++, or Java.
Requirements:
- Strong foundation in Data Structures, Algorithms, OOP, DBMS, and Computer Networks.
- Experience building backend REST APIs using FastAPI, Flask, or Node.js and frontend interfaces in React or JavaScript.
- Familiarity with SQL databases, Git, GitHub, and Docker or Linux environments.
- Bonus: Exposure to Machine Learning, NLP, or Cloud deployment (AWS).`;

  fileStatus.textContent = "Sample SWE Resume Loaded";
  fileStatus.className = "text-xs text-cyan-400 font-medium";
  runAnalysis();
});

clearJdBtn.addEventListener("click", () => {
  jdTextEl.value = "";
});

analyzeBtn.addEventListener("click", runAnalysis);

// Core ATS & AI Analysis Engine
async function runAnalysis() {
  const resumeRaw = resumeTextEl.value.trim();
  const jdRaw = jdTextEl.value.trim();

  if (!resumeRaw) {
    alert("Please upload a Resume PDF or paste resume text first!");
    return;
  }

  const resumeLower = resumeRaw.toLowerCase();
  const jdLower = jdRaw.toLowerCase();

  // 1. Extract JD Required Skills (or fallback to general SWE skills if JD is empty)
  let targetSkills = TECH_DICTIONARY.filter((skill) =>
    jdLower ? containsToken(jdLower, skill) : false
  );
  if (targetSkills.length === 0) {
    targetSkills = ["python", "c++", "sql", "git", "github", "data structures", "algorithms", "rest api", "react", "linux"];
  }

  // 2. Compare Against Resume
  const matchedSkills = [];
  const missingSkills = [];

  targetSkills.forEach((skill) => {
    if (containsToken(resumeLower, skill)) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  // Also capture bonus skills present in resume
  const bonusSkills = TECH_DICTIONARY.filter(
    (skill) => containsToken(resumeLower, skill) && !matchedSkills.includes(skill)
  );

  // 3. Quantified Impact & Action Verb Detection
  const metricMatches = resumeRaw.match(/\b\d+(\.\d+)?(%|\+|x|ms|s|k|mb|gb)\b/gi) || [];
  const uniqueMetrics = [...new Set(metricMatches)];
  const usedVerbs = ACTION_VERBS.filter((verb) => containsToken(resumeLower, verb));

  // 4. Section Completeness Audit
  const checks = [
    { label: "GitHub / Portfolio Link Included", pass: /github\.com/i.test(resumeRaw) },
    { label: "LinkedIn / Contact Details Present", pass: /linkedin\.com|@/i.test(resumeRaw) },
    { label: "Projects Section Detected", pass: /project/i.test(resumeLower) },
    { label: "Technical Skills Section Detected", pass: /skill/i.test(resumeLower) },
    { label: "Education Credentials Present", pass: /b\.e|b\.tech|bachelor|university|cgpa|gpa/i.test(resumeLower) },
    { label: "Strong Action Verbs Used (4+)", pass: usedVerbs.length >= 4 }
  ];

  // 5. Weighted ATS Score Calculation (0 - 100)
  const skillScore = (matchedSkills.length / Math.max(targetSkills.length, 1)) * 55;
  const sectionScore = (checks.filter((c) => c.pass).length / checks.length) * 25;
  const impactScore = Math.min(uniqueMetrics.length * 4, 20);
  const totalScore = Math.min(Math.round(skillScore + sectionScore + impactScore), 100);

  // Update UI Metrics
  updateDashboardUI({
    totalScore,
    matchedSkills: [...matchedSkills, ...bonusSkills.slice(0, 6)],
    missingSkills,
    targetCount: targetSkills.length,
    matchedTargetCount: matchedSkills.length,
    metricsCount: uniqueMetrics.length,
    checks
  });

  // 6. Optional Gemini API Enhancement if key is provided
  const apiKey = apiKeyInput.value.trim();
  if (apiKey) {
    await fetchGeminiInsights(apiKey, resumeRaw, jdRaw, missingSkills);
  }
}

function containsToken(text, keyword) {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");
  return regex.test(text);
}

function updateDashboardUI(data) {
  // Animate Score Ring
  const circumference = 213.6;
  const offset = circumference - (data.totalScore / 100) * circumference;
  const scoreCircle = document.getElementById("scoreCircle");
  const scoreValue = document.getElementById("scoreValue");
  const scoreVerdict = document.getElementById("scoreVerdict");

  scoreCircle.style.strokeDashoffset = offset;
  scoreValue.textContent = `${data.totalScore}%`;

  if (data.totalScore >= 80) {
    scoreCircle.setAttribute("stroke", "#10b981");
    scoreVerdict.textContent = "Strong ATS Match";
    scoreVerdict.className = "text-sm font-bold text-emerald-400 mt-0.5";
  } else if (data.totalScore >= 60) {
    scoreCircle.setAttribute("stroke", "#06b6d4");
    scoreVerdict.textContent = "Good — Needs Tuning";
    scoreVerdict.className = "text-sm font-bold text-cyan-400 mt-0.5";
  } else {
    scoreCircle.setAttribute("stroke", "#f59e0b");
    scoreVerdict.textContent = "Low Keyword Match";
    scoreVerdict.className = "text-sm font-bold text-amber-400 mt-0.5";
  }

  // Counts
  document.getElementById("matchedCount").textContent = data.matchedTargetCount;
  document.getElementById("totalJdSkills").textContent = `/ ${data.targetCount} JD skills`;
  document.getElementById("metricsCount").textContent = data.metricsCount;

  // Matched Badges
  const matchedEl = document.getElementById("matchedSkillsContainer");
  matchedEl.innerHTML = data.matchedSkills.length
    ? data.matchedSkills
        .map(
          (s) =>
            `<span class="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">${s.toUpperCase()}</span>`
        )
        .join("")
    : `<span class="text-xs text-slate-500">No technical keywords detected.</span>`;

  // Missing Badges
  const missingEl = document.getElementById("missingSkillsContainer");
  missingEl.innerHTML = data.missingSkills.length
    ? data.missingSkills
        .map(
          (s) =>
            `<span class="px-2.5 py-1 rounded-md text-xs font-medium bg-rose-500/10 text-rose-300 border border-rose-500/20">+ ${s.toUpperCase()}</span>`
        )
        .join("")
    : `<span class="text-xs text-emerald-400">All target JD keywords are covered!</span>`;

  // Section Audit List
  const auditEl = document.getElementById("auditList");
  auditEl.innerHTML = data.checks
    .map(
      (c) =>
        `<li class="flex items-center gap-2 ${c.pass ? "text-slate-200" : "text-rose-400"}">
          <span>${c.pass ? "✅" : "⚠️"}</span>
          <span>${c.label}</span>
        </li>`
    )
    .join("");

  // Rule-Based Actionable Suggestions
  const suggestions = [];
  if (data.missingSkills.length > 0) {
    suggestions.push(
      `Integrate missing JD keywords (${data.missingSkills.slice(0, 4).join(", ")}) naturally into your Projects or Technical Skills section.`
    );
  }
  if (data.metricsCount < 3) {
    suggestions.push(
      "Add measurable outcomes to project bullets (e.g., latency in ms, accuracy %, dataset size, or API throughput)."
    );
  }
  if (!data.checks[0].pass) {
    suggestions.push("Add a clickable GitHub repository link next to each major software project.");
  }
  if (suggestions.length === 0) {
    suggestions.push("Your resume structure, links, and keyword density are well-optimized for ATS screening!");
  }

  document.getElementById("suggestionsList").innerHTML = suggestions
    .map((tip) => `<li class="text-slate-300 leading-relaxed">• ${tip}</li>`)
    .join("");
}

// Optional Gemini Live AI Bullet Rewriter
async function fetchGeminiInsights(apiKey, resumeText, jdText, missingSkills) {
  const suggestionsEl = document.getElementById("suggestionsList");
  suggestionsEl.innerHTML = `<li class="text-cyan-400 animate-pulse">✨ Generating Gemini AI tailored recommendations...</li>`;

  try {
    const prompt = `You are an expert technical recruiter. Given this resume and target job description, provide 3 concise, high-impact bullet improvements (1 sentence each) focusing on missing skills: ${missingSkills.join(", ")}.
Resume: ${resumeText.slice(0, 2500)}
JD: ${jdText.slice(0, 1500)}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const json = await res.json();
    const aiText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (aiText) {
      const lines = aiText
        .split("\n")
        .map((l) => l.replace(/^[-*•\d.]+\s*/, "").trim())
        .filter(Boolean)
        .slice(0, 4);
      suggestionsEl.innerHTML = lines
        .map((line) => `<li class="text-cyan-100 leading-relaxed">✨ ${line}</li>`)
        .join("");
    }
  } catch (err) {
    console.warn("Gemini API fallback used:", err);
  }
}