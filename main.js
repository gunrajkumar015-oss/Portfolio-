    // 1. Dark / Light Mode Toggle
    const toggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlEl = document.documentElement;

    function syncIcon() {
      themeIcon.textContent = htmlEl.classList.contains('dark') ? '☀️' : '🌙';
    }
    syncIcon();

    toggleBtn.addEventListener('click', () => {
      htmlEl.classList.toggle('dark');
      localStorage.theme = htmlEl.classList.contains('dark') ? 'dark' : 'light';
      syncIcon();
    });

    // 2. Project Category Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.filter;
        filterBtns.forEach((b) => {
          b.classList.remove('bg-zinc-900', 'text-white', 'dark:bg-zinc-100', 'dark:text-zinc-900');
          b.classList.add('border', 'border-zinc-300', 'dark:border-zinc-700');
        });
        btn.classList.add('bg-zinc-900', 'text-white', 'dark:bg-zinc-100', 'dark:text-zinc-900');
        btn.classList.remove('border', 'border-zinc-300', 'dark:border-zinc-700');

        cards.forEach((card) => {
          card.style.display = selected === 'all' || card.dataset.category === selected ? 'flex' : 'none';
        });
      });
    });

    // 3. Project Case-Study Modal Data & Logic
    const caseStudies = {
      youthsphere: {
        tag: '02 / CAMPUS & SOCIAL PLATFORM',
        title: 'YouthSphere / Sphere',
        problem: 'Students needed a unified campus hub combining academic tools, institute-specific spaces, and social interaction without switching across fragmented apps.',
        architecture: 'Initially architected as a 34-page Django + React/Vite web platform, then ported to a cross-platform Flutter client powered by Riverpod, GoRouter, Cloud Firestore, Firebase Auth, and local emulator workflows.',
        highlights: [
          'Multi-image and multi-code-snippet swipe carousels, interactive polls, confessions, and community hubs',
          '"Your Room" personal productivity suite with To-Do list, Calendar, Notes, and Reminders',
          'Passkey-gated institute portals with separate student and faculty role permissions'
        ],
        stack: ['Flutter', 'Dart', 'Riverpod', 'GoRouter', 'Firebase', 'Django', 'React', 'Tailwind CSS v4'],
        repo: 'https://github.com/gunrajkumar015-oss/YouthSphare'
      },
      analytics: {
        tag: '03 / ANALYTICS & VISUALIZATION',
        title: 'Django Data Analytics & ML Suite',
        problem: 'Exploring tabular datasets and comparing unsupervised or probabilistic models often requires repetitive boilerplate scripts before visual insights emerge.',
        architecture: 'Built a web-based data analytics workbench in Django paired with Python scientific libraries and interactive Plotly rendering, alongside modular ML experiment pipelines.',
        highlights: [
          'Supports instant CSV file uploads as well as direct manual dataset entry in the browser',
          'Dynamic interactive Plotly charts for rapid distribution and correlation inspection',
          'Implemented Gaussian Naïve Bayes, PCA dimensionality reduction, K-Means vs. GMM, DBSCAN, and Hidden Markov Models'
        ],
        stack: ['Python', 'Django', 'Pandas', 'NumPy', 'Scikit-Learn', 'Plotly', 'Matplotlib'],
        repo: 'https://github.com/gunrajkumar015-oss/Data_Science'
      },
      healthcare: {
        tag: '06 / CAPSTONE • BACKEND',
        title: 'Healthcare Assistant Platform',
        problem: 'Patients and clinic staff needed a structured preliminary symptom-triage flow and faster digital prescription delivery.',
        architecture: 'Led backend development in Django within a five-member team—designing URL routing, role-based doctor/patient views, rule-based symptom triage logic, and automated email dispatch.',
        highlights: [
          '50+ condition symptom-triage assistant guiding users to relevant clinical specialties',
          'Dedicated doctor dashboards for reviewing patient submissions and managing consultations',
          'Automated SMTP prescription email delivery directly from the backend workflow'
        ],
        stack: ['Python', 'Django', 'SQLite', 'SMTP', 'HTML/CSS', 'REST Routing'],
        repo: 'https://github.com/gunrajkumar015-oss/healthcare_poject'
      },
      webtools: {
        tag: '04 / FULL-STACK WEB APPS',
        title: 'Mini Host Browser, News & Resume Builder',
        problem: 'Students and content creators need lightweight tools to publish static pages, manage editorial workflows, and generate clean resumes without heavy overhead.',
        architecture: 'Developed a suite of focused full-stack apps across Django and the MERN stack with modular UI components, role-based access control, and persistent database storage.',
        highlights: [
          'Mini Host Browser (Creaya): Generates unique shareable URLs from uploaded HTML, CSS, and JS files with guest mode',
          'GNN News & News1947: Reader and Writer/Reporter workflows with rich-text publishing and editorial approval',
          'MERN Resume Builder: Live template switching, custom accent colors, modal editors, and MongoDB persistence'
        ],
        stack: ['Django', 'Tailwind CSS v4'],
        repo: 'https://github.com/gunrajkumar015-oss/Minihost'
      },
      sih: {
        tag: '07 / SMART INDIA HACKATHON (SIH)',
        title: 'SIH Solution Prototype',
        problem: 'Hackathon problem statements demand a fast, reliable end-to-end prototype that addresses real operational bottlenecks with clear data flow and user roles',
        architecture: 'Structured modularly around a clean frontend dashboard, backend API/routing layer, and testable sample datasets so judges can verify core workflows without setup friction.',
        highlights: [
          'End-to-end problem-to-solution architecture aligned with SIH evaluation criteria',
          'Role-based views, status tracking, and actionable reporting summaries',
          'Ready to swap in your exact SIH problem statement ID, team role, and demo link'
        ],
        stack: ['Python', 'REST API', 'React / HTML', 'Database', 'Git'],
        repo: 'https://github.com/gunrajkumar015-oss/SIH_Project_Manthan'
      },
      airesume: {
        tag: '08 / AI CAREER TOOL',
        title: 'AI Resume Builder & Tailoring Studio',
        problem: 'Job seekers often struggle to adapt resume bullet points for specific roles while keeping formatting consistent and ATS-friendly.',
        architecture: 'Built on a MERN-style resume editor with structured JSON sections, live template/color switching, and AI-assisted drafting/keyword-matching steps before final export.',
        highlights: [
          'Live resume preview with template switching and custom accent color controls',
          'AI-assisted summary/bullet rewriting and role-specific skill gap checks',
          'Persistent profile storage with clean print/PDF export readiness'
        ],
        stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS v4', 'AI Workflows'],
        repo: 'https://github.com/gunrajkumar015-oss/ai_resume'
      },
    };

    const modal = document.getElementById('project-modal');
    const modalTag = document.getElementById('modal-tag');
    const modalTitle = document.getElementById('modal-title');
    const modalProblem = document.getElementById('modal-problem');
    const modalArchitecture = document.getElementById('modal-architecture');
    const modalHighlights = document.getElementById('modal-highlights');
    const modalStack = document.getElementById('modal-stack');
    const modalRepo = document.getElementById('modal-repo');

    function openModal(projectKey) {
      const data = caseStudies[projectKey];
      if (!data) return;

      modalTag.textContent = data.tag;
      modalTitle.textContent = data.title;
      modalProblem.textContent = data.problem;
      modalArchitecture.textContent = data.architecture;
      modalRepo.href = data.repo;

      modalHighlights.innerHTML = data.highlights
        .map((item) => `<li>${item}</li>`)
        .join('');

      modalStack.innerHTML = data.stack
        .map((tech) => `<span class="px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">${tech}</span>`)
        .join('');

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => openModal(card.dataset.project));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(card.dataset.project);
        }
      });
    });

    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-close-footer').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });

    // 4. One-Click Copy Email with Feedback
    const copyEmailBtn = document.getElementById('copy-email-btn');
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      const originalLabel = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'Copied! ✓';
      copyEmailBtn.classList.add('ring-2', 'ring-emerald-500');
      setTimeout(() => {
        copyEmailBtn.textContent = originalLabel;
        copyEmailBtn.classList.remove('ring-2', 'ring-emerald-500');
      }, 1800);
    });