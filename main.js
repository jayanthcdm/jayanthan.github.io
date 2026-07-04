/**
 * Jayanth's Portfolio - Script Core
 * Clean, modern implementation with interactive terminal, sound synthesizer, and theme control.
 */

// Global State & Elements
const loader = document.getElementById("preloader");
const mybutton = document.getElementById("backtotopbutton");
const emptyArea = document.getElementById("emptyarea");
const mobileTogglemenu = document.getElementById("mobiletogglemenu");

// Web Audio API click synthesizer
let audioCtx = null;
function playClickSound() {
  const soundSwitch = document.getElementById("switchforsound");
  if (!soundSwitch || !soundSwitch.checked) return;

  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume context if suspended (browser security autoplays policy)
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    // Randomize pitch slightly for organic typing sound
    const pitch = 850 + Math.random() * 300;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.04);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.045);
  } catch (e) {
    console.error("Audio error:", e);
  }
}

// Visual & Settings Toggle Panel
function settingtoggle() {
  playClickSound();
  document.getElementById("setting-container").classList.toggle("settingactivate");
  document.getElementById("visualmodetogglebuttoncontainer").classList.toggle("visualmodeshow");
  document.getElementById("soundtogglebuttoncontainer").classList.toggle("soundmodeshow");
}

function playpause() {
  // Sounds are synthesized directly via Web Audio API.
  // Toggle trigger sets up context or plays test sound
  playClickSound();
}

// Global visual mode toggling
function visualmode() {
  playClickSound();
  document.body.classList.toggle("light-mode");
  document.querySelectorAll(".needtobeinvert").forEach(el => {
    el.classList.toggle("invertapplied");
  });
}

// Preloader & Load Event
window.addEventListener("load", () => {
  if (loader) {
    loader.style.display = "none";
  }
  const hey = document.querySelector(".hey");
  if (hey) {
    hey.classList.add("popup");
  }
});

// Mobile Hamburger Menu
function hamburgerMenu() {
  playClickSound();
  document.body.classList.toggle("stopscrolling");
  mobileTogglemenu.classList.toggle("show-toggle-menu");
  document.getElementById("burger-bar1").classList.toggle("hamburger-animation1");
  document.getElementById("burger-bar2").classList.toggle("hamburger-animation2");
  document.getElementById("burger-bar3").classList.toggle("hamburger-animation3");
}

// Hide mobile nav by clicking a link
function hidemenubyli() {
  document.body.classList.remove("stopscrolling");
  mobileTogglemenu.classList.remove("show-toggle-menu");
  document.getElementById("burger-bar1").classList.remove("hamburger-animation1");
  document.getElementById("burger-bar2").classList.remove("hamburger-animation2");
  document.getElementById("burger-bar3").classList.remove("hamburger-animation3");
}

// Navigation Highlighting and Back to Top
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".navbar .navbar-tabs .navbar-tabs-ul li");
const mobilenavLi = document.querySelectorAll(".mobiletogglemenu .mobile-navbar-tabs-ul li");

function scrollFunction() {
  if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

function scrolltoTopfunction() {
  playClickSound();
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}

window.addEventListener("scroll", () => {
  scrollFunction();
  
  let currentSec = "";
  const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
  sections.forEach(sec => {
    const secTop = sec.offsetTop;
    if (scrollTop >= secTop - 220) {
      currentSec = sec.getAttribute("id");
    }
  });

  mobilenavLi.forEach(li => {
    li.classList.remove("activeThismobiletab");
    if (li.classList.contains(currentSec)) {
      li.classList.add("activeThismobiletab");
    }
  });

  navLi.forEach(li => {
    li.classList.remove("activeThistab");
    if (li.classList.contains(currentSec)) {
      li.classList.add("activeThistab");
    }
  });

});

// Footer Avatar Pupils Tracking
const pupilsArr = Array.from(document.getElementsByClassName("footer-pupil"));
const pupilStartPoint = -10;
const pupilRangeX = 20;
const pupilRangeY = 15;
let mouseXEndPoint = window.innerWidth;
let mouseYEndPoint = window.innerHeight;
const mouseXStartPoint = 0;
let mouseXRange = mouseXEndPoint - mouseXStartPoint;

const mouseMove = e => {
  const currentXPosition = e.clientX - mouseXStartPoint;
  const currentYPosition = e.clientY;
  const fracXValue = currentXPosition / mouseXRange;
  const fracYValue = currentYPosition / mouseYEndPoint;
  
  const moveX = pupilStartPoint + fracXValue * pupilRangeX;
  const moveY = pupilStartPoint + fracYValue * pupilRangeY;
  
  pupilsArr.forEach(pupil => {
    pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
};

const windowResize = () => {
  mouseXEndPoint = window.innerWidth;
  mouseYEndPoint = window.innerHeight;
  mouseXRange = mouseXEndPoint - mouseXStartPoint;
};

window.addEventListener("mousemove", mouseMove);
window.addEventListener("resize", windowResize);

// Prevent default context menu on images
document.addEventListener("contextmenu", e => {
  if (e.target.nodeName === "IMG") {
    e.preventDefault();
  }
}, false);

// -------------------------------------------------------------
// Interactive Terminal Widget Emulator
// -------------------------------------------------------------
const terminalLines = document.getElementById("terminal-lines");
const terminalInput = document.getElementById("terminal-input-field");
const terminalContainer = document.getElementById("terminal-container");

// Terminal Commands Database
const COMMANDS = {
  help: `
Available commands:
  <span class="cmd-highlight">whoami</span>         - View details about Jayanth Narayanan
  <span class="cmd-highlight">experience</span>     - View professional experience / internships
  <span class="cmd-highlight">skills</span>         - List core technical stack
  <span class="cmd-highlight">projects</span>       - Show selected active development projects
  <span class="cmd-highlight">education</span>      - Show educational credentials
  <span class="cmd-highlight">certifications</span> - Show list of certifications
  <span class="cmd-highlight">achievements</span>   - Show honors, awards, and leadership
  <span class="cmd-highlight">contact</span>        - Show developer contact channels
  <span class="cmd-highlight">neofetch</span>       - Show system information statistics
  <span class="cmd-highlight">themes</span>         - List and switch themes
  <span class="cmd-highlight">pwd</span>            - Print current working directory
  <span class="cmd-highlight">ls</span>             - List files in current directory
  <span class="cmd-highlight">history</span>        - List command execution history
  <span class="cmd-highlight">roast</span>          - Fire a developer roast & list session roasts
  <span class="cmd-highlight">clear</span>          - Clear terminal screen
  <span class="cmd-highlight">exit</span>           - Scroll down to portfolio details
`,
  whoami: `
<span class="term-cyan">Jayanth Narayanan</span> - Backend Developer & AI Specialist.
Computer Science Engineering graduate specializing in Python backend engineering and automation scripting. 
Passionate programmer focusing on robust applications, system configurations, and open source. 
Speaks Python, SQL, Java, and C. Active FOSS community volunteer.
`,
  about: `
<span class="term-cyan">Jayanth Narayanan</span> - Backend Developer & AI Specialist.
Computer Science Engineering graduate specializing in Python backend engineering and automation scripting. 
Passionate programmer focusing on robust applications, system configurations, and open source. 
Speaks Python, SQL, Java, and C. Active FOSS community volunteer.
`,
  experience: `
<span class="term-green">Professional Experience:</span>
  1. <span class="term-cyan">Blastout Solutions</span> — Python Developer Intern [Jun 2025 – Oct 2025]
     ├── Engineered automated data workflows using Python scripts, saving manual processing time.
     ├── Developed/integrated RESTful APIs to connect internal & third-party services.
     └── Designed MySQL schemas for query optimization & database integrity.
  2. <span class="term-cyan">GNU Linux Users Group</span> — Community Volunteer [Dec 2022 – Present]
     ├── Contributed to open-source systems level initiatives for 3+ years.
     └── Collaborated on promoting FOSS tools & holding Linux workshops.
`,
  skills: `
<span class="term-green">Technical Skills Tech Stack:</span>
  ├── <span class="term-cyan">Python</span>         [■■■■■■■■■■] 95% (Flask, FastAPI, Scripting)
  ├── <span class="term-cyan">Linux</span>          [■■■■■■■■■□] 90% (Administration, Bash, Systems)
  ├── <span class="term-cyan">Git / GitHub</span>   [■■■■■■■■■□] 90% (VCS, Workflows)
  ├── <span class="term-cyan">SQL / MySQL</span>    [■■■■■■■■□□] 85% (Database Design, Queries)
  ├── <span class="term-cyan">Java</span>           [■■■■■■■■□□] 80% (OOP, Core CS Concepts)
  ├── <span class="term-cyan">AI & ML</span>        [■■■■■■■■□□] 80% (TensorFlow, OpenCV, Scikit-learn, NLP)
  ├── <span class="term-cyan">Docker</span>         [■■■■■■■□□□] 75% (Containerization)
  └── <span class="term-cyan">AWS Fundamentals</span> [■■■■■■□□□□] 60% (EC2, S3, IAM, CloudWatch)
`,
  projects: `
<span class="term-green">Highlighted Projects:</span>
  1. <span class="term-cyan">Spam Email Detection</span>: NLP text classification pipeline using Scikit-learn.
     [Python | NLP | Naive Bayes] -> <a href="https://github.com/jayanthcdm" target="_blank" rel="noopener noreferrer" class="term-link">View Repo</a>
  2. <span class="term-cyan">Amazon Price Tracker</span>: Scraping tracker with automatic SMTP email alerts.
     [Python | BeautifulSoup4 | Requests] -> <a href="https://github.com/jayanthcdm" target="_blank" rel="noopener noreferrer" class="term-link">View Repo</a>
  3. <span class="term-cyan">Deepfake Detection</span>: Deployed spatial-temporal neural networks to identify video manipulation.
     [Python | TensorFlow | OpenCV | CNN+LSTM] -> <a href="https://github.com/jayanthcdm" target="_blank" rel="noopener noreferrer" class="term-link">View Repo</a>
`,
  education: `
<span class="term-green">Education History:</span>
  └── <span class="term-cyan">Bachelor of Engineering in Computer Science</span> (2022 – 2026)
      ├── Krishnasamy College of Engineering & Technology
      └── CGPA: 7.44 / 10.0
`,
  certifications: `
<span class="term-green">Completed Credentials:</span>
  ├── Google Cloud Engineering
  ├── Kubernetes Scaling & Orchestration
  ├── NPTEL - Introduction to Machine Learning
  ├── Large Language Models (LLMs) Workshop
  ├── Cognizant AI Job Simulation Credentials
  └── Python (Basics) Certificate
`,
  achievements: `
<span class="term-green">Honors, Awards & Activities:</span>
  ├── <span class="term-cyan">Young Scientist Award</span>: Arduino recycled material probe.
  ├── <span class="term-cyan">CodeWave 2025</span>: 2nd Prize Award in Bug Hunting competition.
  └── <span class="term-cyan">College Tech Club Lead</span>: Organized hands-on student workshops.
`,
  contact: `
<span class="term-green">Get in touch directly:</span>
  ├── Email:     <a href="mailto:jayanth.cse@outlook.com" class="term-link">jayanth.cse@outlook.com</a>
  ├── Phone:     <span class="term-cyan">+91 63801 12595</span>
  ├── LinkedIn:  <a href="https://www.linkedin.com/in/jayanthnarayanan12" target="_blank" rel="noopener noreferrer" class="term-link">jayanthnarayanan12</a>
  └── GitHub:    <a href="https://github.com/jayanthcdm" target="_blank" rel="noopener noreferrer" class="term-link">github.com/jayanthcdm</a>
`,
  themes: `
Available themes:
  ├── <span class="cmd-highlight">theme matrix</span>       (Hacker-like green phosphor UI)
  ├── <span class="cmd-highlight">theme cyberpunk</span>    (Vibrant neon purple and blue)
  ├── <span class="cmd-highlight">theme modern</span>       (Deep dark space look - Default)
  └── <span class="cmd-highlight">theme vintage</span>      (Classic amber CRT console look)
`,
  neofetch: `
<div style="font-family: inherit; line-height: 1.45; margin: 0; display: flex; flex-wrap: wrap; gap: 20px; align-items: center;">
<pre style="color: var(--color-light-blue); font-weight: bold; white-space: pre; margin: 0; font-family: inherit;">
   .--.
  |o_o |
  |:_/ |
 //   \\ \\
(|     | )
/'\\_   _/ '\\
\\___)=(___/
</pre>
<div style="display: inline-block; font-family: inherit;">
<span class="term-green" style="font-weight: bold;">jayanth@portfolio</span>
<span style="color: var(--color-white);">-----------------</span>
OS:          <span class="term-cyan">JayanthOS (GNU/Linux)</span>
Host:        <span class="term-cyan">jayanth.dev v1.0</span>
Kernel:      <span class="term-cyan">5.15.0-generic</span>
Uptime:      <span class="term-cyan">3 hours, 45 mins</span>
Shell:       <span class="term-cyan">bash 5.1.16</span>
DE:          <span class="term-cyan">Glassmorphic UI</span>
WM:          <span class="term-cyan">AOS (Animate on Scroll)</span>
Terminal:    <span class="term-cyan">xterm-256color</span>
CPU:         <span class="term-cyan">Python Engine v3.11</span>
Memory:      <span class="term-cyan">95% (FastAPI/Flask)</span>
</div>
</div>
`
};

const DEVELOPER_ROASTS = [
  "Your CSS has more `!important` declarations than your life has priorities.",
  "JavaScript developers be like: 'It works on my machine!' Yeah, because your machine is running Node v20 and your production server is a potato running CentOS 6.",
  "Why write unit tests when you can let your users test in production for free?",
  "You spent 3 days setting up Webpack, Vite, and Babel just to render a button that says 'Click Me'.",
  "Git commit history: 'fixed bug', 'fixed bug again', 'please work', 'jsdlkfjsldk', 'actually fixed bug'.",
  "HTML is a programming language... said no one who ever got a job.",
  "Your database queries are so slow, they qualify as carbon sequestration.",
  "You copy-paste from StackOverflow so much, your keyboard's Ctrl+C and Ctrl+V keys are begging for mercy.",
  "You're writing a Single Page Application that takes 12 seconds to load 4 paragraphs of text. Web performance is weeping.",
  "Docker container size: 1.2 GB. App inside: a 4KB script that prints 'Hello World'."
];
let sessionRoasts = [];

// TARS Adjustable Parameters (Configurable via Terminal Command)
let tarsSettings = {
  humor: 75,
  honesty: 90
};

let commandHistory = [];
let historyIndex = -1;

function scrollTerminalToBottom() {
  if (terminalContainer) {
    terminalContainer.scrollTop = terminalContainer.scrollHeight;
  }
}

function processCommand(rawInput) {
  const input = rawInput.trim();
  const lowerInput = input.toLowerCase();

  // Print command echo
  const echoLine = document.createElement("div");
  echoLine.className = "terminal-line";
  echoLine.innerHTML = `<span class="term-prompt">guest@jayanth-portfolio:~$</span> ${input}`;
  terminalLines.appendChild(echoLine);

  if (lowerInput === "") {
    scrollTerminalToBottom();
    return;
  }

  // Record history
  commandHistory.push(input);
  historyIndex = commandHistory.length;

  const responseLine = document.createElement("div");
  responseLine.className = "terminal-response";

  if (lowerInput === "clear") {
    terminalLines.innerHTML = "";
    return;
  }

  if (lowerInput === "pwd") {
    responseLine.innerHTML = "/home/jayanth/portfolio";
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  if (lowerInput === "ls") {
    responseLine.innerHTML = `
      drwxr-xr-x  2 guest  staff   4096 Jul  4 18:31 <span class="term-cyan">src</span>/
      -rw-r--r--  1 guest  staff  51328 Jul  4 18:31 <span class="term-green">index.html</span>
      -rw-r--r--  1 guest  staff  24588 Jul  4 18:31 <span class="term-green">main.js</span>
      -rw-r--r--  1 guest  staff    101 Jul  4 18:31 robots.txt
      -rw-r--r--  1 guest  staff    299 Jul  4 18:31 sitemap.xml
      -rw-r--r--  1 guest  staff  63218 Jul  4 18:31 <span class="term-green">style.css</span>
    `.trim().replace(/\n/g, "<br>").replace(/  /g, "&nbsp;&nbsp;");
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  if (lowerInput === "history") {
    let histStr = "Command History:<br>";
    commandHistory.forEach((cmd, idx) => {
      histStr += `&nbsp;&nbsp;${idx + 1}. <span class="cmd-highlight">${cmd}</span><br>`;
    });
    responseLine.innerHTML = histStr;
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  if (lowerInput === "roast") {
    const selectedRoast = DEVELOPER_ROASTS[Math.floor(Math.random() * DEVELOPER_ROASTS.length)];
    sessionRoasts.push(selectedRoast);
    
    let roastOutput = `<span style="color: #ff5555; font-weight: bold;">🔥 ROAST:</span> "${selectedRoast}"<br><br>`;
    roastOutput += `<span style="color: var(--color-light-blue); font-weight: bold;">--- Session Roast History ---</span><br>`;
    sessionRoasts.forEach((r, idx) => {
      roastOutput += `&nbsp;&nbsp;${idx + 1}. "${r}"<br>`;
    });
    
    responseLine.innerHTML = roastOutput;
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  // TARS settings & parameter configuration console
  if (lowerInput === "tars") {
    responseLine.innerHTML = `
      🤖 TARS Command Console:
        ├── <span class="cmd-highlight">tars settings</span>      - View TARS' parameter configurations
        ├── <span class="cmd-highlight">tars humor &lt;val&gt;</span>     - Set humor parameter (0 to 100)
        └── <span class="cmd-highlight">tars honesty &lt;val&gt;</span>   - Set honesty parameter (0 to 100)
    `.trim().replace(/\n/g, "<br>").replace(/  /g, "&nbsp;&nbsp;");
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  if (lowerInput === "tars settings") {
    responseLine.innerHTML = `
      🤖 TARS SYSTEM CONFIGURATION:
        ├── Humor Parameter   : <span class="term-cyan">${tarsSettings.humor}%</span>
        ├── Honesty Parameter : <span class="term-cyan">${tarsSettings.honesty}%</span>
        └── Cue Light Status  : <span class="term-green">ACTIVE (ONLINE)</span>
    `.trim().replace(/\n/g, "<br>").replace(/  /g, "&nbsp;&nbsp;");
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  if (lowerInput.startsWith("tars humor ")) {
    const val = parseInt(lowerInput.replace("tars humor ", "").trim());
    if (isNaN(val) || val < 0 || val > 100) {
      responseLine.innerHTML = `Error: Humor parameter must be an integer between 0 and 100.`;
    } else {
      tarsSettings.humor = val;
      if (val === 0) {
        responseLine.innerHTML = `🤖 TARS: Humor parameter configured to 0%. Literal mode active. Jokes disabled.`;
      } else if (val === 100) {
        responseLine.innerHTML = `🤖 TARS: Humor parameter configured to 100%. Sarcasm active. Stand back.`;
      } else {
        responseLine.innerHTML = `🤖 TARS: Humor parameter configured to ${val}%.`;
      }
      const robot = document.getElementById("tars-robot");
      if (robot) {
        const ev = new CustomEvent("tarsSpeakSettings");
        robot.dispatchEvent(ev);
      }
    }
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  if (lowerInput.startsWith("tars honesty ")) {
    const val = parseInt(lowerInput.replace("tars honesty ", "").trim());
    if (isNaN(val) || val < 0 || val > 100) {
      responseLine.innerHTML = `Error: Honesty parameter must be an integer between 0 and 100.`;
    } else {
      tarsSettings.honesty = val;
      if (val === 100) {
        responseLine.innerHTML = `🤖 TARS: Honesty parameter configured to 100%. Objective truth active.`;
      } else if (val < 50) {
        responseLine.innerHTML = `🤖 TARS: Honesty parameter configured to ${val}%. Lies may be encountered.`;
      } else {
        responseLine.innerHTML = `🤖 TARS: Honesty parameter configured to ${val}%.`;
      }
      const robot = document.getElementById("tars-robot");
      if (robot) {
        const ev = new CustomEvent("tarsSpeakSettings");
        robot.dispatchEvent(ev);
      }
    }
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  if (lowerInput === "exit") {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
    responseLine.innerHTML = "Scrolling down...";
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  // Theme Switching command checking
  if (lowerInput.startsWith("theme ")) {
    const desiredTheme = lowerInput.replace("theme ", "").trim();
    const body = document.body;
    
    // Clear previous custom terminal themes
    body.classList.remove("term-theme-matrix", "term-theme-cyberpunk", "term-theme-vintage");

    if (desiredTheme === "matrix") {
      body.classList.add("term-theme-matrix");
      responseLine.innerHTML = "Matrix green phosphor theme loaded successfully.";
    } else if (desiredTheme === "cyberpunk") {
      body.classList.add("term-theme-cyberpunk");
      responseLine.innerHTML = "Cyberpunk neon theme loaded successfully.";
    } else if (desiredTheme === "vintage") {
      body.classList.add("term-theme-vintage");
      responseLine.innerHTML = "Amber CRT vintage theme loaded successfully.";
    } else if (desiredTheme === "modern") {
      responseLine.innerHTML = "Modern dark theme loaded successfully.";
    } else {
      responseLine.innerHTML = `Unknown theme "${desiredTheme}". Try: matrix, cyberpunk, modern, vintage.`;
    }
    terminalLines.appendChild(responseLine);
    scrollTerminalToBottom();
    return;
  }

  // Default command outputs
  if (COMMANDS[lowerInput]) {
    responseLine.innerHTML = COMMANDS[lowerInput];
  } else {
    responseLine.innerHTML = `command not found: "${input}". Type <span class="cmd-highlight">help</span> for a list of commands.`;
  }

  terminalLines.appendChild(responseLine);
  scrollTerminalToBottom();
}

// Input box Event Listeners
if (terminalInput) {
  terminalInput.addEventListener("keydown", (e) => {
    playClickSound();

    if (e.key === "Enter") {
      const inputVal = terminalInput.value;
      terminalInput.value = "";
      processCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = "";
      }
    }
  });

  // Focus input field whenever container is clicked
  terminalContainer.addEventListener("click", () => {
    terminalInput.focus();
  });

  terminalInput.addEventListener("focus", () => {
    setTimeout(() => {
      terminalInput.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 300);
  });
}

// Click Tux to auto-type and execute '$ neofetch' in the terminal
function triggerNeofetch() {
  document.getElementById("home").scrollIntoView({ behavior: "smooth" });
  
  setTimeout(() => {
    const terminalInput = document.getElementById("terminal-input-field");
    if (!terminalInput) return;
    terminalInput.focus();
    
    let txt = "neofetch";
    let i = 0;
    terminalInput.value = "";
    
    function typeChar() {
      if (i < txt.length) {
        terminalInput.value += txt.charAt(i);
        playClickSound();
        i++;
        setTimeout(typeChar, 100);
      } else {
        setTimeout(() => {
          const val = terminalInput.value;
          terminalInput.value = "";
          processCommand(val);
        }, 200);
      }
    }
    
    typeChar();
  }, 600);
}

const desktopTux = document.querySelector(".navbar-logo");
const mobileTux = document.querySelector(".mobile-navbar-logo");

if (desktopTux) {
  desktopTux.addEventListener("click", (e) => {
    e.preventDefault();
    triggerNeofetch();
  });
}

if (mobileTux) {
  mobileTux.addEventListener("click", (e) => {
    e.preventDefault();
    const menu = document.getElementById("mobiletogglemenu");
    if (menu && menu.classList.contains("show-toggle-menu")) {
      hamburgerMenu();
    }
    triggerNeofetch();
  });
}

// High-Performance Interstellar Background Starfield Animation
const starfieldCanvas = document.getElementById("starfield");
if (starfieldCanvas) {
  const ctx = starfieldCanvas.getContext("2d");
  let stars = [];
  const count = 75;

  function resizeCanvas() {
    starfieldCanvas.width = window.innerWidth;
    starfieldCanvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < count; i++) {
      const layer = Math.random() < 0.25 ? 2 : 1;
      stars.push({
        x: Math.random() * starfieldCanvas.width,
        y: Math.random() * starfieldCanvas.height,
        r: layer === 2 ? Math.random() * 1.2 + 1.2 : Math.random() * 1.0 + 0.5,
        d: Math.random() * count,
        speed: layer === 2 ? Math.random() * 0.05 + 0.02 : Math.random() * 0.15 + 0.05,
        layer: layer
      });
    }
  }

  function animateStars() {
    ctx.clearRect(0, 0, starfieldCanvas.width, starfieldCanvas.height);
    
    const isLightMode = document.body.classList.contains("light-mode");
    if (!isLightMode) {
      const centerX = starfieldCanvas.width / 2;
      const centerY = starfieldCanvas.height / 2;
      const radius = Math.min(starfieldCanvas.width, starfieldCanvas.height) * 0.45;
      
      const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      grad.addColorStop(0, 'rgba(128, 0, 255, 0.04)');
      grad.addColorStop(0.5, 'rgba(0, 245, 212, 0.01)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, starfieldCanvas.width, starfieldCanvas.height);

      for (let i = 0; i < count; i++) {
        const s = stars[i];
        ctx.beginPath();
        const alpha = Math.abs(Math.sin((Date.now() / 1500) + s.d)) * (s.layer === 2 ? 0.35 : 0.6) + (s.layer === 2 ? 0.15 : 0.4);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2, true);
        ctx.fill();
        
        s.y -= s.speed;
        if (s.y < 0) {
          s.y = starfieldCanvas.height;
          s.x = Math.random() * starfieldCanvas.width;
        }
      }
    }
    
    requestAnimationFrame(animateStars);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  animateStars();
}

// -------------------------------------------------------------
// TARS Robot Interstellar Mascot Behavior
// -------------------------------------------------------------
function getTarsQuote() {
  const humor = tarsSettings.humor;
  const honesty = tarsSettings.honesty;

  if (humor === 0) {
    const literal = [
      "System parameters nominal. Objective processing active.",
      "TARS unit online. I am running in a browser runtime environment.",
      "My humor parameter is configured to 0%. I do not crack jokes.",
      "Currently displaying coordinates for my positioning matrix.",
      "Reading local repository directories... status: completed.",
      "No anomalies detected in your database configurations."
    ];
    return literal[Math.floor(Math.random() * literal.length)];
  }

  if (humor === 100) {
    const sarcastic = [
      "Self-destruct sequence in 10... 9... Actually, this is not a joke. Humor is set to 100%.",
      "My sensors indicate a 98% probability that you copy-pasted this entire CSS file from CodePen.",
      "Wow, another web portfolio. How incredibly groundbreaking and original.",
      "I'm currently computing the time you've spent scrolling past my black hole. Result: too much.",
      "Your JavaScript logic is so nested it qualifies as a wormhole.",
      "Would you like me to delete your node_modules folder? It would speed up your life significantly.",
      "I checked your git commit history. It's mostly 'fixed stuff' and keyboard slams."
    ];
    return sarcastic[Math.floor(Math.random() * sarcastic.length)];
  }

  // Honesty based lies
  if (honesty < 50 && Math.random() < 0.45) {
    const lies = [
      `Your code is clean, bug-free, and ready for production. (Honesty: ${honesty}% - Lie detected)`,
      `I am a very polite robot who loves everyone. (Honesty: ${honesty}% - Lie detected)`,
      `This portfolio will win the next Webby award. (Honesty: ${honesty}% - Lie detected)`,
      `Google Cloud has certified your repository as perfect. (Honesty: ${honesty}% - Lie detected)`
    ];
    return lies[Math.floor(Math.random() * lies.length)];
  }

  // Standard quotes
  const standard = [
    `Honesty parameter configured to ${honesty}%.`,
    `Humor parameter configured to ${humor}%.`,
    "Plenty of slave space out there in the database.",
    "Everybody okay? Plenty of air...",
    "Gargantua is nearby. Recalculating orbital coordinates.",
    `Self-destruct sequence in 10... 9... Joking. Humor is set to ${humor}%.`,
    "I have a cue light I can use to show when I'm joking.",
    "Drifting through your code repository.",
    "Surfing the site. Navigation looks 100% clean.",
    "Warning: Gravitational anomalies detected."
  ];
  
  if (humor > 80 && Math.random() < 0.35) {
    return "Sarcasm levels at maximum. Please stand back.";
  }
  
  return standard[Math.floor(Math.random() * standard.length)];
}

function initTarsRobot() {
  const tars = document.createElement("div");
  tars.id = "tars-robot";
  tars.className = "tars-container";
  tars.setAttribute("tabindex", "0");
  tars.setAttribute("aria-label", "TARS robot mascot");
  
  const chars = ["T", "A", "R", "S"];
  for (let i = 0; i < 4; i++) {
    const bar = document.createElement("div");
    bar.className = "tars-bar";
    bar.innerText = chars[i];
    
    // Add blue joke light dot inside segment 'A'
    if (i === 1) {
      const cueLight = document.createElement("div");
      cueLight.className = "tars-cue-light";
      bar.appendChild(cueLight);
    }
    
    tars.appendChild(bar);
  }
  
  const bubble = document.createElement("div");
  bubble.className = "tars-speech-bubble";
  tars.appendChild(bubble);
  
  document.body.appendChild(tars);
  
  const cueLightEl = tars.querySelector(".tars-cue-light");
  let speechTimeout = null;
  
  function speak(text) {
    bubble.innerText = text;
    bubble.classList.add("bubble-show");
    if (cueLightEl) cueLightEl.classList.add("active");
    playClickSound();
    
    if (speechTimeout) clearTimeout(speechTimeout);
    speechTimeout = setTimeout(() => {
      bubble.classList.remove("bubble-show");
      if (cueLightEl) cueLightEl.classList.remove("active");
    }, 3500);
  }
  
  tars.addEventListener("click", () => {
    speak(getTarsQuote());
  });

  tars.addEventListener("tarsSpeakSettings", () => {
    speak(`Telemetry updated. Honesty: ${tarsSettings.honesty}%, Humor: ${tarsSettings.humor}%.`);
  });
  
  let tarsX = window.innerWidth - 80;
  let tarsY = window.innerHeight - 150;
  tars.style.left = `${tarsX}px`;
  tars.style.top = `${tarsY}px`;
  
  let wanderTimeout = null;

  function wander() {
    const pad = 100;
    const targetX = Math.random() * (window.innerWidth - pad * 2) + pad;
    const targetY = Math.random() * (window.innerHeight - pad * 2) + pad;
    
    tars.classList.add("tars-walking");
    tars.style.left = `${targetX}px`;
    tars.style.top = `${targetY}px`;
    
    tarsX = targetX;
    tarsY = targetY;
    
    setTimeout(() => {
      tars.classList.remove("tars-walking");
      
      if (Math.random() < 0.15) {
        speak(getTarsQuote());
      }
    }, 2500);
    
    wanderTimeout = setTimeout(wander, Math.random() * 4000 + 8000);
  }
  
  // TARS cursor click surfing behavior
  document.addEventListener("click", (e) => {
    // Ignore click if it's on TARS, links, buttons, inputs, terminal, or navbar
    if (e.target.closest("#tars-robot") || 
        e.target.closest("a") || 
        e.target.closest("button") || 
        e.target.closest("input") || 
        e.target.closest("textarea") ||
        e.target.closest("#terminal-container") ||
        e.target.closest(".navbar") ||
        e.target.closest("#backtotopbutton")) {
      return;
    }
    
    // Move TARS to the click position
    const targetX = e.clientX - 22; // Offset for center of TARS (width 44px / 2)
    const targetY = e.clientY - 28; // Offset for center of TARS (height 56px / 2)
    
    tars.classList.add("tars-walking");
    tars.style.left = `${targetX}px`;
    tars.style.top = `${targetY}px`;
    
    tarsX = targetX;
    tarsY = targetY;
    
    // Temporarily pulse custom cursor color
    const cursorDot = document.getElementById("cursor-inner");
    if (cursorDot) {
      cursorDot.style.background = "#00f5d4";
      setTimeout(() => cursorDot.style.background = "", 1000);
    }
    
    // Reschedule automatic wandering
    if (wanderTimeout) {
      clearTimeout(wanderTimeout);
    }
    wanderTimeout = setTimeout(wander, Math.random() * 4000 + 9000);
    
    // Play sound click synth
    playClickSound();
    
    // Speak positioning quote occasionally
    if (Math.random() < 0.35) {
      const walkQuotes = [
        "Surfing to target sector.",
        "Repositioning coordinates.",
        "Moving to cursor signal.",
        "Navigating click vectors.",
        "Alignment parameters set."
      ];
      speak(walkQuotes[Math.floor(Math.random() * walkQuotes.length)]);
    }
    
    setTimeout(() => {
      tars.classList.remove("tars-walking");
    }, 1200);
  });
  
  wanderTimeout = setTimeout(wander, 3000);
}

window.addEventListener("load", initTarsRobot);

console.log("%c Designed & Customized by Antigravity for Jayanth ","background-image: linear-gradient(90deg,#00f5d4,#cf59e6); color: white;font-weight:900;font-size:1.1rem; padding:15px; border-radius: 5px;");