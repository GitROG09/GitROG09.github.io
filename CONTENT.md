# Content (single source of truth)

## Identity
Name: Gitesh Suryakant Patil
Role line: AI & Data Science Engineer specializing in Machine Learning, Applied AI and Data Science
Location: Pune, Maharashtra, India
Links: GitHub https://github.com/GitROG09 | LinkedIn https://www.linkedin.com/in/gitesh-patil-507431280 | Email giteshspatil905@gmail.com
Resume: /Gitesh_Patil_Resume.pdf
Status line: Open to full-time opportunities and internships.

## About
I build Python systems that use LLMs, NLP and data, from a document redaction tool on Azure OpenAI to a multi-agent system with a full test suite. I also clean and analyze real data, and I have led a two-person student team. I enjoy checking my own work: tests, review stages and failure injection.

## Experience
1. Project Intern (ML Developer), vConstruct Private Limited. Jul 2026 to Dec 2026. Internship completed in December 2026.
   Wrote the Python for a tool that redacts and pseudonymizes sensitive data in construction drawings and other construction documents, using Azure OpenAI, PyMuPDF and OCR. Includes a Streamlit review screen for human-in-the-loop review and batch runs, and quarantines failed outputs.
2. Data Analyst, Blood Warriors Foundation. Jan 2026 to Mar 2026.
   Cleaned donor records in Python (Pandas, NumPy), classified them by their properties, explored the data, and delivered a dashboard and campaign reports.
3. Power BI Intern, AICTE-Microsoft Elevate. Dec 2025 to Jan 2026.
   Completed training on Power BI, dashboards and data visualization, with Microsoft Learn modules and project work.

## Projects (in this order)
1. MEDHA, multi-agent intelligence system. Repo: https://github.com/GitROG09/MEDHA
   A planner turns one task into specialist subtasks with dependencies. A scheduler runs them under concurrency and deadline limits. Agents coordinate through an async message bus and shared context. An evidence ledger stores claims with their source agent and assumptions, and an LLM reviewer labels each claim accepted, rejected, needs revision or unverifiable, with a bounded repair loop. Pydantic-validated outputs, retry with backoff, per-task call and token budgets. Exposed as an MCP server. Runs on Groq and Google Gemini models. Four-arm benchmark harness. Pytest tests with mocked providers.
   Stack: Python, Pydantic, Pytest, MCP, async messaging, Groq, Google Gemini.
   Honest limits to show on the case study: no automatic web retrieval, the reviewer is an LLM, support rate is not accuracy, benchmark not yet run live.
   Repository architecture (snapshot d4af0e4519c7822eb005500de0f56fb8034382a5): CLI or MCP → orchestration → task planning → dependency-aware specialist execution → claim extraction and evidence ledger → review and repair → synthesis and report.
2. Construction Document Redaction (vConstruct internship project). No public repo.
   Finds and redacts sensitive information in construction documents, including drawings, while preserving technical content. Pseudonymization, metadata removal, post-processing verification, quarantine for failed outputs, autonomous and human-in-the-loop modes, batch processing.
   Stack: Python, Azure OpenAI, PyMuPDF, OCR, Streamlit, YAML.
3. RecruitIQ, AI hiring intelligence platform. Team lead, team of 2. Repo: https://github.com/GitROG09/RecruitIQ
   Hybrid ranking engine scoring candidates on six dimensions (experience, skills, career, behavior, recruiter signals, semantic similarity from Sentence Transformers embeddings) combined by adjustable weights, with an explainable score breakdown. Streamlit and Plotly dashboard with uploads, leaderboard, radar charts and CSV/JSON export.
   Stack: Python, Sentence Transformers, Scikit-learn, Pandas, Streamlit, Plotly.
   Repository architecture (snapshot 67bd5844a230e518b3cbdbcd1cd1708ed80280e6): Streamlit inputs → job and candidate preparation → semantic embeddings → candidate analysis → hybrid matching → ranking → dashboard and CSV/JSON export.
4. Construction Drawing Classifier (vConstruct Hackathon 2026, 2nd place). No public repo.
   Built solo in 12 hours. Classifies drawing PDFs into six disciplines with a confidence score, and redacts names, phone numbers, email IDs, project IDs and internal references.
   Stack: Python, NLP, NER, Regex, PDF processing.

## Skills (grouped, no proficiency bars)
Languages: Python, C++, JavaScript, SQL (basics)
AI and ML: LLM APIs, Azure OpenAI, Generative AI, NLP, NER, Sentence Transformers, Scikit-learn, multi-agent systems, MCP
Data: Pandas, NumPy, Matplotlib, Plotly, Power BI, exploratory data analysis
Tools: Git, GitHub, Docker, Azure, Pytest, Streamlit, REST APIs
Foundations: data structures and algorithms, object-oriented programming, linear algebra, probability, statistics

## Achievements
2nd Place, vConstruct Hackathon 2026 (individual)
Finalist, Meta PyTorch/OpenEnv Hackathon (Scaler School of Technology)
Winner, National Robotics Competition (NRC), IIT Bombay
Participated in hackathons and technical competitions

## Leadership
Secretary, Society for Data Science (S4DS): planned technical events including VORTEXA, coordinated student teams and faculty.
Public Relations Head, ByteMinds Society: external communication, event promotion and participant engagement.
ATL Trainer, Atal Tinkering Labs (NITI Aayog): trained students in Arduino, electronics, sensors and embedded systems.

## Education
B.E. in Artificial Intelligence and Data Science, Dr. D. Y. Patil Institute of Technology, Pimpri, Pune. 2023 to 2027. Expected graduation: 2027. CGPA 8.59/10.
12th (MSBSHSE), 2023: 85%. 10th (MSBSHSE), 2021: 96.20%.

## Never show
Phone, addresses, date of birth, marital status, EVRO, The Developers Arena, client names, API costs or model price comparisons.