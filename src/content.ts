export const content = {
  identity: {
    name: "Gitesh Suryakant Patil",
    roleLine:
      "AI & Data Science Engineer specializing in Machine Learning, Applied AI and Data Science",
    location: "Pune, Maharashtra, India",
    links: {
      github: "https://github.com/GitROG09",
      linkedin: "https://www.linkedin.com/in/gitesh-patil-507431280",
      email: "giteshspatil905@gmail.com",
    },
    resume: "/Gitesh_Patil_Resume.pdf",
    statusLine:
      "Open to full-time opportunities and internships.",
  },
  about:
    "I build Python systems that use LLMs, NLP and data, from a document redaction tool on Azure OpenAI to a multi-agent system with a full test suite. I also clean and analyze real data, and I have led a two-person student team. I enjoy checking my own work: tests, review stages and failure injection.",
  experience: [
    {
      role: "Project Intern (ML Developer)",
      organization: "vConstruct Private Limited",
      period: "Jul 2026 to Dec 2026",
      status: "Internship completed in December 2026.",
      description:
        "Wrote the Python for a tool that redacts and pseudonymizes sensitive data in construction drawings and other construction documents, using Azure OpenAI, PyMuPDF and OCR. Includes a Streamlit review screen for human-in-the-loop review and batch runs, and quarantines failed outputs.",
    },
    {
      role: "Data Analyst",
      organization: "Blood Warriors Foundation",
      period: "Jan 2026 to Mar 2026",
      description:
        "Cleaned donor records in Python (Pandas, NumPy), classified them by their properties, explored the data, and delivered a dashboard and campaign reports.",
    },
    {
      role: "Power BI Intern",
      organization: "AICTE-Microsoft Elevate",
      period: "Dec 2025 to Jan 2026",
      description:
        "Completed training on Power BI, dashboards and data visualization, with Microsoft Learn modules and project work.",
    },
  ],
  projects: [
    {
      name: "MEDHA",
      subtitle: "multi-agent intelligence system",
      slug: "medha",
      summary: "A multi-agent system for planning, coordinating and reviewing evidence.",
      repository: "https://github.com/GitROG09/MEDHA",
      description:
        "A planner turns one task into specialist subtasks with dependencies. A scheduler runs them under concurrency and deadline limits. Agents coordinate through an async message bus and shared context. An evidence ledger stores claims with their source agent and assumptions, and an LLM reviewer labels each claim accepted, rejected, needs revision or unverifiable, with a bounded repair loop. Pydantic-validated outputs, retry with backoff, per-task call and token budgets. Exposed as an MCP server. Runs on Groq and Google Gemini models. Four-arm benchmark harness. Pytest tests with mocked providers.",
      stack: [
        "Python",
        "Pydantic",
        "Pytest",
        "MCP",
        "async messaging",
        "Groq",
        "Google Gemini",
      ],
      limits: [
        "no automatic web retrieval",
        "the reviewer is an LLM",
        "support rate is not accuracy",
        "benchmark not yet run live",
      ],
      caseStudy: {
        problem: "Turn one task into specialist subtasks with dependencies and review the resulting claims.",
        approach:
          "A planner creates subtasks; a scheduler runs them under concurrency and deadline limits. Agents coordinate through an async message bus and shared context.",
        built: [
          "An evidence ledger stores claims with their source agent and assumptions. An LLM reviewer labels each claim accepted, rejected, needs revision or unverifiable, with a bounded repair loop.",
          "Pydantic-validated outputs, retry with backoff, per-task call and token budgets, and an MCP server.",
          "A four-arm benchmark harness and pytest tests with mocked providers. Runs on Groq and Google Gemini models.",
        ],
        testing: "A four-arm benchmark harness and pytest tests with mocked providers. The benchmark has not yet been run live.",
        architecture: {
          revision: "d4af0e4519c7822eb005500de0f56fb8034382a5",
          stages: [
            [{ label: "CLI", path: "main.py" }, { label: "MCP tools", path: "mcp_server/tools.py" }],
            [{ label: "Orchestration", path: "core/orchestrator.py" }],
            [{ label: "Task planning", path: "core/planner.py" }],
            [{ label: "Specialist execution", path: "core/execution_engine.py" }],
            [{ label: "Claim extraction", path: "verification/claim_extractor.py" }],
            [{ label: "Evidence ledger", path: "verification/evidence_ledger.py" }],
            [{ label: "Adversarial review", path: "verification/adversarial_reviewer.py" }],
            [{ label: "Repair and re-review", path: "verification/repair_engine.py" }],
            [{ label: "Synthesis and report", path: "core/orchestrator.py" }],
          ],
        },
        pipeline: {
          nodes: [["Task"], ["Planner", "scheduler"], ["Specialists", "shared context"], ["Evidence ledger", "LLM reviewer"]],
          edges: [[0, 1], [1, 2], [2, 3]],
        },
      },
    },
    {
      name: "Construction Document Redaction",
      subtitle: "vConstruct internship project",
      slug: "construction-document-redaction",
      summary: "Redacting sensitive information in construction documents while preserving technical content.",
      description:
        "Finds and redacts sensitive information in construction documents, including drawings, while preserving technical content. Pseudonymization, metadata removal, post-processing verification, quarantine for failed outputs, autonomous and human-in-the-loop modes, batch processing.",
      stack: ["Python", "Azure OpenAI", "PyMuPDF", "OCR", "Streamlit", "YAML"],
      // TODO: Add documented limitations for this project.
      caseStudy: {
        problem: "Find and redact sensitive information in construction documents, including drawings, while preserving technical content.",
        approach:
          "The tool uses Azure OpenAI, PyMuPDF and OCR, with autonomous and human-in-the-loop modes and batch processing.",
        built: [
          "Python for redaction and pseudonymization, metadata removal and post-processing verification.",
          "A Streamlit review screen for human-in-the-loop review and batch runs, with quarantine for failed outputs.",
        ],
        pipeline: {
          nodes: [["Documents", "and drawings"], ["Redaction", "pseudonymization"], ["Verification", "review"], ["Outputs", "quarantine"]],
          edges: [[0, 1], [1, 2], [2, 3]],
        },
      },
    },
    {
      name: "RecruitIQ",
      subtitle: "AI hiring intelligence platform",
      slug: "recruitiq",
      summary: "An explainable hybrid ranking engine for candidate assessment.",
      repository: "https://github.com/GitROG09/RecruitIQ",
      description:
        "Hybrid ranking engine scoring candidates on six dimensions (experience, skills, career, behavior, recruiter signals, semantic similarity from Sentence Transformers embeddings) combined by adjustable weights, with an explainable score breakdown. Streamlit and Plotly dashboard with uploads, leaderboard, radar charts and CSV/JSON export.",
      stack: [
        "Python",
        "Sentence Transformers",
        "Scikit-learn",
        "Pandas",
        "Streamlit",
        "Plotly",
      ],
      leadership: "Team lead, team of 2",
      // TODO: Add documented limitations for this project.
      caseStudy: {
        problem: "Score candidates across six dimensions with an explainable score breakdown.",
        approach:
          "A hybrid ranking engine combines experience, skills, career, behavior, recruiter signals and semantic similarity from Sentence Transformers embeddings using adjustable weights.",
        built: [
          "Led a team of two building an AI hiring intelligence platform.",
          "A Streamlit and Plotly dashboard with uploads, a leaderboard, radar charts and CSV/JSON export.",
        ],
        architecture: {
          revision: "67bd5844a230e518b3cbdbcd1cd1708ed80280e6",
          stages: [
            [{ label: "Streamlit inputs", path: "app.py" }],
            [{ label: "Job preparation", path: "src/factories/job_factory.py" }, { label: "Candidate preparation", path: "src/factories/candidate_factory.py" }],
            [{ label: "Semantic embeddings", path: "src/matching/semantic_matcher.py" }],
            [{ label: "Candidate analysis", path: "src/analyzers/candidate_analyzer.py" }],
            [{ label: "Hybrid matching", path: "src/matching/matcher.py" }],
            [{ label: "Ranking", path: "src/core/ranking_engine.py" }],
            [{ label: "Dashboard", path: "src/ui/leaderboard.py" }, { label: "CSV / JSON export", path: "src/core/output_writer.py" }],
          ],
        },
        pipeline: {
          nodes: [["Uploads"], ["Six scoring", "dimensions"], ["Weighted", "ranking"], ["Dashboard", "and export"]],
          edges: [[0, 1], [1, 2], [2, 3]],
        },
      },
    },
    {
      name: "Construction Drawing Classifier",
      subtitle: "vConstruct Hackathon 2026, 2nd place",
      slug: "construction-drawing-classifier",
      summary: "Classifying drawing PDFs by discipline and redacting sensitive information.",
      description:
        "Built solo in 12 hours. Classifies drawing PDFs into six disciplines with a confidence score, and redacts names, phone numbers, email IDs, project IDs and internal references.",
      stack: ["Python", "NLP", "NER", "Regex", "PDF processing"],
      // TODO: Add documented limitations for this project.
      caseStudy: {
        problem: "Classify drawing PDFs into six disciplines and redact sensitive information.",
        approach:
          "The classifier assigns a discipline with a confidence score and redacts names, phone numbers, email IDs, project IDs and internal references.",
        built: [
          "Built solo in 12 hours for the vConstruct Hackathon 2026, where it placed second.",
        ],
        pipeline: {
          nodes: [["Drawing PDFs"], ["Classification"], ["Six disciplines", "confidence score"], ["Redaction"]],
          edges: [[0, 1], [1, 2], [0, 3]],
        },
      },
    },
  ],
  skills: {
    Languages: ["Python", "C++", "JavaScript", "SQL (basics)"],
    "AI and ML": [
      "LLM APIs",
      "Azure OpenAI",
      "Generative AI",
      "NLP",
      "NER",
      "Sentence Transformers",
      "Scikit-learn",
      "multi-agent systems",
      "MCP",
    ],
    Data: ["Pandas", "NumPy", "Matplotlib", "Plotly", "Power BI", "exploratory data analysis"],
    Tools: ["Git", "GitHub", "Docker", "Azure", "Pytest", "Streamlit", "REST APIs"],
    Foundations: [
      "data structures and algorithms",
      "object-oriented programming",
      "linear algebra",
      "probability",
      "statistics",
    ],
  },
  achievements: [
    "2nd Place, vConstruct Hackathon 2026 (individual)",
    "Finalist, Meta PyTorch/OpenEnv Hackathon (Scaler School of Technology)",
    "Winner, National Robotics Competition (NRC), IIT Bombay",
    "Participated in hackathons and technical competitions",
  ],
  leadership: [
    "Secretary, Society for Data Science (S4DS): planned technical events including VORTEXA, coordinated student teams and faculty.",
    "Public Relations Head, ByteMinds Society: external communication, event promotion and participant engagement.",
    "ATL Trainer, Atal Tinkering Labs (NITI Aayog): trained students in Arduino, electronics, sensors and embedded systems.",
  ],
  education: {
    degree: "B.E. in Artificial Intelligence and Data Science",
    institution: "Dr. D. Y. Patil Institute of Technology, Pimpri, Pune",
    period: "2023 to 2027",
    graduation: "2027",
    cgpa: "8.59/10",
    school: [
      "12th (MSBSHSE), 2023: 85%",
      "10th (MSBSHSE), 2021: 96.20%",
    ],
  },
} as const;
