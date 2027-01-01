"""84–87. A small original command grammar. No external corpora needed."""
import nltk

grammar = nltk.CFG.fromstring("""
S -> V NP | S Conj S | V NP PP
NP -> Det N | N | NP PP | Det Adj N
PP -> P NP
P -> 'with'
V -> 'move' | 'lift' | 'inspect'
Adj -> 'red' | 'large'
Det -> 'the' | 'a'
N -> 'crate' | 'hook' | 'boat' | 'bay2'
Conj -> 'and'
""")
parser = nltk.ChartParser(grammar)


def read(command):
    tokens = [word.lower() for word in nltk.wordpunct_tokenize(command)
              if any(ch.isalpha() for ch in word)]
    unknown = set(tokens) - {p.rhs()[0] for p in grammar.productions() if p.is_lexical()}
    if unknown:
        print("Missing vocabulary", sorted(unknown))
        return []
    return list(parser.parse(tokens))


def chunks(tree):
    for node in tree.subtrees(lambda t: t.label() == "NP"):
        if not any(x is not node and x.label() == "NP" for x in node.subtrees()):
            yield " ".join(node.leaves())


trees = read("Lift the crate with a hook.")
assert len(trees) == 2
for tree in trees:
    print(tree, list(chunks(tree)))
    assert list(chunks(tree)) == ["the crate", "a hook"]
assert read("Inspect bay2 and move the red boat")
assert not read("The the boat")
assert not read("Move the rocket")
