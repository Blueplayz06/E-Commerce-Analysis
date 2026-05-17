import psycopg2
import json

DB_CONFIG = {
    "host": "localhost",
    "port": 5433,
    "database": "ecomdb",
    "user": "admin",
    "password": "localpass123"
}

def lambda_handler(event, context):
    conn = psycopg2.connect(**DB_CONFIG)
    cursor = conn.cursor()

    cursor.execute("""
        SELECT 
            EXTRACT(HOUR FROM created_at) AS hour,
            SUM(amount) AS revenue
        FROM orders
        WHERE created_at >= NOW() - INTERVAL '1 day'
        GROUP BY hour
        ORDER BY hour
    """)

    rows = cursor.fetchall()
    result = [{"hour": int(row[0]), "revenue": float(row[1])} for row in rows]

    cursor.close()
    conn.close()

    return {
        "statusCode": 200,
        "headers": {"Access-Control-Allow-Origin": "*"},
        "body": json.dumps(result)
    }

if __name__ == "__main__":
    print(json.dumps(lambda_handler(None, None), indent=2))