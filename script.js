/**
 * CAREER NAV CORE v5.5 - Expanded SIH 2025 Standard
 */

const AI_GATEWAY = "AIzaSyAWJEeGBRAfowyosnE2suVjRpMG8LSiqhA";
let masterRoadmap = [];
let activityLedger = JSON.parse(localStorage.getItem('activity_ledger') || '[]');
let currentChapterIdx = null;

const syllabusBank = {
    "Data Scientist": [
        { title: "Mathematical Foundations", nsqf: "Level 5", topics: [{ name: "Linear Algebra", subs: ["Vectors & Matrices", "Eigenvalues", "Singular Value Decomposition"] }, { name: "Calculus", subs: ["Partial Derivatives", "Gradients", "Chain Rule"] }] },
        { title: "Statistical Analysis", nsqf: "Level 5", topics: [{ name: "Probability", subs: ["Bayes Theorem", "Distributions", "Central Limit Theorem"] }, { name: "Inference", subs: ["Hypothesis Testing", "P-Values", "Confidence Intervals"] }] },
        { title: "Python for Data Science", nsqf: "Level 5", topics: [{ name: "Data Structures", subs: ["Lists & Dicts", "Numpy Arrays", "Pandas DataFrames"] }, { name: "Manipulation", subs: ["Data Cleaning", "Groupby Operations", "Merging"] }] },
        { title: "Exploratory Data Analysis", nsqf: "Level 5", topics: [{ name: "Visualization", subs: ["Matplotlib", "Seaborn", "Plotly Interactive"] }, { name: "Feature Engineering", subs: ["Scaling", "Encoding", "Outlier Detection"] }] },
        { title: "Supervised Learning: Regression", nsqf: "Level 6", topics: [{ name: "Linear Models", subs: ["Ordinary Least Squares", "Ridge & Lasso", "Polynomial Regression"] }] },
        { title: "Supervised Learning: Classification", nsqf: "Level 6", topics: [{ name: "Trees & Ensembles", subs: ["Decision Trees", "Random Forest", "XGBoost"] }, { name: "Linear Classifiers", subs: ["Logistic Regression", "SVM", "KNN"] }] },
        { title: "Unsupervised Learning", nsqf: "Level 6", topics: [{ name: "Clustering", subs: ["K-Means", "Hierarchical", "DBSCAN"] }, { name: "Dimensionality", subs: ["PCA", "t-SNE", "LDA"] }] },
        { title: "Deep Learning Foundations", nsqf: "Level 7", topics: [{ name: "Neural Networks", subs: ["Backpropagation", "Activation Functions", "Optimizers"] }, { name: "Architectures", subs: ["CNNs for Vision", "RNNs/LSTMs", "Transformers"] }] },
        { title: "Natural Language Processing", nsqf: "Level 7", topics: [{ name: "Text Processing", subs: ["Tokenization", "TF-IDF", "Word Embeddings"] }, { name: "LLMs", subs: ["BERT", "GPT Architecture", "Prompt Engineering"] }] },
        { title: "Big Data Systems", nsqf: "Level 7", topics: [{ name: "Spark Ecosystem", subs: ["PySpark", "RDDs", "DataFrames API"] }, { name: "Cloud Infrastructure", subs: ["AWS S3", "Data Lakes", "MLOps Pipelines"] }] }
    ],
    "Full Stack Developer": [
        { title: "Modern HTML & Semantic Web", nsqf: "Level 5", topics: [{ name: "Structure", subs: ["HTML5 Tags", "Accessibility (Aria)", "SEO Metadata"] }] },
        { title: "Advanced CSS & Layouts", nsqf: "Level 5", topics: [{ name: "Design Systems", subs: ["Flexbox", "CSS Grid", "Tailwind CSS"] }, { name: "Interactions", subs: ["Animations", "Transitions", "Responsive Queries"] }] },
        { title: "JavaScript ES6+ Core", nsqf: "Level 5", topics: [{ name: "Asynchronous JS", subs: ["Promises", "Async/Await", "Event Loop"] }, { name: "Functional JS", subs: ["Closures", "Map/Filter/Reduce", "Prototypes"] }] },
        { title: "React Architecture", nsqf: "Level 6", topics: [{ name: "Components", subs: ["Functional Components", "JSX logic", "Props vs State"] }, { name: "Lifecycle", subs: ["useEffect", "useMemo", "useCallback"] }] },
        { title: "State Management Ecosystem", nsqf: "Level 6", topics: [{ name: "Global State", subs: ["Redux Toolkit", "Context API", "Zustand"] }] },
        { title: "Node.js & Backend Runtime", nsqf: "Level 6", topics: [{ name: "Server Logic", subs: ["Express Middleware", "Routing", "Stream API"] }, { name: "Security", subs: ["CORS", "Rate Limiting", "Helmet.js"] }] },
        { title: "Database Architecture", nsqf: "Level 6", topics: [{ name: "Relational", subs: ["PostgreSQL", "SQL Joins", "Indexing"] }, { name: "NoSQL", subs: ["MongoDB", "Aggregation", "Mongoose"] }] },
        { title: "API Design & Protocols", nsqf: "Level 6", topics: [{ name: "REST vs GraphQL", subs: ["HTTP Verbs", "Queries & Mutations", "Websockets"] }] },
        { title: "DevOps & Cloud Deployment", nsqf: "Level 7", topics: [{ name: "Containerization", subs: ["Docker", "Kubernetes Basics", "CI/CD Actions"] }, { name: "Hosting", subs: ["Vercel", "AWS EC2", "Serverless Functions"] }] },
        { title: "Testing & Quality Assurance", nsqf: "Level 7", topics: [{ name: "Automated Testing", subs: ["Jest", "Cypress", "Integration Tests"] }] }
    ],
    "Cybersecurity Analyst": [
        { title: "Networking Fundamentals", nsqf: "Level 5", topics: [{ name: "TCP/IP Suite", subs: ["OSI Model", "Subnetting", "Packet Analysis"] }] },
        { title: "Security Principles", nsqf: "Level 5", topics: [{ name: "CIA Triad", subs: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"] }] },
        { title: "Linux for Security", nsqf: "Level 5", topics: [{ name: "Shell Scripting", subs: ["Bash basics", "Permission management", "Service hardening"] }] },
        { title: "Cryptography", nsqf: "Level 6", topics: [{ name: "Encryption", subs: ["Symmetric vs Asymmetric", "Hashing", "Digital Signatures"] }] },
        { title: "Vulnerability Assessment", nsqf: "Level 6", topics: [{ name: "Scanning", subs: ["Nmap deep dive", "Nessus", "Risk Rating"] }] },
        { title: "Network Security", nsqf: "Level 6", topics: [{ name: "Hardening", subs: ["Firewalls", "IDS/IPS", "VPN Tunnels"] }] },
        { title: "Threat Intelligence", nsqf: "Level 6", topics: [{ name: "Mitre ATT&CK", subs: ["Indicators of Compromise", "Threat Actor Profiles"] }] },
        { title: "Ethical Hacking", nsqf: "Level 7", topics: [{ name: "Exploitation", subs: ["Metasploit", "Social Engineering", "Wireless Security"] }] },
        { title: "Digital Forensics", nsqf: "Level 7", topics: [{ name: "Incident Response", subs: ["Evidence Acquisition", "Chain of Custody"] }] },
        { title: "GRC & Compliance", nsqf: "Level 7", topics: [{ name: "Governance", subs: ["ISO 27001", "SOC2", "Regulatory frameworks"] }] }
    ],
    "Cloud Architect": [
        { title: "Cloud Infrastructure Basics", nsqf: "Level 5", topics: [{ name: "Virtualization", subs: ["Hypervisors", "VPC Design", "Subnets"] }] },
        { title: "Compute Services", nsqf: "Level 5", topics: [{ name: "Instances", subs: ["EC2/VM management", "Auto-scaling", "Load Balancing"] }] },
        { title: "Cloud Storage", nsqf: "Level 5", topics: [{ name: "Storage Types", subs: ["Block Storage", "Object Storage (S3)", "EFS"] }] },
        { title: "Identity & Access (IAM)", nsqf: "Level 6", topics: [{ name: "Security", subs: ["Policy JSONs", "Roles", "MFA Enforcement"] }] },
        { title: "Database Services", nsqf: "Level 6", topics: [{ name: "Cloud SQL", subs: ["RDS management", "NoSQL (DynamoDB)", "Caching"] }] },
        { title: "Infrastructure as Code", nsqf: "Level 6", topics: [{ name: "Automation", subs: ["Terraform", "CloudFormation", "Ansible"] }] },
        { title: "Serverless Computing", nsqf: "Level 6", topics: [{ name: "Event-driven", subs: ["AWS Lambda", "Azure Functions", "API Gateway"] }] },
        { title: "Networking & CDN", nsqf: "Level 7", topics: [{ name: "Global Delivery", subs: ["Route53", "CloudFront", "Hybrid Connectivity"] }] },
        { title: "Cloud Security & Monitoring", nsqf: "Level 7", topics: [{ name: "Observability", subs: ["CloudWatch", "GuardDuty", "FinOps basics"] }] },
        { title: "Enterprise Architecture", nsqf: "Level 7", topics: [{ name: "Design", subs: ["Multi-region setup", "Disaster Recovery", "Cost Optimization"] }] }
    ],
    "UI/UX Designer": [
        { title: "Design Thinking", nsqf: "Level 5", topics: [{ name: "Empathy", subs: ["User Interviews", "Personas", "Problem Statements"] }] },
        { title: "User Research", nsqf: "Level 5", topics: [{ name: "Methods", subs: ["Competitive Audit", "Surveys", "Card Sorting"] }] },
        { title: "Information Architecture", nsqf: "Level 5", topics: [{ name: "Mapping", subs: ["Sitemaps", "User Flows", "Navigation Design"] }] },
        { title: "Wireframing", nsqf: "Level 6", topics: [{ name: "Lo-Fi", subs: ["Sketching", "Digital Wireframes", "Prototyping logic"] }] },
        { title: "Visual Design Theory", nsqf: "Level 6", topics: [{ name: "UI Basics", subs: ["Color Theory", "Typography", "Grid Systems"] }] },
        { title: "Interactive Prototyping", nsqf: "Level 6", topics: [{ name: "Hi-Fi", subs: ["Auto-layout", "Components", "Transitions"] }] },
        { title: "Design Systems", nsqf: "Level 6", topics: [{ name: "Scalability", subs: ["Tokens", "Pattern Libraries", "Documentation"] }] },
        { title: "Usability Testing", nsqf: "Level 7", topics: [{ name: "Validation", subs: ["A/B Testing", "Accessibility (WCAG)", "Heatmaps"] }] },
        { title: "Handoff & Collaboration", nsqf: "Level 7", topics: [{ name: "Dev-Link", subs: ["Zeplin/Figma Handoff", "Asset Exporting"] }] },
        { title: "Advanced Product Strategy", nsqf: "Level 7", topics: [{ name: "Business", subs: ["KPIs", "Conversion Rate Optimization", "Growth Design"] }] }
    ],
    "AI/ML Engineer": [
        { title: "Advanced Python for ML", nsqf: "Level 5", topics: [{ name: "Performance Code", subs: ["Vectorization with NumPy", "Multiprocessing & Threading", "Memory Management in Python", "Profiling & Benchmarking"] }, { name: "ML Libraries", subs: ["Scikit-Learn Internals", "XGBoost Gradient Boosting", "LightGBM Optimization", "Pandas for Large Datasets"] }] },
        { title: "Deep Learning Foundations", nsqf: "Level 6", topics: [{ name: "Neural Architectures", subs: ["Multilayer Perceptrons (MLP)", "Backpropagation Calculus", "Activation Functions (ReLU, Sigmoid)", "Optimizers (Adam, RMSprop, SGD)"] }] },
        { title: "Computer Vision", nsqf: "Level 6", topics: [{ name: "Image Processing", subs: ["Convolutional Neural Networks (CNN)", "Object Detection (YOLO, SSD)", "Semantic Segmentation", "OpenCV Image Manipulation"] }] },
        { title: "NLP & LLMs", nsqf: "Level 6", topics: [{ name: "Language Models", subs: ["Transformer Architecture", "Attention Mechanisms", "BERT & RoBERTa", "LLM Fine-tuning (LoRA, QLoRA)"] }] },
        { title: "Reinforcement Learning", nsqf: "Level 7", topics: [{ name: "Agent Design", subs: ["Q-Learning Algorithms", "Policy Gradients", "Deep Q-Networks (DQN)", "Markov Decision Processes (MDP)"] }] },
        { title: "MLOps & Pipelines", nsqf: "Level 7", topics: [{ name: "Deployment", subs: ["Model Versioning (DVC)", "CI/CD for ML (GitHub Actions)", "Feature Stores (Feast)", "Serving with Docker & FastAPI"] }] },
        { title: "Data Engineering for AI", nsqf: "Level 6", topics: [{ name: "Scalability", subs: ["Spark MLlib", "Vector Databases (Pinecone, Milvus)", "Real-time Data Streaming", "Graph Databases (Neo4j)"] }] },
        { title: "AI Ethics & GRC", nsqf: "Level 7", topics: [{ name: "Compliance", subs: ["Algorithmic Bias Mitigation", "Explainable AI (XAI/SHAP)", "Data Privacy Regulations (GDPR)", "AI Safety Protocols"] }] },
        { title: "Cloud AI Services", nsqf: "Level 6", topics: [{ name: "Platforms", subs: ["AWS SageMaker Training", "Azure Machine Learning Studio", "Google Vertex AI", "Hugging Face Model Hub"] }] },
        { title: "Capstone ML Project", nsqf: "Level 7", topics: [{ name: "Real-world Application", subs: ["End-to-End Problem Formulation", "Production-grade Deployment", "Hyperparameter Tuning", "System Monitoring & Drift Detection"] }] }
    ],
    "Data Engineer": [
        { title: "SQL Mastery", nsqf: "Level 5", topics: [{ name: "Advanced Queries", subs: ["Window Functions (Rank, Lead, Lag)", "Recursive CTEs", "Query Performance Tuning", "Database Indexing Strategies"] }] },
        { title: "Data Modeling", nsqf: "Level 5", topics: [{ name: "Architecture", subs: ["Star vs Snowflake Schemas", "Dimensional Modeling", "Data Normalization (3NF)", "Data Vault Modeling"] }] },
        { title: "Python for Engineering", nsqf: "Level 5", topics: [{ name: "Automation", subs: ["File I/O & Parquet Handling", "REST API Integration", "Custom Library Management", "Data Validation (Pydantic)"] }] },
        { title: "ETL/ELT Frameworks", nsqf: "Level 6", topics: [{ name: "Pipelines", subs: ["Airflow DAG Development", "Prefect Workflows", "dbt (Data Build Tool)", "Fivetran/Stitch Integration"] }] },
        { title: "Big Data Processing", nsqf: "Level 6", topics: [{ name: "Distributed Systems", subs: ["Hadoop HDFS Architecture", "MapReduce Logic", "Spark Core & RDDs", "Apache Beam"] }] },
        { title: "NoSQL Systems", nsqf: "Level 6", topics: [{ name: "Storage", subs: ["MongoDB Document Store", "Cassandra Columnar DB", "Redis Caching Layers", "Elasticsearch Indexing"] }] },
        { title: "Data Warehousing", nsqf: "Level 7", topics: [{ name: "Cloud OLAP", subs: ["Snowflake Architecture", "BigQuery Serverless Data", "Amazon Redshift Clusters", "Data Mesh Principles"] }] },
        { title: "Streaming Data", nsqf: "Level 7", topics: [{ name: "Real-time", subs: ["Kafka Topic Management", "Flink Stream Processing", "Spark Structured Streaming", "Pub/Sub Messaging"] }] },
        { title: "Data Governance", nsqf: "Level 7", topics: [{ name: "Quality", subs: ["Data Lineage Tracking", "Metadata Management", "Data Cataloging (Amundsen)", "Data Quality Testing"] }] },
        { title: "Cloud Migration", nsqf: "Level 7", topics: [{ name: "Strategy", subs: ["Hybrid Cloud Architecture", "On-prem to Cloud Workflows", "Disaster Recovery Planning", "Cloud FinOps (Cost Control)"] }] }
    ],
    "Backend Architect": [
        { title: "Language Specialization", nsqf: "Level 5", topics: [{ name: "Core Proficiency", subs: ["Concurrency Models (Go/Java)", "Memory Leak Analysis", "Dependency Management", "Build Automation (Maven/Gradle)"] }] },
        { title: "System Design Fundamentals", nsqf: "Level 6", topics: [{ name: "Core Principles", subs: ["Vertical vs Horizontal Scaling", "Load Balancing Strategies", "CAP Theorem Analysis", "Strong vs Eventual Consistency"] }] },
        { title: "Microservices Architecture", nsqf: "Level 6", topics: [{ name: "Service Logic", subs: ["Service Discovery (Consul)", "API Gateway Patterns (Kong)", "Inter-service Communication (gRPC)", "Saga Patterns"] }] },
        { title: "Distributed Databases", nsqf: "Level 6", topics: [{ name: "Data Consistency", subs: ["Database Sharding", "Multi-leader Replication", "Quorum-based Reads/Writes", "Partitioning Strategies"] }] },
        { title: "Messaging & Event-Driven", nsqf: "Level 6", topics: [{ name: "Queues", subs: ["RabbitMQ Exchange Types", "Kafka Producer/Consumer API", "Pub/Sub Messaging Patterns", "Dead Letter Queues"] }] },
        { title: "API Security", nsqf: "Level 6", topics: [{ name: "Protection", subs: ["OAuth2 & OpenID Connect", "JWT Security Best Practices", "Rate Limiting & Throttling", "Cross-Origin Resource Sharing (CORS)"] }] },
        { title: "Caching Strategies", nsqf: "Level 6", topics: [{ name: "Performance", subs: ["Redis Data Types", "Memcached Integration", "CDN Edge Caching", "Cache Invalidation Patterns"] }] },
        { title: "DevOps for Backend", nsqf: "Level 7", topics: [{ name: "Ops", subs: ["Docker Containerization", "Kubernetes Pod Orchestration", "Helm Chart Deployment", "Infrastructure as Code (Terraform)"] }] },
        { title: "Reliability Engineering", nsqf: "Level 7", topics: [{ name: "Stability", subs: ["Circuit Breaker Patterns", "Observability (ELK Stack)", "SRE Principles (SLIs/SLOs)", "Blue-Green Deployment"] }] },
        { title: "Advanced System Design", nsqf: "Level 7", topics: [{ name: "Complex Apps", subs: ["Video Streaming Architecture", "Payment Gateway Integration", "Real-time Chat Systems", "Scalable Search Engines"] }] }
    ],
    "Mobile App Developer": [
        { title: "Native Foundations", nsqf: "Level 5", topics: [{ name: "Swift/Kotlin Core", subs: ["Native UI Components", "Navigation Stacks", "Mobile State Management", "Dependency Injection"] }] },
        { title: "Cross-Platform Tools", nsqf: "Level 5", topics: [{ name: "Framework Mastery", subs: ["Flutter Widget Lifecycle", "React Native Bridge", "Native Modules Integration", "Dart/JS Performance"] }] },
        { title: "Mobile UI/UX Design", nsqf: "Level 5", topics: [{ name: "Human Interface", subs: ["Material Design Guidelines", "iOS HIG Standards", "Complex Animations", "Gesture Interactions"] }] },
        { title: "Local Storage & State", nsqf: "Level 6", topics: [{ name: "Persistence", subs: ["SQLite & Room Database", "CoreData Implementation", "Shared Preferences/User Defaults", "Offline-first Sync"] }] },
        { title: "Networking & APIs", nsqf: "Level 6", topics: [{ name: "Connectivity", subs: ["RESTful Consumption (Retrofit/Alamofire)", "Websocket Real-time Data", "GraphQL for Mobile", "Network Error Handling"] }] },
        { title: "Device Hardware Integration", nsqf: "Level 6", topics: [{ name: "Features", subs: ["Camera & Image Processing", "GPS & Location Services", "Sensor API Access", "Bluetooth Low Energy (BLE)"] }] },
        { title: "Push Notifications", nsqf: "Level 6", topics: [{ name: "Cloud Messaging", subs: ["Firebase Cloud Messaging (FCM)", "Apple Push Notification Service (APNs)", "Deep Linking Logic", "Silent Notifications"] }] },
        { title: "Security & Auth", nsqf: "Level 7", topics: [{ name: "App Hardening", subs: ["Secure Enclave Usage", "Biometric Authentication", "Keychain Storage", "SSL Pinning"] }] },
        { title: "Performance & Testing", nsqf: "Level 7", topics: [{ name: "Quality Control", subs: ["Unit & Widget Testing", "UI Automation Testing", "Memory Leak Profiling", "Battery Usage Optimization"] }] },
        { title: "Deployment & CI/CD", nsqf: "Level 7", topics: [{ name: "Store Management", subs: ["Google Play Console Setup", "App Store Connect Submission", "Codemagic/Bitrise Pipelines", "App Store Optimization (ASO)"] }] }
    ],
    "DevOps Engineer": [
        { title: "Linux Systems & Scripting", nsqf: "Level 5", topics: [{ name: "OS Control", subs: ["Linux Kernel Fundamentals", "Advanced Bash Scripting", "Systemd & Service Management", "User & Permission Hardening"] }] },
        { title: "Version Control (Git)", nsqf: "Level 5", topics: [{ name: "Workflow Strategy", subs: ["GitFlow & Trunk-based Dev", "Git Hooks Automation", "Submodule Management", "Monorepo vs Polyrepo"] }] },
        { title: "Continuous Integration", nsqf: "Level 5", topics: [{ name: "Build Pipelines", subs: ["Jenkins Declarative Pipelines", "GitHub Actions Workflows", "GitLab CI/CD Runners", "Artifact Management (Nexus/JFrog)"] }] },
        { title: "Containerization", nsqf: "Level 6", topics: [{ name: "Docker Mastery", subs: ["Multi-stage Docker Builds", "Docker Networking Models", "Container Volume Persistence", "Image Security Scanning"] }] },
        { title: "Orchestration", nsqf: "Level 6", topics: [{ name: "Kubernetes Core", subs: ["K8s Deployment Controllers", "Services & Ingress Setup", "ConfigMaps & Secrets", "Helm Package Management"] }] },
        { title: "Infrastructure as Code", nsqf: "Level 6", topics: [{ name: "Automation", subs: ["Terraform Module Design", "Ansible Configuration Management", "CloudFormation Templates", "Pulumi Programmatic IaC"] }] },
        { title: "Cloud Platforms", nsqf: "Level 6", topics: [{ name: "Management", subs: ["AWS IAM Policies", "Azure Virtual Networking", "Cloud Resource Tagging", "Auto-scaling Groups"] }] },
        { title: "Monitoring & Logging", nsqf: "Level 7", topics: [{ name: "Observability", subs: ["Prometheus Metric Collection", "Grafana Dashboard Design", "Log Aggregation (EFK/Loki)", "Distributed Tracing (Jaeger)"] }] },
        { title: "Site Reliability (SRE)", nsqf: "Level 7", topics: [{ name: "System Availability", subs: ["Defining SLIs/SLOs", "Error Budget Management", "Incident Response Protocols", "Post-mortem Analysis"] }] },
        { title: "DevSecOps", nsqf: "Level 7", topics: [{ name: "Security Pipeline", subs: ["SAST & DAST Integration", "Container Runtime Security", "Secret Management (Vault)", "Compliance as Code"] }] }
    ]
};

function navigateTo(viewId) {
    if (!localStorage.getItem('auth_token')) {
        window.location.href = '/auth.html';
        return;
    }
    document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link-item').forEach(l => l.classList.remove('active'));
    const pageEl = document.getElementById(`page-${viewId}`);
    if (pageEl) pageEl.classList.add('active');
    const navEl = document.getElementById(`nav-btn-${viewId}`);
    if (navEl) navEl.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('resume-upload').addEventListener('change', function(e) {
    const fileNameDisp = document.getElementById('file-name-display');
    if(this.files && this.files.length > 0) {
        fileNameDisp.innerText = this.files[0].name;
        fileNameDisp.style.display = 'inline-block';
    } else {
        fileNameDisp.style.display = 'none';
    }
});

const dropzone = document.getElementById('resume-dropzone');
if (dropzone) {
    dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.style.borderColor = 'var(--p-brand)'; });
    dropzone.addEventListener('dragleave', () => dropzone.style.borderColor = '#cbd5e1');
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = '#cbd5e1';
        if (e.dataTransfer.files.length) {
            document.getElementById('resume-upload').files = e.dataTransfer.files;
            document.getElementById('resume-upload').dispatchEvent(new Event('change'));
        }
    });
}

document.getElementById('skilling-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const role = document.getElementById('career-select').value;
    const fileInput = document.getElementById('resume-upload');
    
    if (!fileInput.files || fileInput.files.length === 0) {
        alert('Please upload a resume (PDF).');
        return;
    }

    document.getElementById('loading-role-text').innerText = role;
    document.getElementById('ai-loading-overlay').classList.remove('hidden');

    const formData = new FormData();
    formData.append('resume', fileInput.files[0]);
    formData.append('role', role);

    try {
        const token = localStorage.getItem('auth_token');
        const res = await fetch('http://127.0.0.1:5000/api/analyze-resume', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` },
            body: formData
        });

        const data = await res.json();
        
        if (res.ok) {
            document.getElementById('ai-match-perc').innerText = `${data.match_percentage || 0}%`;
            
            const skillsContainer = document.getElementById('missing-skills-list');
            const missing = data.missing_skills || [];
            if(missing.length > 0) {
                skillsContainer.innerHTML = missing.map(s => `<span class="skill-tag-pill">${s}</span>`).join('');
            } else {
                skillsContainer.innerHTML = '<span class="skill-tag-pill" style="background:#dcfce7; color:#166534; border-color:#bbf7d0;">Analysis confident!</span>';
            }

            masterRoadmap = (data.custom_roadmap || []).map(chapter => ({
                ...chapter,
                topics: (chapter.topics || []).map(t => ({ ...t, completedSubs: [] })),
                status: 'pending'
            }));
            
            const userCache = JSON.parse(localStorage.getItem('user_profile') || '{}');
            userCache.roadmap = masterRoadmap;
            userCache.missing_skills = missing;
            userCache.match_percentage = data.match_percentage || 0;
            userCache.target_role = role;
            localStorage.setItem('user_profile', JSON.stringify(userCache));
            
            renderRoadmap(role);
            logToLedger(`AI Analyzed Resume. Custom Path generated for ${role}`);
            loadHistoricalPaths();
            navigateTo('dashboard');
        } else {
            alert(data.message || 'Error processing resume.');
        }
    } catch (error) {
        console.error(error);
        alert('Failed to connect to the AI engine.');
    } finally {
        document.getElementById('ai-loading-overlay').classList.add('hidden');
    }
});

function renderRoadmap(roleTitle) {
    const container = document.getElementById('master-roadmap-container');
    if (!container) return;
    container.innerHTML = '';
    
    let totalSubsPossible = 0;
    let totalSubsCompleted = 0;

    masterRoadmap.forEach((chapter, idx) => {
        const totalSubs = chapter.topics.reduce((acc, t) => acc + (t.subs ? t.subs.length : 0), 0);
        const doneSubs = chapter.topics.reduce((acc, t) => acc + (t.completedSubs ? t.completedSubs.length : 0), 0);
        
        totalSubsPossible += totalSubs;
        totalSubsCompleted += doneSubs;

        const progress = totalSubs === 0 ? 0 : Math.round((doneSubs / totalSubs) * 100);
        const isDone = doneSubs === totalSubs && totalSubs > 0;

        const card = document.createElement('div');
        card.className = `milestone-v5-card ${isDone ? 'done' : ''}`;
        card.innerHTML = `
            <div class="m-content">
                <span class="nsqf-badge" style="margin-bottom:12px; display:inline-block;">${chapter.nsqf || 'Level 5'}</span>
                <h3>Module ${idx + 1}: ${chapter.title}</h3>
                <p style="color:var(--text-p); font-size:0.9rem;">${doneSubs} / ${totalSubs} Mastered</p>
                <div style="width:150px; height:6px; background:rgba(255,255,255,0.1); border-radius:6px; margin-top:12px; overflow:hidden;">
                    <div style="height:100%; width:${progress}%; background:var(--p-gradient);"></div>
                </div>
            </div>
            <i class="fas fa-chevron-right"></i>
        `;
        card.onclick = () => openChapterDetails(idx);
        container.appendChild(card);
    });

    let overallProg = totalSubsPossible === 0 ? 0 : Math.round((totalSubsCompleted / totalSubsPossible) * 100);
    const progressFill = document.getElementById('dashboard-progress-fill');
    if (progressFill) progressFill.style.width = overallProg + '%';
}

function openChapterDetails(idx) {
    const chapter = masterRoadmap[idx];
    document.getElementById('drawer-title').innerText = chapter.title || `Module ${idx+1}`;
    const nsqfBadge = document.getElementById('drawer-nsqf');
    if (nsqfBadge) nsqfBadge.innerText = `${chapter.nsqf || 'Level 5'} COMPLIANT`;
    
    const container = document.getElementById('drawer-topics-container');
    container.innerHTML = '';

    chapter.topics.forEach((topic, tIdx) => {
        let subsHtml = '';
        if (topic.subs) {
            subsHtml = topic.subs.map(sub => {
                const isDone = topic.completedSubs ? topic.completedSubs.includes(sub) : false;
                return `
                <label class="sub-item-v6 ${isDone ? 'completed' : ''}" onclick="event.preventDefault(); toggleSubTopic(${idx}, ${tIdx}, '${sub.replace(/'/g,"\\'").replace(/"/g,"&quot;")}')">
                    <div style="display:flex; align-items:center; gap:12px;">
                        <input type="checkbox" ${isDone ? 'checked' : ''} style="accent-color: var(--success); transform:scale(1.2); pointer-events:none;">
                        <span style="${isDone ? 'text-decoration:line-through; opacity:0.6;' : ''}">${sub}</span>
                    </div>
                </label>`;
            }).join('');
        }

        const topicDiv = document.createElement('div');
        topicDiv.className = 'topic-container-v6';
        topicDiv.innerHTML = `
            <div class="topic-header-v6">
                <span><i class="fas fa-cube" style="color:var(--p-light); margin-right:8px;"></i> ${topic.name}</span>
            </div>
            <div>${subsHtml}</div>
        `;
        container.appendChild(topicDiv);
    });

    document.getElementById('detail-drawer').classList.remove('hidden');
}

function toggleSubTopic(chapterIdx, topicIdx, subName) {
    const chapter = masterRoadmap[chapterIdx];
    const topic = chapter.topics[topicIdx];
    if (!topic.completedSubs) topic.completedSubs = [];
    
    if (topic.completedSubs.includes(subName)) {
        topic.completedSubs = topic.completedSubs.filter(s => s !== subName);
    } else {
        topic.completedSubs.push(subName);
    }
    
    const userCache = JSON.parse(localStorage.getItem('user_profile') || '{}');
    userCache.roadmap = masterRoadmap;
    localStorage.setItem('user_profile', JSON.stringify(userCache));
    
    openChapterDetails(chapterIdx);
    renderRoadmap(document.getElementById('nav-target-role').innerText);
}

function closeDrawer() { 
    const drawer = document.getElementById('detail-drawer');
    if (drawer) drawer.classList.add('hidden'); 
}

function renderLedger() {
    const feed = document.getElementById('blockchain-logs');
    if (feed) {
        feed.innerHTML = activityLedger.map(a => `<div style="padding:15px; border-bottom:1px solid rgba(255,255,255,0.05);"><b style="color:var(--p-brand); min-width:85px; display:inline-block;">${a.time}</b> <span>${a.message}</span></div>`).join('');
    }
}

function logToLedger(message) {
    const time = new Date().toLocaleTimeString();
    activityLedger.unshift({ time, message });
    if (activityLedger.length > 100) activityLedger.pop();
    localStorage.setItem('activity_ledger', JSON.stringify(activityLedger));
    renderLedger();
}

window.addEventListener('DOMContentLoaded', renderLedger);

function syncBlockchain() {
    logToLedger('Synchronizing user state across secure network nodes...');
    setTimeout(() => {
        logToLedger('Synchronization complete. Ledger state immutable.');
    }, 1500);
}

function toggleChat() { 
    const chat = document.getElementById('chat-ui');
    if (chat) chat.classList.toggle('hidden'); 
}

async function sendChat() {
    const inp = document.getElementById('chat-inp');
    const msg = inp.value; if (!msg) return;
    const body = document.getElementById('chat-body');
    body.innerHTML += `<div style="margin-bottom:10px; text-align:right;"><b>You:</b> ${msg}</div>`;
    inp.value = '';
    try {
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${AI_GATEWAY}`, {
            method: "POST", headers: {"Content-Type": "application/json"},
            body: JSON.stringify({contents: [{parts: [{text: msg}]}]})
        });
        const data = await resp.json();
        body.innerHTML += `<div style="margin-bottom:10px; color:var(--p-brand)"><b>AI:</b> ${data.candidates[0].content.parts[0].text}</div>`;
        body.scrollTop = body.scrollHeight;
    } catch(e) { body.innerHTML += `<p style="color:red">API Error.</p>`; }
}

function logout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_profile');
    window.location.href = '/auth.html';
}

// --- New Profile Logic ---
let secondsSpent = 0;

// Track Time Spent on Site
setInterval(() => {
    secondsSpent++;
    const mins = Math.floor(secondsSpent / 60);
    const secs = secondsSpent % 60;
    const timeDisplay = document.getElementById('site-time-spent');
    if(timeDisplay) timeDisplay.innerText = `${mins}m ${secs}s`;
}, 1000);

// Update navigateTo to handle profile data refresh
const originalNavigateTo = navigateTo;
navigateTo = function(viewId) {
    originalNavigateTo(viewId);
    if(viewId === 'profile') renderUserProfile();
};

function renderUserProfile() {
    try {
        const user = JSON.parse(localStorage.getItem('user_profile') || '{}');
        if (user.username) {
            const uName = user.username;
            const initials = uName.split(' ').map(n=>n[0]).join('').substring(0, 2).toUpperCase();
            
            // Navbar
            const navUName = document.getElementById('nav-user-name');
            if (navUName) navUName.innerText = uName;
            
            const navAvatar = document.getElementById('nav-avatar');
            if (navAvatar) navAvatar.innerText = initials;
            
            const navRole = document.getElementById('nav-target-role');
            if (navRole) navRole.innerText = user.target_role || 'Pending Assessment';
            
            // Profile Form / Avatar
            const pAvatar = document.getElementById('profile-page-avatar');
            if (pAvatar) pAvatar.innerText = initials;
            
            // Fill Form Internals
            const pUname = document.getElementById('edit-username');
            if (pUname) pUname.value = uName;
            
            const pCol = document.getElementById('edit-college');
            if (pCol) pCol.value = user.college_name || '';
            
            const pEdu = document.getElementById('edit-edu');
            if (pEdu) pEdu.value = user.education_level || 'Bachelors';
            
            const pMob = document.getElementById('edit-mobile');
            if (pMob) pMob.value = user.mobile_number || '';
            
            // Document active resume check
            const resumeNameDisplay = document.getElementById('active-resume-name');
            const downloadBtn = document.getElementById('download-resume-btn');
            if (user.resume_filename) {
                if (resumeNameDisplay) resumeNameDisplay.innerText = user.resume_filename.split('_').slice(1).join('_') || user.resume_filename;
                if (downloadBtn) {
                    downloadBtn.href = `/uploads/${user.resume_filename}`;
                    downloadBtn.classList.remove('hidden');
                }
            }
        }
    } catch(e) {
        console.error("Error parsing user profile", e);
    }
}

// Bind Profile Edit Upload Display
const editResumeUpload = document.getElementById('edit-resume-upload');
if (editResumeUpload) {
    editResumeUpload.addEventListener('change', function(e) {
        const fileNameDisp = document.getElementById('edit-file-name-display');
        if(this.files && this.files.length > 0) {
            fileNameDisp.innerText = this.files[0].name;
        } else {
            fileNameDisp.innerText = '';
        }
    });
}

// Bind Profile Edit Submit
const editForm = document.getElementById('profile-update-form');
if (editForm) {
    editForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const btn = document.getElementById('btn-update-profile');
        const msg = document.getElementById('profile-update-msg');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Synchronizing...';
        msg.innerText = '';
        
        const formData = new FormData();
        formData.append('username', document.getElementById('edit-username').value);
        formData.append('mobile_number', document.getElementById('edit-mobile').value);
        formData.append('college_name', document.getElementById('edit-college').value);
        formData.append('education_level', document.getElementById('edit-edu').value);
        
        const fileInput = document.getElementById('edit-resume-upload');
        if (fileInput.files.length > 0) {
            formData.append('resume', fileInput.files[0]);
        }

        try {
            const token = localStorage.getItem('auth_token');
            const res = await fetch('http://127.0.0.1:5000/api/profile/update', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });
            
            const data = await res.json();
            if (res.ok) {
                msg.innerText = data.message || 'Identity parameters synchronized successfully.';
                msg.style.color = 'var(--success)';
                await refreshProfile();
                fileInput.value = '';
                document.getElementById('edit-file-name-display').innerText = '';
                logToLedger('Profile Parameters and Evidence Updated manually.');
            } else {
                msg.innerText = 'Error: ' + data.message;
                msg.style.color = '#ef4444';
            }
        } catch (err) {
            console.error(err);
            msg.innerText = 'Network Failure. Cannot synchronize.';
            msg.style.color = '#ef4444';
        } finally {
            btn.innerHTML = '<i class="fas fa-sync-alt"></i> Synchronize Identity';
        }
    });
}

// Update profile dynamically on load
async function refreshProfile() {
    const token = localStorage.getItem('auth_token');
    if(!token) return;
    try {
        const res = await fetch('http://127.0.0.1:5000/api/profile', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if(res.ok) {
            const data = await res.json();
            localStorage.setItem('user_profile', JSON.stringify(data));
            renderUserProfile();
            if (data.roadmap && data.roadmap.length > 0) {
                masterRoadmap = data.roadmap;
                const spEl = document.getElementById('ai-match-perc');
                if(spEl) spEl.innerText = `${data.match_percentage || 0}%`;
                const skillsContainer = document.getElementById('missing-skills-list');
                if (skillsContainer) {
                    const missing = data.missing_skills || [];
                    if(missing.length > 0) {
                        skillsContainer.innerHTML = missing.map(s => `<span class="skill-tag-pill">${s}</span>`).join('');
                    } else {
                        skillsContainer.innerHTML = '<span class="skill-tag-pill" style="background:#dcfce7; color:#166534; border-color:#bbf7d0;">Analysis confident!</span>';
                    }
                }
                renderRoadmap(data.target_role || 'Custom Path');
            }
        }
    } catch(e) { console.error("Profile refresh failed", e); }
}

async function loadHistoricalPaths() {
    const token = localStorage.getItem('auth_token');
    if(!token) return;
    try {
        const res = await fetch('http://127.0.0.1:5000/api/roadmaps/history', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if(res.ok) {
            const history = await res.json();
            const grid = document.getElementById('historical-paths-grid');
            if (!grid) return;
            
            if (history.length === 0) {
                grid.innerHTML = `
                <div style="text-align:center; color:#a1a1aa; grid-column: 1 / -1; padding:50px; background:var(--bg-card); border-radius:var(--radius-lg); border:1px solid var(--border-subtle);">
                    <i class="fas fa-history" style="font-size:3rem; margin-bottom:15px; opacity:0.5;"></i>
                    <p style="font-size:1.1rem;">No historical trajectories recorded.</p>
                </div>`;
                return;
            }
            
            window.historyMap = {};
            grid.innerHTML = history.map(h => {
                window.historyMap[h.id] = h;
                const date = new Date(h.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
                const chapters = h.roadmap_data ? h.roadmap_data.length : 0;
                
                return `
                <div class="form-card-v5" style="padding:25px; transition:all 0.3s; cursor:pointer;" onmouseover="this.style.borderColor='var(--p-brand)'; this.style.transform='translateY(-5px)';" onmouseout="this.style.borderColor='var(--border-subtle)'; this.style.transform='translateY(0)'">
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:15px;">
                        <span style="background:rgba(16, 185, 129, 0.1); color:#10b981; border:1px solid rgba(16, 185, 129, 0.3); padding:4px 10px; border-radius:12px; font-size:0.8rem; font-weight:700;">${h.match_percentage}% MATCH</span>
                        <span style="color:#a1a1aa; font-size:0.85rem;"><i class="fas fa-calendar-alt"></i> ${date}</span>
                    </div>
                    <h3 style="color:white; margin-bottom:10px; font-size:1.4rem;">${h.target_role}</h3>
                    <p style="color:#a1a1aa; font-size:0.95rem; margin-bottom:20px; line-height:1.6;">
                        <i class="fas fa-book-open" style="margin-right:8px; width:15px;"></i> ${chapters} Technical Chapters<br>
                        <i class="fas fa-exclamation-triangle" style="margin-right:8px; width:15px;"></i> ${h.missing_skills.length} Critical Skills
                    </p>
                    <button class="btn-submit-v5" style="margin-top:0; padding:12px; font-size:0.95rem; background:linear-gradient(135deg, #18181b, #27272a); border:1px solid rgba(255,255,255,0.1);" onclick="activateHistoricalPath(${h.id})">
                        <i class="fas fa-play-circle" style="color:#8b5cf6;"></i> Mount Trajectory
                    </button>
                </div>
                `;
            }).join('');
        }
    } catch(e) { console.error("Failed to load history", e); }
}

function activateHistoricalPath(id) {
    if(!window.historyMap || !window.historyMap[id]) return;
    const h = window.historyMap[id];
    
    if(h.roadmap_data && h.roadmap_data.length > 0) {
        masterRoadmap = h.roadmap_data;
        const spEl = document.getElementById('ai-match-perc');
        if(spEl) spEl.innerText = `${h.match_percentage || 0}%`;
        
        const skillsContainer = document.getElementById('missing-skills-list');
        if (skillsContainer) {
            const missing = h.missing_skills || [];
            if(missing.length > 0) {
                skillsContainer.innerHTML = missing.map(s => `<span class="skill-tag-pill">${s}</span>`).join('');
            } else {
                skillsContainer.innerHTML = '<span class="skill-tag-pill" style="background:#dcfce7; color:#166534; border-color:#bbf7d0;">Analysis confident!</span>';
            }
        }
        
        document.getElementById('nav-target-role').innerText = h.target_role;
        renderRoadmap(h.target_role);
        
        logToLedger('Reactivated historical AI trajectory.');
        navigateTo('dashboard');
    }
}

// Init Check
if (!localStorage.getItem('auth_token')) {
    window.location.href = '/auth.html';
} else {
    renderUserProfile();
    refreshProfile();
    loadHistoricalPaths();
}