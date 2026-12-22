import os
import re
import pandas as pd
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from database import engine, get_db_schema

load_dotenv()

llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    google_api_key=os.getenv("GEMINI_API_KEY"),
    temperature=0,
)

def extract_text(content):
    """Gemini ke list ya string response ko hamesha clean text mein badalta hai."""
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "".join(
            part.get("text", "") if isinstance(part, dict) else str(part)
            for part in content
        )
    return str(content)

def ask_data_agent(question: str):
    schema = get_db_schema()
    if not schema:
        return {"error": "Pehle koi CSV ya Excel file upload karo."}

    # Step 1: Gemini se SQL query banwao
    sql_prompt = f"""You are a SQLite expert.
Given the database schema below:
{schema}

Write a valid SQLite SELECT query to answer the user's question: "{question}"

Rules:
- Return ONLY the raw SQL query, nothing else.
- No markdown fences (```sql).
- Use exact table and column names from the schema.
"""
    sql_response = llm.invoke(sql_prompt)
    raw_sql = extract_text(sql_response.content).strip()
    sql_query = re.sub(r"```sql|```", "", raw_sql, flags=re.IGNORECASE).strip()

    # Step 2: SQL query ko database par run karo
    try:
        df_result = pd.read_sql_query(sql_query, engine)
    except Exception as e:
        return {
            "question": question,
            "sql_query": sql_query,
            "answer": f"SQL query chalane mein error aaya: {str(e)}",
            "data": [],
            "chart": None,
        }

    result_preview = df_result.head(20).to_dict(orient="records")

    # Step 3: Result ko aasan Hindi/Hinglish/English mein explain karo
    summary_prompt = f"""User ne sawal poochha: "{question}"
SQL Query chalayi gayi: {sql_query}
Database se ye result mila (first 10 rows):
{df_result.head(10).to_string(index=False)}

Is result ko dekh kar user ko ek chhota, clear aur direct answer do."""

    answer_response = llm.invoke(summary_prompt)
    answer = extract_text(answer_response.content).strip()

    # Step 4: Auto-Chart check (agar numeric data hai toh graph ke liye data bhejo)
    chart_data = None
    if len(df_result.columns) >= 2 and 2 <= len(df_result) <= 25:
        x_col = df_result.columns[0]
        numeric_cols = df_result.select_dtypes(include="number").columns.tolist()
        if numeric_cols:
            y_col = numeric_cols[0]
            chart_data = {
                "xKey": x_col,
                "yKey": y_col,
                "rows": df_result[[x_col, y_col]].head(15).to_dict(orient="records"),
            }

    return {
        "question": question,
        "sql_query": sql_query,
        "answer": answer,
        "data": result_preview,
        "chart": chart_data,
    }