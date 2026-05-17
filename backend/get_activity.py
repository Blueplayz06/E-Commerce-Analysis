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
            o.id,
            p.name,
            o.amount,
            o.quantity,
            o.created_at,
            p.category
        FROM orders o
        JOIN products p ON o.product_id = p.id
        ORDER BY o.created_at DESC
        LIMIT 10
    """)

    rows = cursor.fetchall()
    result = [
        {
            "order_id": row[0],
            "product": row[1],
            "amount": float(row[2]),
            "quantity": int(row[3]),
            "time": row[4].strftime("%Y-%m-%d %H:%M:%S"),
            "category": row[5]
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