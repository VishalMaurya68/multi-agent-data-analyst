import pandas as pd
from sqlalchemy import create_engine, inspect

DB_URL = "sqlite:///./analytics.db"
engine = create_engine(DB_URL, connect_args={"check_same_thread": False})

def load_file_to_db(file_obj, filename: str, table_name: str = "sales_data"):
    if filename.endswith(".xlsx") or filename.endswith(".xls"):
        df = pd.read_excel(file_obj)
    else:
        df = pd.read_csv(file_obj)
        
    df.columns = [str(c).strip().lower().replace(" ", "_") for c in df.columns]
    df.to_sql(table_name, engine, if_exists="replace", index=False)
    return {
        "table_name": table_name,
        "rows": int(len(df)),
        "columns": list(df.columns),
        "missing_values": df.isnull().sum().to_dict()
    }

def get_db_schema():
    inspector = inspect(engine)
    return {
        table: [col["name"] for col in inspector.get_columns(table)]
        for table in inspector.get_table_names()
    }