/* ==========================================================================
   Pranjali Yewale — Portfolio Data & Interactive Behavior
   Edit PORTFOLIO_DATA below to add/remove projects, update placeholders,
   or publish verified internship and certification details.
   ========================================================================== */

const PORTFOLIO_DATA = {
  resume: {
    available: false,
    path: 'resume/resume.pdf',
  },

  skillGroups: [
    {
      title: 'Programming',
      badge: 'Core',
      badgeClass: 'status-active',
      items: ['Python', 'SQL'],
      isLearning: false,
      note: 'Core languages used for data workflows, scripting, and query logic.',
    },
    {
      title: 'Data Analysis',
      badge: 'Implemented',
      badgeClass: 'status-active',
      items: ['NumPy', 'Pandas'],
      isLearning: false,
      note: 'Array operations, tabular manipulation, and exploratory data preparation.',
    },
    {
      title: 'Machine Learning',
      badge: 'Implemented',
      badgeClass: 'status-active',
      items: [
        'Scikit-learn',
        'Machine Learning algorithms',
        'Classification',
        'Regression',
        'Model evaluation',
      ],
      isLearning: false,
      note: 'Supervised learning workflows and foundational model evaluation practices.',
    },
    {
      title: 'Deep Learning',
      badge: 'Core Concepts',
      badgeClass: 'status-active',
      items: [
        'Artificial Neural Networks',
        'Perceptrons',
        'Multilayer Perceptrons',
        'Forward propagation',
        'Backpropagation',
        'Gradient descent',
        'Neural network optimization',
      ],
      isLearning: false,
      note: 'Mathematical and algorithmic mechanics behind neural computation.',
    },
    {
      title: 'Frameworks',
      badge: 'Currently Learning',
      badgeClass: 'status-progress',
      items: ['TensorFlow / Keras'],
      isLearning: true,
      note: 'Currently learning and implementing neural network pipelines with TensorFlow and Keras.',
    },
    {
      title: 'Development Tools',
      badge: 'Workflow',
      badgeClass: 'status-active',
      items: ['Git', 'GitHub'],
      isLearning: false,
      note: 'Version control, repository maintenance, and collaborative workflows.',
    },
  ],

  featuredProjects: [
    {
      id: 'customer-churn-ann',
      priority: 1,
      title: 'Customer Churn Prediction using ANN',
      category: 'Deep Learning',
      domain: 'Deep Learning · Binary Classification',
      status: 'In Progress',
      statusClass: 'status-progress',
      summary:
        'Ongoing Artificial Neural Network project predicting whether a customer is likely to leave a service, with active focus on training/validation analysis and generalization.',
      objective:
        'Develop and evaluate an Artificial Neural Network to predict customer churn while studying overfitting behavior and model generalization.',
      problemStatement:
        'Identifying customers at risk of churning from structured service records using neural network classification rather than relying solely on baseline heuristics.',
      datasetInfo: 'Dataset details pending final verification and documentation.',
      technologies: ['Python', 'TensorFlow', 'Keras', 'Artificial Neural Networks'],
      methodology: [
        'ANN model development using TensorFlow and Keras.',
        'Training and validation analysis across epochs.',
        'Model evaluation to observe generalization behavior and identify overfitting.',
      ],
      implementationDetails: [
        'Current development: ANN architecture construction, training/validation inspection, and overfitting diagnostics.',
        'Planned improvements: Experiment with regularization, evaluate dropout and suitable techniques, compare model performance, and analyze training and validation curves.',
      ],
      results: 'Project is currently in progress; final evaluation metrics are not yet published.',
      contributionNote: 'Ongoing individual Deep Learning implementation (not yet finalized or optimized).',
      githubUrl: '',
      githubLabel: 'Repository link pending publication',
      screenshot: '',
    },
    {
      id: 'ann-logic-gate-simulator',
      priority: 2,
      title: 'ANN Logic Gate Simulator',
      category: 'Deep Learning',
      domain: 'Deep Learning · Neural Network Foundations',
      status: 'Status to be Verified',
      statusClass: 'status-pending',
      summary:
        'An educational neural network implementation exploring how artificial neurons and multilayer neural networks learn fundamental logical operations.',
      objective:
        'Demonstrate step-by-step how single-layer perceptrons and multilayer architectures model linearly separable and non-linear logic gates.',
      problemStatement:
        'Bridge neural network theory and code by illustrating why single perceptrons solve AND/OR logic while XOR requires hidden layers and backpropagation.',
      datasetInfo: 'Synthetic truth-table inputs and binary logic targets (pending source confirmation).',
      technologies: ['Python', 'NumPy', 'Artificial Neural Networks'],
      methodology: [
        'Potential concepts under review pending source code confirmation: Perceptron, AND gate, OR gate, Multilayer Perceptron, XOR gate.',
        'Core learning mechanics targeted for verification: Forward propagation, Backpropagation, and Gradient descent.',
      ],
      implementationDetails: [
        'Implementation features listed above are subject to confirmation against the final source code before being marked as completed.',
      ],
      results: 'Implementation status and verified outputs pending source code confirmation.',
      contributionNote: 'Educational foundational implementation; feature checklist pending code review.',
      githubUrl: '',
      githubLabel: 'Repository link pending verification',
      screenshot: '',
    },
    {
      id: 'heart-disease-prediction',
      priority: 3,
      title: 'Heart Disease Prediction',
      category: 'Machine Learning',
      domain: 'Machine Learning / Classification',
      status: 'Status to be Verified',
      statusClass: 'status-pending',
      summary:
        'Supervised machine learning classification project exploring predictive modeling for heart disease risk assessment.',
      objective:
        '[Editable Placeholder] Predict presence or absence of heart disease using structured clinical features.',
      problemStatement:
        '[Editable Placeholder] Formulate a supervised classification workflow and verify preprocessing and baseline model behavior.',
      datasetInfo: 'Dataset details and feature schema pending verification against the repository.',
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'Classification'],
      methodology: [
        '[Editable Placeholder] Data inspection, feature preparation, train/test split, and classification modeling.',
        'Specific algorithms and hyperparameter choices pending final repository verification.',
      ],
      implementationDetails: [
        'Repository exists on GitHub; specific algorithm details and verified pipeline steps can be updated after reviewing the notebook/code.',
      ],
      results: 'Evaluation metrics pending verification (no unverified accuracy or F1-scores claimed).',
      contributionNote: 'Linked to verified repository; detailed methodology ready for expansion.',
      githubUrl: 'https://github.com/pranjali2006/heart_disease_prediction_ml',
      githubLabel: 'github.com/pranjali2006/heart_disease_prediction_ml',
      screenshot: '',
    },
    {
      id: 'email-spam-detection',
      priority: 4,
      title: 'Email Spam Detection',
      category: 'Machine Learning',
      domain: 'Machine Learning / Text Classification',
      status: 'Status to be Verified',
      statusClass: 'status-pending',
      summary:
        'Text classification project focused on distinguishing spam messages from legitimate email content using machine learning workflows.',
      objective:
        '[Editable Placeholder] Classify text messages into spam or non-spam categories through reproducible text preprocessing and ML classification.',
      problemStatement:
        '[Editable Placeholder] Convert unstructured text into numerical representations suitable for supervised classification.',
      datasetInfo: 'Dataset source and sample counts pending verification.',
      technologies: ['Python', 'Scikit-learn', 'Text Classification'],
      methodology: [
        '[Editable Placeholder] Text cleaning, vectorization, model training, and evaluation.',
        'Exact algorithms and preprocessing steps to be confirmed from repository source files.',
      ],
      implementationDetails: [
        'Repository linked below; metrics and specific classifier comparisons will be added once verified.',
      ],
      results: 'Model performance metrics pending verification.',
      contributionNote: 'Part of Machine Learning implementation repository.',
      githubUrl: 'https://github.com/pranjali2006/machine_learning_algorithms',
      githubLabel: 'github.com/pranjali2006/machine_learning_algorithms',
      screenshot: '',
    },
    {
      id: 'online-purchase-intention',
      priority: 5,
      title: 'Online Purchase Intention',
      category: 'Machine Learning',
      domain: 'Machine Learning / Classification',
      status: 'Status to be Verified',
      statusClass: 'status-pending',
      summary:
        'Classification project analyzing session behavior features to model online shopper purchase intention.',
      objective:
        '[Editable Placeholder] Model whether an online browsing session results in a completed purchase.',
      problemStatement:
        '[Editable Placeholder] Evaluate session-level features and build a supervised classification baseline.',
      datasetInfo: 'Dataset details and feature descriptions pending verification.',
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'Classification'],
      methodology: [
        '[Editable Placeholder] Exploratory checks, feature encoding, classifier training, and validation.',
      ],
      implementationDetails: [
        'Editable entry prepared; confirm dataset, exact algorithm, and evaluation workflow prior to final update.',
      ],
      results: 'Results and evaluation metrics pending verification.',
      contributionNote: 'Pending repository and implementation verification.',
      githubUrl: '',
      githubLabel: 'Repository link pending verification',
      screenshot: '',
    },
  ],

  additionalProjects: [
    {
      id: 'bike-sharing-regression',
      title: 'Bike Sharing Regression',
      category: 'Machine Learning',
      domain: 'Machine Learning / Regression',
      status: 'Status to be Verified',
      statusClass: 'status-pending',
      summary:
        'Supervised regression project exploring continuous demand prediction across temporal and environmental factors.',
      objective:
        '[Editable Placeholder] Estimate bike rental demand using regression modeling and residual evaluation.',
      problemStatement:
        '[Editable Placeholder] Predict numerical demand counts from calendar and weather-related predictors.',
      datasetInfo: 'Dataset attributes and split strategy pending verification.',
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'Regression'],
      methodology: [
        '[Editable Placeholder] Feature inspection, regression modeling, and error analysis.',
      ],
      implementationDetails: [
        'Editable placeholder awaiting confirmation of specific regression algorithms and notebook location.',
      ],
      results: 'Regression metrics (e.g., MAE/RMSE/R²) pending verification.',
      contributionNote: 'Pending implementation verification.',
      githubUrl: '',
      githubLabel: 'Repository link pending verification',
      screenshot: '',
    },
    {
      id: 'student-analysis-eda',
      title: 'Student Analysis EDA',
      category: 'Data Analytics & Applied Development',
      domain: 'Exploratory Data Analysis',
      status: 'Status to be Verified',
      statusClass: 'status-pending',
      summary:
        'Exploratory data analysis project examining patterns, distributions, and feature relationships in student data.',
      objective:
        '[Editable Placeholder] Uncover structured insights and feature correlations across student survey/academic records.',
      problemStatement:
        '[Editable Placeholder] Perform data cleaning, univariate/bivariate exploration, and visual pattern analysis.',
      datasetInfo: 'Dataset scope and exact columns pending verification against notebook.',
      technologies: ['Python', 'NumPy', 'Pandas', 'Exploratory Data Analysis'],
      methodology: [
        '[Editable Placeholder] Data inspection, missing-value handling, and statistical visualization.',
      ],
      implementationDetails: [
        'Linked to existing repository; specific findings and visual outputs can be added after verification.',
      ],
      results: 'Key analytical observations pending documentation.',
      contributionNote: 'Linked to verified repository.',
      githubUrl: 'https://github.com/pranjali2006/student_depression_analysis',
      githubLabel: 'github.com/pranjali2006/student_depression_analysis',
      screenshot: '',
    },
    {
      id: 'credit-card-fraud-eda',
      title: 'Credit Card Fraud EDA',
      category: 'Data Analytics & Applied Development',
      domain: 'Data Analytics',
      status: 'Status to be Verified',
      statusClass: 'status-pending',
      summary:
        'Data analytics and exploratory investigation of credit card transaction patterns and class distribution characteristics.',
      objective:
        '[Editable Placeholder] Analyze transaction distributions and highlight anomalies between legitimate and fraudulent records.',
      problemStatement:
        '[Editable Placeholder] Explore highly imbalanced transaction datasets to understand feature distributions prior to modeling.',
      datasetInfo: 'Dataset details and summary statistics pending verification.',
      technologies: ['Python', 'NumPy', 'Pandas', 'Data Analytics'],
      methodology: [
        '[Editable Placeholder] Distribution profiling, class-balance inspection, and feature summary analysis.',
      ],
      implementationDetails: [
        'Linked to existing repository; verified findings and figures pending documentation.',
      ],
      results: 'Analytical summary pending verification.',
      contributionNote: 'Linked to verified repository.',
      githubUrl: 'https://github.com/pranjali2006/credit_card_fraud_detection',
      githubLabel: 'github.com/pranjali2006/credit_card_fraud_detection',
      screenshot: '',
    },
    {
      id: 'krushimitra',
      title: 'KrushiMitra',
      category: 'Data Analytics & Applied Development',
      domain: 'Applied Development Project',
      status: 'Status to be Verified',
      statusClass: 'status-pending',
      summary:
        'Applied development project with editable scope and contribution details pending confirmation.',
      objective:
        '[Editable Placeholder] Describe the core goal and target users of KrushiMitra once confirmed.',
      problemStatement:
        '[Editable Placeholder] Outline the practical problem addressed by the project.',
      datasetInfo: 'Not applicable or pending verification.',
      technologies: ['[Editable Placeholder: Confirmed Technologies]'],
      methodology: [
        '[Editable Placeholder] System architecture, workflow, and implementation methodology.',
      ],
      implementationDetails: [
        'Collaborative / applied project entry — personal contributions will be explicitly separated from team work once verified.',
      ],
      results: 'Outcomes and screenshots pending verification.',
      contributionNote:
        'Important: Personal contributions vs. collaborative team features are pending explicit verification.',
      githubUrl: '',
      githubLabel: 'Repository link pending verification',
      screenshot: '',
    },
    {
      id: 'zila-valley',
      title: 'Zila Valley',
      category: 'Data Analytics & Applied Development',
      domain: 'Applied Development Project',
      status: 'Status to be Verified',
      statusClass: 'status-pending',
      summary:
        'Applied development project with editable scope and personal contribution notes pending verification.',
      objective:
        '[Editable Placeholder] Document the verified objective and functional scope of Zila Valley.',
      problemStatement:
        '[Editable Placeholder] Define the problem statement and user workflow.',
      datasetInfo: 'Not applicable or pending verification.',
      technologies: ['[Editable Placeholder: Confirmed Technologies]'],
      methodology: [
        '[Editable Placeholder] Development approach and technical architecture.',
      ],
      implementationDetails: [
        'Collaborative / applied project entry — personal contributions will be clearly distinguished once confirmed.',
      ],
      results: 'Outcomes and screenshots pending verification.',
      contributionNote:
        'Important: Personal contributions vs. collaborative team features are pending explicit verification.',
      githubUrl: '',
      githubLabel: 'Repository link pending verification',
      screenshot: '',
    },
  ],

  internships: [
    {
      id: 'exp-dasp',
      role: 'Digital Data Analyst Internship',
      organization: 'DASP',
      status: 'Completed',
      statusClass: 'status-completed',
      timeline: 'Completed: 15 October 2026',
      description:
        'Worked on real-world projects during the Digital Data Analyst Internship.',
      placeholders: [],
    },
    {
      id: 'exp-da-1',
      role: 'Data Analyst Internship #1',
      organization: '[Editable Placeholder: Organization Name]',
      status: 'Details Pending Verification',
      statusClass: 'status-pending',
      timeline: '[Editable Placeholder: Duration]',
      description:
        'Data Analyst internship experience reported; individual details are pending verification.',
      placeholders: [
        { label: 'Organization', value: '[Add verified organization]' },
        { label: 'Duration', value: '[Add start – end dates]' },
        { label: 'Responsibilities', value: '[Add verified responsibilities]' },
        { label: 'Technologies', value: '[Add confirmed tools/languages]' },
        { label: 'Work Completed', value: '[Add verified deliverables]' },
      ],
    },
    {
      id: 'exp-da-2',
      role: 'Data Analyst Internship #2',
      organization: '[Editable Placeholder: Organization Name]',
      status: 'Details Pending Verification',
      statusClass: 'status-pending',
      timeline: '[Editable Placeholder: Duration]',
      description:
        'Second Data Analyst internship experience reported; individual details are pending verification.',
      placeholders: [
        { label: 'Organization', value: '[Add verified organization]' },
        { label: 'Duration', value: '[Add start – end dates]' },
        { label: 'Responsibilities', value: '[Add verified responsibilities]' },
        { label: 'Technologies', value: '[Add confirmed tools/languages]' },
        { label: 'Work Completed', value: '[Add verified deliverables]' },
      ],
    },
    {
      id: 'exp-dev',
      role: 'Development Internship',
      organization: '[Editable Placeholder: Organization Name]',
      status: 'Details Pending Verification',
      statusClass: 'status-pending',
      timeline: '[Editable Placeholder: Duration]',
      description:
        'Development internship entry ready for verified organization, technical stack, and contribution details.',
      placeholders: [
        { label: 'Organization', value: '[Add verified organization]' },
        { label: 'Duration', value: '[Add start – end dates]' },
        { label: 'Development Technologies', value: '[Add confirmed stack]' },
        { label: 'Responsibilities', value: '[Add verified responsibilities]' },
        { label: 'Contributions', value: '[Add verified contributions]' },
      ],
    },
  ],

  training: [
    {
      id: 'train-aids',
      title: 'AI & Data Science Training',
      provider: '[Editable Placeholder: Training Provider]',
      duration: '[Editable Placeholder: Duration]',
      status: 'Professional Learning Experience',
      description:
        'Structured professional learning experience in Artificial Intelligence and Data Science, kept separate from formal internship employment.',
    },
  ],

  researchTracks: [
    {
      track: 'Neural Foundations & Optimization',
      description:
        'Exploring mathematical foundations, gradient flow, optimization dynamics, and multilayer neural representations.',
      topics: ['Artificial Neural Networks', 'Deep Learning'],
    },
    {
      track: 'Visual & Sequential Modeling',
      description:
        'Studying spatial feature extraction for vision tasks and sequential representations across time and language.',
      topics: [
        'Convolutional Neural Networks',
        'Computer Vision',
        'Recurrent Neural Networks',
        'Natural Language Processing',
      ],
    },
    {
      track: 'Attention, Transformers & Applied LLMs',
      description:
        'Building conceptual understanding of modern sequence architectures, foundation models, and grounded retrieval systems.',
      topics: [
        'Attention Mechanisms',
        'Transformers',
        'Large Language Models',
        'Retrieval-Augmented Generation',
      ],
    },
  ],

  certifications: [
    {
      title: 'Third Year Academic Standing — CGPA 9.63',
      issuer: 'B.Tech Artificial Intelligence and Data Science',
      status: 'Verified Academic Record',
      statusClass: 'status-completed',
      details:
        'Maintained a 9.63 CGPA through Third Year B.Tech coursework in Artificial Intelligence and Data Science.',
    },
    {
      title: '[Editable Certification Slot #1]',
      issuer: 'Provider & Credential ID Pending Verification',
      status: 'Placeholder',
      statusClass: 'status-pending',
      details:
        'Add verified certificate title, issuing organization, completion date, and credential verification link when available.',
    },
    {
      title: '[Editable Certification Slot #2]',
      issuer: 'Provider & Credential ID Pending Verification',
      status: 'Placeholder',
      statusClass: 'status-pending',
      details:
        'Reserved for verified AI, Machine Learning, Deep Learning, or Data Science certifications.',
    },
  ],
};

/* ==========================================================================
   DOM Helpers & Rendering
   ========================================================================== */
function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skillGroups
    .map(
      (group) => `
      <article class="surface-card">
        <div class="skill-card-header">
          <h3 class="skill-category-title">${escapeHtml(group.title)}</h3>
          <span class="status-pill ${escapeHtml(group.badgeClass)}">${escapeHtml(group.badge)}</span>
        </div>
        <ul class="tag-list">
          ${group.items
            .map(
              (skill) =>
                `<li class="tag ${group.isLearning ? 'tag-learning' : ''}">${escapeHtml(skill)}</li>`
            )
            .join('')}
        </ul>
        <p class="skill-note">${escapeHtml(group.note)}</p>
      </article>
    `
    )
    .join('');
}

function buildProjectCardHtml(project, isFeatured) {
  const repoAction = project.githubUrl
    ? `<a
         href="${escapeHtml(project.githubUrl)}"
         target="_blank"
         rel="noopener noreferrer"
         class="project-repo-link"
         aria-label="Open GitHub repository for ${escapeHtml(project.title)}"
       >
         <span>GitHub &nearr;</span>
       </a>`
    : `<span class="project-repo-pending">${escapeHtml(project.githubLabel)}</span>`;

  const priorityTag = isFeatured
    ? `<span class="mono-meta">Priority #${escapeHtml(project.priority)}</span>`
    : '';

  return `
    <article class="surface-card project-card" data-category="${escapeHtml(project.category)}">
      <div>
        <div class="project-top">
          <span class="project-domain">${escapeHtml(project.domain)}</span>
          <span class="status-pill ${escapeHtml(project.statusClass)}">${escapeHtml(project.status)}</span>
        </div>

        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-summary">${escapeHtml(project.summary)}</p>

        ${
          project.contributionNote
            ? `<p class="project-meta-note">${escapeHtml(project.contributionNote)}</p>`
            : ''
        }

        <ul class="tag-list" aria-label="Technologies">
          ${project.technologies.map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`).join('')}
        </ul>
      </div>

      <div class="project-footer">
        <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
          <button
            type="button"
            class="project-detail-btn"
            data-project-id="${escapeHtml(project.id)}"
          >
            View Details
          </button>
          ${priorityTag}
        </div>
        ${repoAction}
      </div>
    </article>
  `;
}

function renderProjects(filterCategory = 'all') {
  const featuredContainer = document.getElementById('featured-projects-grid');
  const additionalContainer = document.getElementById('additional-projects-grid');

  if (featuredContainer) {
    const sortedFeatured = [...PORTFOLIO_DATA.featuredProjects].sort(
      (a, b) => a.priority - b.priority
    );
    featuredContainer.innerHTML = sortedFeatured
      .map((project) => buildProjectCardHtml(project, true))
      .join('');
  }

  if (additionalContainer) {
    const filteredAdditional =
      filterCategory === 'all'
        ? PORTFOLIO_DATA.additionalProjects
        : PORTFOLIO_DATA.additionalProjects.filter(
            (project) => project.category === filterCategory
          );

    additionalContainer.innerHTML = filteredAdditional
      .map((project) => buildProjectCardHtml(project, false))
      .join('');
  }
}

function renderExperienceAndTraining() {
  const expContainer = document.getElementById('experience-list');
  const trainContainer = document.getElementById('training-list');

  if (expContainer) {
    expContainer.innerHTML = PORTFOLIO_DATA.internships
      .map((item) => {
        const placeholdersHtml =
          item.placeholders.length > 0
            ? `<div class="placeholder-fields">
                ${item.placeholders
                  .map(
                    (field) => `
                  <div class="placeholder-item">
                    <span class="placeholder-key">${escapeHtml(field.label)}</span>
                    <span class="placeholder-val">${escapeHtml(field.value)}</span>
                  </div>
                `
                  )
                  .join('')}
              </div>`
            : '';

        return `
          <article class="surface-card">
            <div class="experience-card-header">
              <div>
                <h3 class="experience-role">${escapeHtml(item.role)}</h3>
                <p class="experience-org">${escapeHtml(item.organization)}</p>
              </div>
              <div class="experience-meta-right">
                <span class="status-pill ${escapeHtml(item.statusClass)}">${escapeHtml(item.status)}</span>
                <span class="experience-date">${escapeHtml(item.timeline)}</span>
              </div>
            </div>
            <p class="experience-body">${escapeHtml(item.description)}</p>
            ${placeholdersHtml}
          </article>
        `;
      })
      .join('');
  }

  if (trainContainer) {
    trainContainer.innerHTML = PORTFOLIO_DATA.training
      .map(
        (item) => `
        <article class="surface-card">
          <div class="experience-card-header">
            <div>
              <h4 class="experience-role">${escapeHtml(item.title)}</h4>
              <p class="experience-org">${escapeHtml(item.provider)}</p>
            </div>
            <div class="experience-meta-right">
              <span class="status-pill status-progress">${escapeHtml(item.status)}</span>
              <span class="experience-date">${escapeHtml(item.duration)}</span>
            </div>
          </div>
          <p class="experience-body">${escapeHtml(item.description)}</p>
        </article>
      `
      )
      .join('');
  }
}

function renderResearch() {
  const container = document.getElementById('research-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.researchTracks
    .map(
      (track) => `
      <article class="surface-card">
        <h3 class="research-track-title">${escapeHtml(track.track)}</h3>
        <p class="research-track-desc">${escapeHtml(track.description)}</p>
        <ul class="tag-list">
          ${track.topics
            .map((topic) => `<li class="tag tag-learning">${escapeHtml(topic)}</li>`)
            .join('')}
        </ul>
      </article>
    `
    )
    .join('');
}

function renderCertifications() {
  const container = document.getElementById('certifications-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.certifications
    .map(
      (cert) => `
      <article class="surface-card">
        <span class="status-pill ${escapeHtml(cert.statusClass)}">${escapeHtml(cert.status)}</span>
        <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
        <p class="cert-meta" style="color:var(--accent-cyan);margin-bottom:0.5rem;">
          ${escapeHtml(cert.issuer)}
        </p>
        <p class="cert-meta">${escapeHtml(cert.details)}</p>
      </article>
    `
    )
    .join('');
}

/* ==========================================================================
   Project Detail Modal
   ========================================================================== */
let lastFocusedElement = null;

function findProjectById(id) {
  return (
    PORTFOLIO_DATA.featuredProjects.find((p) => p.id === id) ||
    PORTFOLIO_DATA.additionalProjects.find((p) => p.id === id) ||
    null
  );
}

function openProjectModal(projectId) {
  const project = findProjectById(projectId);
  const modal = document.getElementById('project-modal');
  const domainEl = document.getElementById('modal-domain');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const closeBtn = document.getElementById('modal-close');

  if (!project || !modal || !domainEl || !titleEl || !bodyEl) return;

  lastFocusedElement = document.activeElement;
  domainEl.textContent = `${project.domain} · ${project.status}`;
  titleEl.textContent = project.title;

  const screenshotHtml = project.screenshot
    ? `<div class="modal-block">
         <h3>Project Screenshot</h3>
         <img class="modal-screenshot" src="${escapeHtml(project.screenshot)}" alt="Screenshot of ${escapeHtml(project.title)}" />
       </div>`
    : '';

  const repoHtml = project.githubUrl
    ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
         Open GitHub Repository &nearr;
       </a>`
    : `<p><code>${escapeHtml(project.githubLabel)}</code></p>`;

  bodyEl.innerHTML = `
    ${screenshotHtml}
    <div class="modal-block">
      <h3>Objective</h3>
      <p>${escapeHtml(project.objective)}</p>
    </div>
    <div class="modal-block">
      <h3>Problem Statement</h3>
      <p>${escapeHtml(project.problemStatement)}</p>
    </div>
    <div class="modal-block">
      <h3>Dataset Information</h3>
      <p>${escapeHtml(project.datasetInfo)}</p>
    </div>
    <div class="modal-block">
      <h3>Technologies Used</h3>
      <ul class="tag-list">
        ${project.technologies.map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`).join('')}
      </ul>
    </div>
    <div class="modal-block">
      <h3>Methodology</h3>
      <ul>
        ${project.methodology.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
      </ul>
    </div>
    <div class="modal-block">
      <h3>Implementation Details</h3>
      <ul>
        ${project.implementationDetails.map((detail) => `<li>${escapeHtml(detail)}</li>`).join('')}
      </ul>
    </div>
    <div class="modal-block">
      <h3>Results &amp; Evaluation</h3>
      <p>${escapeHtml(project.results)}</p>
    </div>
    <div class="modal-block">
      <h3>GitHub Repository</h3>
      ${repoHtml}
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (closeBtn) closeBtn.focus();
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* ==========================================================================
   Resume Availability Check
   ========================================================================== */
function enableResumeDownload() {
  const pill = document.getElementById('resume-status-pill');
  const desc = document.getElementById('resume-description');
  const downloadLink = document.getElementById('resume-download-link');
  const requestLink = document.getElementById('resume-request-link');
  const heroResumeBtn = document.getElementById('hero-resume-btn');

  if (pill) {
    pill.textContent = 'PDF Available';
    pill.className = 'status-pill status-completed';
  }
  if (desc) {
    desc.textContent =
      'Download my verified curriculum vitae (PDF) covering education, technical skills, projects, and internship experience.';
  }
  if (downloadLink) downloadLink.hidden = false;
  if (requestLink) requestLink.hidden = true;
  if (heroResumeBtn) {
    heroResumeBtn.setAttribute('href', PORTFOLIO_DATA.resume.path);
    heroResumeBtn.setAttribute('download', 'Pranjali_Yewale_Resume.pdf');
  }
}

async function detectResumePdf() {
  if (PORTFOLIO_DATA.resume.available) {
    enableResumeDownload();
    return;
  }

  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    try {
      const response = await fetch(PORTFOLIO_DATA.resume.path, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('pdf')) {
        enableResumeDownload();
      }
    } catch {
      // Keep default pending state when resume.pdf is not yet present.
    }
  }
}

/* ==========================================================================
   Navigation, Filters, Contact & Initialization
   ========================================================================== */
function initNavigation() {
  const toggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  const navLinks = document.querySelectorAll('.primary-nav .nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const href = link.getAttribute('href');
              link.classList.toggle('is-active', href === `#${activeId}`);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

function initFiltersAndModals() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProjects(btn.dataset.filter || 'all');
    });
  });

  document.addEventListener('click', (event) => {
    const detailBtn = event.target.closest('.project-detail-btn');
    if (detailBtn) {
      openProjectModal(detailBtn.dataset.projectId);
      return;
    }

    const modalOverlay = document.getElementById('project-modal');
    if (event.target === modalOverlay || event.target.closest('#modal-close')) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
    }
  });
}

function initContactActions() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      const body = `Hello Pranjali,\n\n${message}\n\nBest regards,\n${name}`;
      const mailtoUrl = `mailto:yewalepranjali@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderSkills();
  renderProjects('all');
  renderExperienceAndTraining();
  renderResearch();
  renderCertifications();
  initNavigation();
  initFiltersAndModals();
  initContactActions();
  detectResumePdf();
});
