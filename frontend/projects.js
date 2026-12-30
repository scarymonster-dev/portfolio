// Add or edit projects here: title, group, tech, description
const projects = [
["PulmoAI","AI","Python, FastAPI, React, ResNet-18, Scikit-learn, OCR","A multimodal pulmonary health platform that brings together lung cell classification, chronic disease risk prediction, medical image analysis and automatic data extraction from medical reports."],
["DebugSense AI","AI","React, TypeScript, Python, FastAPI, LLM, RAG, Docker","A debugging assistant that reads code errors, runtime exceptions and stack traces, finds the root cause and suggests fixes that fit the context."],
["Document Querying RAG System","AI","Python, LangChain, LLM, Vector Database","Upload PDFs or text files and ask questions about them. Semantic search over vector embeddings finds the relevant passages to answer from."],
["Life-Safety and Hazard Prediction","Vision","Python, YOLO, OpenCV, Edge AI","A worker safety monitor that checks PPE use, spots entry into unsafe zones and helps predict workplace hazards in real time."],
["EV Battery Health Prediction","AI","Python, Machine Learning, MATLAB, Jupyter","Estimates an EV battery’s State of Health and flags thermal runaway risk using machine learning on simulated voltage and temperature data."],
["Smart Traffic Management","Vision","C++, Python, OpenCV, YOLO, Reinforcement Learning","Detects vehicles, measures traffic density and adapts signal timing, giving priority to emergency vehicles."],
["Gesture Virtual Mouse","Vision","Python, OpenCV, MediaPipe, PyAutoGUI","Control the cursor without touching anything: move, click, drag, scroll and change volume with hand gestures."],
["Face Recognition Attendance","Vision","Python, OpenCV, FaceNet, Haar Cascades","Recognises multiple people in real time and records their attendance on a local dashboard."],
["Lane Detection System","Vision","Python, OpenCV, NumPy, Canny","Finds lanes in road video using edge detection, region masking and the Hough Line Transform, for autonomous driving use."],
["Food Price Comparison","Systems","React, JavaScript, Python, FastAPI, Database","Explore restaurants and food items and compare the available options and prices."],
["AWS Student Analytics","Systems","S3, Lambda, API Gateway, DynamoDB, RDS, IAM, CloudWatch","A team project for cloud-based attendance and performance tracking with low-attendance alerts. My part covers marks, poor-performance alerts, dashboard and charts."],
["Smart Parking Management","Systems","SQL, DBMS, Database Design","A database-driven system that manages parking slots, logs vehicle entry and exit and handles time-based records."],
["Network Vulnerability Dashboard","Systems","Python, Flask, Nmap, Npcap","A web dashboard that scans a network, identifies open ports and presents potential vulnerabilities."],
["AI Text-to-Speech","AI","Python, Ollama, Text-to-Speech","Turns written content into audio using AI speech generation with a local language model."],
["Pregnancy Tracking Prototype","Systems","App Development, UI/UX, Database","A working healthcare tracking app prototype built in an intensive 48-hour sprint."]
].map(([title, group, tech, desc]) => ({title, group, tech, desc}));
