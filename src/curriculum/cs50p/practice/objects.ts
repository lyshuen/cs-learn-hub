import { practice, trace, program, small } from './model'
export const objects = [
  practice(
    'reservation',
    'Choose a representation',
    'What should stay fixed when a booking changes?',
    'Tuples keep positions fixed. Dictionaries give fields names. A class can control which updates are allowed.',
    trace(
      'record = {"name":"Jo","seats":2}\nprint(record.get(x,"unknown"))',
      ['"name"', 'Jo'],
      ['"seats"', '2'],
      ['"row"', 'unknown'],
      [
        'booking = ("Jo", 2)\nprint(booking[1])',
        '2',
        'The first position is zero, so index one retrieves the seat count.',
      ],
      'Look up a dictionary by field name and a tuple by position.',
    ),
    program(
      'Write reserve(name, seats) returning a dictionary with keys name and seats. Write snapshot(record) returning the tuple (name, seats). Updating the record later must leave the snapshot intact.',
      `def reserve(name, seats):
    return {"name":name,"seats":seats}
def snapshot(record):
    return record["name"],record["seats"]`,
      `from project import reserve,snapshot
def test_booking():
    record=reserve("Eli",2)
    assert record=={"seats":2,"name":"Eli"}
    old=snapshot(record)
    record["seats"]=4
    assert old==("Eli",2)
    assert snapshot({"seats":1,"name":"A"})==("A",1)`,
      ['return record["name"],record["seats"]', 'return record'],
      'Read the two named fields into a new tuple. Strings and integers cannot be modified in place.',
    ),
    small(
      'Return a dictionary mapping the first two elements of a point to x and y.',
      'point(pair)',
      '{"x":pair[0],"y":pair[1]}',
      ['point((2,3))', '{"x":2,"y":3}'],
      ['point((0,-1))', '{"x":0,"y":-1}'],
      'Assigning names to coordinates makes later lookups explicit.',
    ),
  ),
  practice(
    'construct',
    'A readable instance',
    'Can changing one ticket change the other?',
    '__init__ gives each instance its own state. __str__ returns a readable description of the current values.',
    trace(
      'class Tag:\n    def __init__(self,n):\n        self.n = n\na = Tag(x)\nb = Tag(2)\nprint(a.n, b.n)',
      ['4', '4 2'],
      ['7', '7 2'],
      ['0', '0 2'],
      [
        'class Name:\n    def __str__(self):\n        return "Map"\nprint(Name())',
        'Map',
        'Printing an instance calls its string method. That method supplies the visible text.',
      ],
      'Each constructor call receives a different self.',
    ),
    program(
      'Write Ticket(name, seat) with editable name and seat attributes. str(ticket) must read like Ada #7 and reflect later edits. Two tickets stay independent.',
      `class Ticket:
    def __init__(self, name, seat):
        self.name = name
        self.seat = seat
    def __str__(self):
        return f"{self.name} #{self.seat}"`,
      `from project import Ticket
def test_two():
    a,b=Ticket("Ada",7),Ticket("Bo",2)
    assert str(a)=="Ada #7"
    a.seat=4
    assert str(a)=="Ada #4" and str(b)=="Bo #2"`,
      ['self.seat = seat', 'Ticket.seat = seat'],
      'Assign both fields to self. Build the text at display time so it reflects the current seat.',
    ),
    small(
      'Return the exact display text for a row and number, such as B-03.',
      'seat(row,n)',
      'f"{row}-{n:02d}"',
      ['seat("B",3)', '"B-03"'],
      ['seat("Z",12)', '"Z-12"'],
      'The 02d format pads single digits with zero.',
    ),
  ),
  practice(
    'invariant',
    'Keep the last valid value',
    'What survives a rejected update?',
    'Use the same validation route for construction and later assignments. Check a proposed value before replacing the old one.',
    trace(
      'old = 4\nif 1 <= x <= 6:\n    old = x\nprint(old)',
      ['5', '5'],
      ['7', '4'],
      ['1', '1'],
      [
        'print(all(1 <= n <= 6 for n in [2,6,0]))',
        'False',
        'all needs every comparison to pass. The final zero falls outside the allowed interval.',
      ],
      'Track the last accepted value separately from the incoming value.',
    ),
    program(
      'Write class Group(size). The size property accepts integers 1–6. Raise ValueError for any other value at creation or assignment. A rejection must preserve the old size.',
      `class Group:
    def __init__(self, size):
        self.size = size
    @property
    def size(self):
        return self._size
    @size.setter
    def size(self, value):
        if type(value) is not int or not 1 <= value <= 6:
            raise ValueError
        self._size = value`,
      `from project import Group
def test_range():
    g=Group(1)
    g.size=6
    for n in [0,7,"3",True,2.5]:
        for action in (lambda: Group(n),lambda:setattr(g,"size",n)):
            try:
                action()
            except ValueError:
                pass
            else:
                assert False, n
            assert g.size==6
    g.size=3
    assert g.size==3`,
      ['self.size = size', 'self._size = size'],
      'Assign to the property in __init__. Only the setter should update the backing field.',
    ),
    small(
      'Keep the old volume when a proposed integer falls outside 0–10.',
      'adjust(old,n)',
      'n if 0<=n<=10 else old',
      ['adjust(7,11)', '7'],
      ['adjust(4,0)', '0'],
      'Validate before replacing the previous setting.',
    ),
  ),
  practice(
    'factory',
    'Which method owns the job?',
    'Can a factory preserve the subclass that called it?',
    'An instance method sees self. A class method receives the calling class as cls. A static method needs neither.',
    trace(
      'class Tag:\n    @staticmethod\n    def clean(s):\n        return s.strip().upper()\nprint(Tag.clean(x))',
      ['" c "', 'C'],
      ['"Go"', 'GO'],
      ['"0"', '0'],
      [
        'class Base:\n    @classmethod\n    def name(cls):\n        return cls.__name__\nclass Kid(Base):\n    pass\nprint(Kid.name())',
        'Kid',
        'The inherited class method receives the subclass on which it was called.',
      ],
      'A static normaliser only needs text. A factory should construct the calling class.',
    ),
    program(
      'Write class Tag(text) storing text as .text. Define clean(s) usable without an instance to trim and uppercase, and a factory from_line(s) returning a cleaned Tag or the calling subclass.',
      `class Tag:
    def __init__(self,text):
        self.text = text
    @staticmethod
    def clean(s):
        return s.strip().upper()
    @classmethod
    def from_line(cls,s):
        return cls(cls.clean(s))`,
      `from project import Tag
def test_factory():
    class Special(Tag):
        pass
    assert Tag.clean(" a ")=="A"
    assert Tag("b").clean(" c ")=="C"
    item=Special.from_line(" blue ")
    assert type(item) is Special and item.text=="BLUE"
    assert Tag.from_line(" hi ").text=="HI"`,
      ['return cls(cls.clean(s))', 'return Tag(Tag.clean(s))'],
      'Call cls with cleaned text inside the class method. Hard-coding Tag loses subclass identity.',
    ),
    small(
      'Return the name of the runtime class of an object.',
      'kind(item)',
      'type(item).__name__',
      ['kind(["a"])', '"list"'],
      ['kind(3)', '"int"'],
      'type follows the actual object passed in.',
    ),
  ),
  practice(
    'lengths',
    'A method and an operator',
    'When should addition create a new object?',
    'A descriptive method can share its implementation with __add__. Return a new length to preserve both operands.',
    trace(
      'class Length:\n    def __init__(self,n):\n        self.cm = n\n    def __add__(self,b):\n        return Length(self.cm + b.cm)\nprint((Length(x)+Length(3)).cm)',
      ['7', '10'],
      ['2', '5'],
      ['0', '3'],
      [
        'print(sum([1.25,2.75]))',
        '4.0',
        'Both inputs are floats. Adding them keeps the floating-point type even for a whole-number result.',
      ],
      'The operator returns a Length. Read its cm attribute to see the number.',
    ),
    program(
      'Write Length(cm) storing .cm. Both a.plus(b) and a + b must return a new Length without changing either operand. External stretch: use a PDF library class on your computer to make an original measurement card.',
      `class Length:
    def __init__(self,cm):
        self.cm = cm
    def plus(self,other):
        return Length(self.cm + other.cm)
    def __add__(self,other):
        return self.plus(other)`,
      `from project import Length
def test_add():
    a,b=Length(2),Length(3.5)
    for value in [a.plus(b),a+b]:
        assert isinstance(value,Length) and value.cm==5.5
        assert value is not a and value is not b
    assert a.cm==2 and b.cm==3.5
    assert (a+Length(0)).cm==2`,
      ['return self.plus(other)', 'return self.cm + other.cm'],
      'Keep the result type the same for both interfaces. Delegate the operator to the method.',
    ),
    small(
      'Return a new tuple containing both coordinates added component by component.',
      'move(a,b)',
      '(a[0]+b[0],a[1]+b[1])',
      ['move((1,2),(3,4))', '(4,6)'],
      ['move((0,1),(-1,0))', '(-1,1)'],
      'Tuple addition concatenates. Coordinate addition needs two calculations.',
    ),
  ),
  practice(
    'calendar',
    'Build a rehearsal calendar',
    'Does a slot starting exactly at closing time overlap?',
    'Treat time slots as half-open intervals. Reject conflicts before changing the schedule and store bookings on each room.',
    trace(
      'start, end = x\nprint(start < 12 and 10 < end)',
      ['(9,11)', 'True'],
      ['(12,14)', 'False'],
      ['(8,10)', 'False'],
      [
        'print(len(set(range(8,10)).intersection(range(9,12))))',
        '1',
        'A half-open range excludes its stop. Count the hours that appear in both sets.',
      ],
      'Two positive intervals overlap only when both starts precede the other end.',
    ),
    program(
      'Write Room() with book(start, end) for integer times. Return False for a nonpositive duration or overlap. Return True and save an accepted slot. Allow touching endpoints. A failed call leaves every schedule intact.',
      `class Room:
    def __init__(self):
        self.slots = []
    def book(self,start,end):
        if end <= start:
            return False
        for a,b in self.slots:
            if start < b and a < end:
                return False
        self.slots.append((start,end))
        return True`,
      `from project import Room
def test_rooms():
    a,b=Room(),Room()
    assert a.book(10,12) is True
    assert a.book(11,14) is False
    assert a.book(12,14) is True
    assert b.book(10,12) is True
    assert a.book(8,10) is True
    assert not a.book(9,13) and not a.book(11,12)
    assert not a.book(6,6) and not b.book(8,7)
    assert a.book(14,15) is True`,
      ['start < b', 'start <= b'],
      'Append only after all existing slots pass. A rejected booking must not block a later adjacent request.',
    ),
    small(
      'Return True when two sorted appointments have at least five minutes between them.',
      'buffer(end, start)',
      'start-end >= 5',
      ['buffer(10,15)', 'True'],
      ['buffer(20,24)', 'False'],
      'A required gap changes the inequality at the boundary.',
    ),
  ),
]
