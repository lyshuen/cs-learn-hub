import { practice, trace, program, cases, small } from './model'
export const files = [
  practice(
    'count-lines',
    'Count meaningful lines',
    'Does a line of spaces count as a record?',
    'Define the blank-line rule before counting. An empty file exists, while a missing file cannot be opened.',
    trace(
      'print(sum(bool(s.strip()) for s in x))',
      ['["A","  ","C"]', '2'],
      ['["ok"]', '1'],
      ['[""," "]', '0'],
      [
        'print("a\\n\\nb".splitlines())',
        "['a', '', 'b']",
        'Two consecutive newlines mark an empty record between the two letters.',
      ],
      'Strip each line before testing if any text remains.',
    ),
    program(
      'Write count_lines(path). Return the number of nonblank lines in a text file. Ignore whitespace-only lines. Return None for a missing file.',
      `def count_lines(path):
    try:
        with open(path) as source:
            return sum(1 for line in source if line.strip())
    except FileNotFoundError:
        return None`,
      `from project import count_lines
def test_count():
    assert count_lines("missing.txt") is None
    for text, count in [("",0),("A\\n  \\nB",2),("\\t\\n",0)]:
        with open("log.txt","w") as f:
            f.write(text)
        assert count_lines("log.txt")==count`,
      ['if line.strip()', 'if line'],
      'Open inside the try block and let with close the file even on an early return.',
    ),
    small(
      'Return True for a line whose first non-space character is #.',
      'comment(line)',
      'line.lstrip().startswith("#")',
      ['comment(" # abc")', 'True'],
      ['comment("id#1")', 'False'],
      'Only the beginning after indentation matters.',
    ),
  ),
  practice(
    'sort-key',
    'Sort numbers stored as text',
    'Why does 10 come before 2 in a text sort?',
    'A numeric key compares values rather than digit strings. Equal keys keep their original order in a stable sort.',
    trace(
      'print(sorted(x, key=int))',
      ['["2","10"]', "['2', '10']"],
      ['["7","1"]', "['1', '7']"],
      ['["02","2"]', "['02', '2']"],
      [
        'print(sorted(["10","2"]))',
        "['10', '2']",
        'Without a numeric key the first character determines the order of these two digit strings.',
      ],
      'The key changes how items compare while the items themselves stay as strings.',
    ),
    program(
      'Write by_rank(rows). Each pair contains a name and a numeric rank string. Return names from smallest rank to largest, keeping arrival order for ties.',
      `def by_rank(rows):
    ordered = sorted(rows,key=lambda row:int(row[1]))
    return [name for name,rank in ordered]`,
      cases(
        ['by_rank([("Z","2"),("B","10"),("A","2")])', '["Z","A","B"]'],
        ['by_rank([])', '[]'],
        ['by_rank([("x","1"),("a","01")])', '["x","a"]'],
      ),
      ['int(row[1])', 'row[1]'],
      'Use the numeric column alone as the key. Sorting the whole pair would use the name too.',
    ),
    small(
      'Return the words ordered shortest first and keep ties stable.',
      'shortest(words)',
      'sorted(words,key=len)',
      ['shortest(["cat","z","a"])', '["z","a","cat"]'],
      ['shortest([])', '[]'],
      'Pass the length function as a key without calling it yourself.',
    ),
  ),
  practice(
    'roundtrip',
    'Write and reopen a CSV',
    'How can you tell whether a comma survived as part of a name?',
    'Write fields with a CSV writer, close the destination, and compare records with a reader. Quoting is part of the format.',
    trace(
      'import csv\nprint(len(next(csv.reader([x]))))',
      [`'"Red, large",3'`, '2'],
      ['"a,b,c"', '3'],
      ['"a,,"', '3'],
      [
        'print(dict(zip(["id","name"],["1","Fin"] ))["name"])',
        'Fin',
        'zip pairs each heading with its field. The name heading pairs with the second value.',
      ],
      'A quoted comma belongs inside a field. A trailing comma adds an empty field.',
    ),
    program(
      'Write save(rows) for a list of dictionaries with string fields name and id. Write labels.csv with columns id,name in that order. Read it back and return the parsed list. Preserve the input.',
      `import csv
def save(rows):
    with open("labels.csv","w",newline="") as f:
        writer = csv.DictWriter(f,fieldnames=["id","name"])
        writer.writeheader()
        writer.writerows(rows)
    with open("labels.csv",newline="") as f:
        return list(csv.DictReader(f))`,
      `import csv
from project import save
def test_labels():
    for rows in [[{"name":"Tea, red","id":"01"}],[]]:
        expected = [row.copy() for row in rows]
        assert save(rows)==expected and rows==expected
        with open("labels.csv") as f:
            reader=csv.DictReader(f)
            assert reader.fieldnames==["id","name"]
            assert list(reader)==expected`,
      ['["id","name"]', '["name","id"]'],
      'A named writer looks up fields by key. Writing the header before the records also handles empty input.',
    ),
    small(
      'Return a CSV row as a pair in name, id order regardless of key order.',
      'pair(row)',
      '(row["name"],row["id"])',
      ['pair({"id":"7","name":"K"})', '("K","7")'],
      ['pair({"name":"A","id":"01"})', '("A","01")'],
      'Use field names to choose output order.',
    ),
  ),
  practice(
    'pixels',
    'Pixels and raw bytes',
    'How many bytes does a cropped row keep?',
    'In uncompressed RGB each pixel occupies three bytes. A crop excludes its right and bottom coordinates.',
    trace(
      'print(len(bytes(x)) // 3)',
      ['[255,0,0,0,255,0]', '2'],
      ['[1,2,3]', '1'],
      ['[]', '0'],
      [
        'print(list(b"AB"))',
        '[65, 66]',
        'Iterating through bytes yields integer byte values. The ASCII codes for adjacent capital letters differ by one.',
      ],
      'Treat three neighbouring bytes as one pixel. Encoded image files have different layouts.',
    ),
    program(
      'Write crop(rgb, left, right) for one row of raw RGB bytes. Return bytes for pixels from left up to but excluding right. Positions are valid. External stretch with Pillow: draw your own image and compare Image.crop with this row.',
      'def crop(rgb, left, right):\n    return rgb[left*3:right*3]',
      cases(
        ['crop(bytes(range(9)),1,3)', 'bytes(range(3,9))'],
        ['crop(bytes(range(6)),0,1)', 'bytes(range(3))'],
        ['crop(b"abc",1,1)', 'b""'],
      ),
      ['left*3', 'left'],
      'Convert each pixel offset into its byte offset before slicing.',
    ),
    small(
      'Return (width, height) for a crop box with exclusive right and bottom edges.',
      'shape(left, top, right, bottom)',
      '(right-left,bottom-top)',
      ['shape(2,1,5,3)', '(3,2)'],
      ['shape(0,0,1,1)', '(1,1)'],
      'Subtract the coordinates on each axis.',
    ),
  ),
  practice(
    'ledger',
    'Build an equipment ledger',
    'How do you make a sorted repair file without altering the inspection log?',
    'Read records by header, filter before sorting, and write a separate destination. Reopen it to verify values and check the original bytes.',
    trace(
      'print([r[0] for r in x if r[1] == "fix"])',
      ['[("net","fix"),("rope","ok")]', "['net']"],
      ['[("pin","fix")]', "['pin']"],
      ['[]', '[]'],
      [
        'print(sorted([("B",2),("A",2)],key=lambda p:p[1])[0][0])',
        'B',
        'The two priorities are equal. A stable sort keeps the first record at the front because the names are outside the key.',
      ],
      'Filtering keeps the relative order of surviving records, including tied jobs.',
    ),
    program(
      'Write ledger() to read inspections.csv with fields item, status, priority in any order. Write repairs.csv with columns item,priority. Keep only fix rows sorted by increasing numeric priority, preserving ties. Retain original text and leave the source unchanged.',
      `import csv
def ledger():
    with open("inspections.csv",newline="") as f:
        jobs = [row for row in csv.DictReader(f) if row["status"]=="fix"]
    jobs.sort(key=lambda row:int(row["priority"]))
    with open("repairs.csv","w",newline="") as f:
        out = csv.writer(f)
        out.writerow(["item","priority"])
        for row in jobs:
            out.writerow([row["item"],row["priority"]])`,
      `from project import ledger
import csv
def test_repair():
    for text, expected in [
      ('priority,item,status\\n10,Net,fix\\n2,"Rope, red",fix\\n2,Awl,fix\\n1,Box,ok\\n',
       [["Rope, red","2"],["Awl","2"],["Net","10"]]),
      ("status,priority,item\\nfix,03,Hook\\n",[["Hook","03"]]),
      ("item,status,priority\\n",[])]:
        with open("inspections.csv","wb") as f:
            f.write(text.encode())
        ledger()
        with open("repairs.csv") as f:
            assert list(csv.reader(f))==[["item","priority"]]+expected
        with open("inspections.csv","rb") as f:
            assert f.read()==text.encode(), "Source bytes changed"`,
      ['int(row["priority"])', 'row["priority"]'],
      'Read with DictReader. Convert only the sort key, preserving spelling and leading zeroes in the file.',
    ),
    small(
      'Return the urgent item names in input order for jobs supplied as (name, priority) pairs with priority text below 3 numerically.',
      'urgent(jobs)',
      '[name for name,p in jobs if int(p)<3]',
      ['urgent([("A","10"),("B","2")])', '["B"]'],
      ['urgent([("C","3")])', '[]'],
      'Convert each numeric field before applying a threshold.',
    ),
  ),
]
