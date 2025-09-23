import pandas as pd
import sqlite3

# Read the CSV file into a DataFrame
csv_file = 'Online_Retail.csv'
df = pd.read_csv(csv_file)

# Create SQLite database and write the DataFrame to a table
sqlite_db = 'Online_Retail.db'
table_name = 'Online_Retail'

with sqlite3.connect(sqlite_db) as conn:
    df.to_sql(table_name, conn, if_exists='replace', index=False)

print(f"CSV data from {csv_file} has been imported into {sqlite_db} as table '{table_name}'.")
