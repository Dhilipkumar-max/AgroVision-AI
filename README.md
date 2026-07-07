<h1 align="center">AgroVision AI 🌿</h1>

<p align="center">
  <strong>A production-grade, AI-powered agricultural intelligence platform designed to empower farmers with crop disease detection, yield prediction, and localized weather insights.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
</p>

## 🚀 Key Features

*   📸 **AI Disease Scanner:** Upload a photo of a crop leaf and the AI pipeline will identify the disease, calculate severity, and provide actionable organic treatment plans.
*   🛒 **B2B Yield Marketplace:** Farmers can leverage ML-driven predictions to forecast their harvest volume and list upcoming crops on an integrated marketplace for buyers.
*   🎙️ **Voice-Activated Farm Assistant:** A multi-language RAG (Retrieval-Augmented Generation) chatbot that allows farmers to log field treatments simply by speaking.
*   📊 **Farm Health Dashboard:** Real-time analytics combining localized weather/humidity risks with active field statuses.

## 🏗️ System Architecture

AgroVision AI utilizes a decoupled microservice architecture:
*   **Frontend:** React + Vite + Tailwind CSS (`/frontend`)
*   **Main Backend:** Node.js + Express + MongoDB (`/backend`)
*   **AI Inference API:** Python + FastAPI (`/ai-service`)

## ⚙️ How to Run Locally

If you are on Windows, you can start the entire tech stack with a single click:

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/agrovision-ai.git
   cd agrovision-ai
   ```
2. Double-click the **`run_all.bat`** file in the root directory.
3. The script will automatically install dependencies and launch:
   - Frontend UI on `http://localhost:5173`
   - Node.js API on `http://localhost:5000`
   - Python AI Service on `http://localhost:8000`

---
*This project was built as a comprehensive showcase of full-stack development and machine learning integration.*
