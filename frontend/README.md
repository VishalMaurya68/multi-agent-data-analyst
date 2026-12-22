# 🚀 Multi-Agent Data Analyst

### AI-Powered Data Analysis Using Natural Language (English & Hinglish)

Multi-Agent Data Analyst is a full-stack AI-powered data analysis web application that allows users to upload CSV and Excel (`.xlsx`) datasets and interact with their data using natural language.

Users can ask questions in English or Hinglish without writing SQL queries manually. The application uses Google's Gemini AI model to convert natural language questions into SQLite queries, executes them against the uploaded dataset, and provides clear explanations, structured data tables, and interactive bar charts whenever suitable.

## ✨ Features

- **📂 CSV & Excel Upload:** Supports `.csv` and `.xlsx` file formats.
- **📊 Auto-EDA Summary:** Automatically displays row count, column count, duplicate rows, and missing values after dataset upload.
- **🤖 Natural Language to SQL:** Converts English and Hinglish questions into executable SQLite `SELECT` queries using Google's `gemini-3.5-flash-lite` model.
- **💬 Clear AI Answers:** Provides human-friendly explanations of query results.
- **📋 Structured Data Tables:** Displays query results in an organized table format.
- **📈 Automatic Charts:** Generates interactive bar charts using Recharts for suitable numeric and grouped comparisons.
- **🗄️ SQLite Database:** Loads uploaded datasets directly into `analytics.db`.

## 🛠️ Tech Stack

### Backend

- Python
- FastAPI
- Uvicorn
- SQLAlchemy
- SQLite
- Pandas
- OpenPyXL
- LangChain
- langchain-google-genai
- Google Gemini API (`gemini-3.5-flash-lite`)

### Frontend

- React.js
- Vite
- Axios
- Recharts

## ⚙️ Setup & Installation

### 1. Clone the Repository

```bash
git clone https://github.com/VishalMaurya68/multi-agent-data-analyst.git

cd multi-agent-data-analyst
```

### 2. Backend Installation

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install the required Python dependencies:

```bash
pip install -r requirements.txt
```


### 3. Run the Backend

```bash
uvicorn main:app --reload
```

### 4. Frontend Installation

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

### 5. Run the Frontend

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

*Note: Backend commands and folder paths should match your actual project structure.*

## 🔄 Application Workflow

```text
       Upload CSV / Excel Dataset
                  |
                  v
          Dataset Processing
                  |
                  v
           SQLite Database
             analytics.db
                  |
                  v
           Automatic EDA
                  |
                  v
        Ask Question in English
             or Hinglish
                  |
                  v
              Gemini AI
                  |
                  v
          Generate SQL Query
                  |
                  v
          Execute SQLite Query
                  |
                  v
        Generate Clear Explanation
                  |
                  v
          Display Results Table
                  |
                  v
          Interactive Bar Charts
```

## 💡 Example Questions

Users can interact with uploaded datasets using questions such as:

1. What is the total number of records?
2. Show the top 10 highest-selling products.
3. What is the average value of the price column?
4. Which category has the highest sales?
5. Show the missing values in each column.
6. Sabse zyada sales kis product ki hain?
7. Total kitne records available hain?

*The results depend on the uploaded dataset and its available columns.*

## 🎯 Project Objectives

- Make data analysis easier using natural language.
- Reduce the need for manually writing SQL queries.
- Automate basic Exploratory Data Analysis (EDA).
- Integrate Generative AI with database querying.
- Present analytical results through tables and interactive visualizations.
- Provide a user-friendly data analysis experience.

## 🔮 Future Enhancements

- Advanced Exploratory Data Analysis.
- Additional interactive chart types.
- Machine Learning-based predictive analytics.
- PDF and Excel report generation.
- Data insights and statistical analysis.
- Improved multi-agent data analysis capabilities.

## 👨‍💻 Developer

**Vishal Maurya**

B.Tech – Computer Science (Data Science & Artificial Intelligence)

**GitHub:** [VishalMaurya68](https://github.com/VishalMaurya68)

**Project Repository:** [Multi-Agent Data Analyst](https://github.com/VishalMaurya68/multi-agent-data-analyst)

---

⭐ If you find this project useful, don't forget to give it a star!

**Built with Python, React, SQLite & Google Gemini AI.**
