export const exampleClient = `# Save as search.py and run with Python 3. Use invented examples.
import sqlite3

# Start with a fresh local service directory.
db = sqlite3.connect(":memory:")
try:
    db.execute("CREATE TABLE repairs(id INTEGER PRIMARY KEY, customer TEXT, island TEXT, status TEXT)")
    db.executemany("INSERT INTO repairs VALUES(?,?,?,?)", [
        (1, "O'Neil", "East", "ready"),
        (2, "May", "West", "waiting"),
        (3, "O'Neil", "West", "waiting"),
    ])
    name = input()
    # Supply a one-item tuple separately from the question.
    statement = "SELECT id,island,status FROM repairs WHERE customer=? ORDER BY id"
    rows = db.execute(statement, (name,)).fetchall()
    if not rows:
        print("No matches")
    for number, island, status in rows:
        print(number, island, status)
finally:
    db.close()
`
