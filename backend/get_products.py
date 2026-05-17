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
            p.name,
            p.category,
            SUM(o.amount) AS total_revenue,
            SUM(o.quantity) AS total_sold
        FROM orders o
        JOIN products p ON o.product_id = p.id
        GROUP BY p.id, p.name, p.category
        ORDER BY total_revenue DESC
        LIMIT 5
    """)

    rows = cursor.fetchall()
    result = [
        {
            "name": row[0],
            "category": row[1],
            "revenue": float(row[2]),
            "sold": int(row[3])
        }
        for row in rows
    ]

    cursor.close()
    conn.close()

    return {
        "statusCode": 200,
        "headers": {"Access-Control-Allow-Origin": "*"},
        "body": json.dumps(result)
    }

if __name__ == "__main__":
    print(json.dumps(lambda_handler(None, None), indent=2))