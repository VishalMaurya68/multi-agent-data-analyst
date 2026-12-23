# 🚀 Multi-Agent Data Analyst

### AI-Powered Data Analysis Using Natural Language

Multi-Agent Data Analyst is a full-stack AI-powered web application that allows users to upload CSV and Excel datasets and interact with their data using natural language.

Powered by Google's Gemini API, the application converts English and Hinglish questions into SQL queries, executes them using SQLAlchemy, and presents the results through clear explanations, structured tables, and interactive visualizations.

## 🌐 Live Demo

- **Frontend (Vercel):** [Open Application](https://multi-agent-data-analyst-53gy-alpha.vercel.app)
- **Backend (Render):** [Backend API](https://multi-agent-data-analyst-fmca.onrender.com)

> **Note:** The backend is hosted on Render's free tier. The first request after a period of inactivity may take approximately 50 seconds to respond while the server wakes up.

## ✨ Features

- **Dataset Upload:** Supports CSV (`.csv`), Excel (`.xlsx`), and `.xls` file formats.
- **Automatic Schema Detection:** Identifies dataset structure, including row count and column names.
- **Natural Language to SQL:** Converts English and Hinglish questions into SQL queries using Google Gemini AI.
- **AI-Powered Responses:** Generates understandable explanations based on query results.
- **Interactive Data Tables:** Displays query results in a structured tabular format.
- **Automatic Data Visualization:** Generates interactive bar charts using Recharts.
- **SQL Query Display:** Shows generated SQL queries for transparency.
- **Chat-Based Interface:** Provides a simple and interactive way to communicate with datasets.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| API Communication | Axios |
| Data Visualization | Recharts |
| UI Icons | Lucide React |
| Backend | Python, FastAPI, Uvicorn |
| Data Processing | Pandas, OpenPyXL |
| Database Integration | SQLAlchemy |
| Data Validation | Pydantic |
| AI Integration | Google Gemini API, LangChain |
| Database | SQLite |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

## 🔄 Application Workflow

```text
       Upload CSV / Excel Dataset
                  |
                  v
          Dataset Processing
                  |
                  v
          Schema Detection
                  |
                  v
       Ask Question in Natural
          Language (English /
              Hinglish)
                  |
                  v
             Google Gemini
                  |
                  v
          Generate SQL Query
                  |
                  v
         Execute Query Using
             SQLAlchemy
                  |
                  v
          Process Query Results
                  |
                  v
       AI Explanation & Insights
                  |
                  v
       Interactive Tables & Charts
```

## ⚙️ Local Setup & Installation

### Prerequisites

Make sure you have installed:

- Python
- Node.js and npm
- Git
- Google Gemini API Key

### 1. Clone the Repository

```bash
git clone https://github.com/VishalMaurya68/multi-agent-data-analyst.git

cd multi-agent-data-analyst
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Gemini API Key

Create a `.env` file inside the backend directory and add your API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your actual API key. Use the environment variable name configured in your backend code.

**Security:** Never upload your `.env` file or expose your API key publicly.

### 4. Run the Backend

```bash
uvicorn main:app --reload
```

Backend server:

`http://127.0.0.1:8000`

### 5. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

### 6. Configure Frontend API URL

Create a `.env.local` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

### 7. Run the Frontend

```bash
npm run dev
```

Open the local URL provided by Vite to access the application.

## 💡 Example Use Cases

Users can ask natural language questions about their uploaded datasets, such as:

- What is the total number of records?
- Show the top 10 products by sales.
- Which category has the highest sales?
- Calculate the average price.
- Show the data in descending order.
- Sabse zyada sales kis product ki hain?
- Total kitne records available hain?

*Results depend on the uploaded dataset and its available columns.*

## 🎯 Project Objectives

- Simplify data analysis through natural language interaction.
- Reduce the need for manually writing SQL queries.
- Integrate Generative AI with database operations.
- Make data analysis more accessible to non-technical users.
- Present analytical results through tables and visualizations.
- Develop a practical full-stack AI application.

## 🔮 Future Enhancements

- Advanced Exploratory Data Analysis (EDA).
- Machine Learning-based predictive analytics.
- Additional interactive visualization types.
- PDF and Excel report generation.
- Advanced statistical analysis.
- Enhanced multi-agent analytical capabilities.

## 👨‍💻 Author

**Vishal Maurya**

B.Tech – Computer Science (Data Science & Artificial Intelligence)

Shri Ramswaroop Memorial University (SRMU), Lucknow

- **GitHub:** [VishalMaurya68](https://github.com/VishalMaurya68)
- **Project:** [Multi-Agent Data Analyst](https://github.com/VishalMaurya68/multi-agent-data-analyst)

---

⭐ If you find this project useful, don't forget to give it a star!

**Built with Python, React, SQLite & Google Gemini AI.**