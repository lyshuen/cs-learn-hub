// Each checkpoint runs against a learner-authored module, separately from course grades.
export const briefs: Record<string, { task: string; starter: string; checks: string }> = {
  contacts: {
    task: 'Connect two researchers through shared paper IDs. Reuse connect and verify from the two lessons. Return any shortest labelled path and verify it independently.',
    starter:
      'def connect(papers, start, end):\n    pass\n\ndef verify(papers, start, end, path, minimum):\n    pass',
    checks: `p = {'bay':[1,2], 'hill':[2,4], 'reef':[1,3], 'port':[3,4]}
path = connect(p,1,4)
assert path in [[('bay',2),('hill',4)],[('reef',3),('port',4)]]
assert verify(p,1,4,path,2)
assert not verify(p,1,4,[('bay',4)],1)
assert connect(p,2,2) == []
assert connect(p,1,8) is None`,
  },
  flags: {
    task: 'Integrate the Signal Line winner function with optimal play on a six-post ring. Enumerate replies and ensure the bot respects completed positions.',
    starter: 'def outcome(board):\n    pass\n\ndef play(board, player):\n    pass',
    checks: `assert outcome('XOXOXO') == 'D'
assert outcome('OOXX.X') == 'o'
assert play('XX...O','O') == 2
assert play('XOO.X.','X') == 5
assert play('XOO.XX','O') is None`,
  },
  reports: {
    task: 'Each tuple (speaker, subject, says_true) claims that subject is reliable if says_true, otherwise unreliable. Everyone is either truthful or always inverts. Enumerate Boolean assignments and return forced, false, open or conflict for the target.',
    starter: 'def assess(names, reports, target):\n    pass',
    checks: `assert assess('AB', [], 'A') == 'open'
assert assess('AB', [('A','A',False)], 'B') == 'conflict'
assert assess('AB', [('A','B',True),('B','A',True)], 'A') == 'open'
assert assess('AB', [('A','B',True),('B','A',False)], 'A') == 'conflict'`,
  },
  subsets: {
    task: 'For a small board set, scans are (cell set, exact count) pairs. Return every safe unvisited cell proved by all compatible layouts, or None for contradictory scans. Visited cells are known clear.',
    starter: 'def safe(board, visited, scans):\n    pass',
    checks: `assert safe({1,2,3},set(),[({1,2},1),({1,2,3},1)]) == {3}
assert safe({1,2},{1},[({1,2},0)]) == {2}
assert safe({1,2},set(),[]) == set()
assert safe({1},set(),[({1},0),({1},1)]) is None`,
  },
  citations: {
    task: 'Combine transition and rank from your two lessons. Then compare iteration to a seeded random walk in your scratchpad. How does uncertainty change after 1000 visits?',
    starter: 'def transition(pages, links, d):\n    pass\n\ndef rank(graph, d):\n    pass',
    checks: `assert transition([1,2],[],0.75) == {1:0.5,2:0.5}
r = rank({1:[2],2:[1],3:[]},0.75)
assert abs(sum(r.values())-1)<0.0001
assert abs(r[1]-r[2])<0.0001
assert abs(r[3]-1/9)<0.0001`,
  },
  faults: {
    task: 'Use levels from the build and normalize from the test. Add alarm(prior, rates) returning the conditional level distribution after an alarm. Each rate is the probability of alarm at that level. Reject impossible evidence with None.',
    starter:
      'def levels(a,b,e):\n    pass\n\ndef normalize(totals):\n    pass\n\ndef alarm(prior,rates):\n    pass',
    checks: `prior = levels(1,1,0)
assert prior == [0.25,0.5,0.25]
assert normalize({'root':[3,1]}) == {'root':[0.75,0.25]}
assert alarm(prior,[0,0.5,1]) == [0,0.5,0.5]
assert alarm(prior,[0,0,0]) is None`,
  },
  shifts: {
    task: 'Return a distinct pattern for each slot in a dictionary or None on failure. Each (a,i,b,j) link requires matching characters. Use minimum remaining values and propagate restrictions after each assignment.',
    starter: 'def roster(domains, links):\n    pass',
    checks: `domains = {'a':['AB','AC'],'b':['CA'],'c':['BD','AB']}
links = [('a',1,'b',0),('b',1,'c',0)]
assert roster(domains,links) == {'a':'AC','b':'CA','c':'AB'}
assert roster({'a':['XX'],'b':['XX']},[]) is None
assert roster({},[]) == {}`,
  },
  bookings: {
    task: 'Use decisions.py for the library experiment. Implement rates(actual, predicted) returning sensitivity and specificity as a tuple. Return None for an undefined rate.',
    starter: 'def rates(actual,predicted):\n    pass',
    checks: `assert rates([1,1,0,0],[1,0,0,0]) == (0.5,1)
assert rates([0,0],[0,1]) == (None,0.5)
assert rates([1],[0]) == (0,None)`,
  },
  reserves: {
    task: 'Combine future and credit. Train an agent in your own loop with seeded exploration. Compare it with always taking one crate and keep evaluation separate from training.',
    starter: 'def future(stores,q):\n    pass\n\ndef credit(turns):\n    pass',
    checks: `assert future([1,1],{((1,1),(0,1)):-1}) == 0
assert future([0,0],{}) == 0
assert credit([('A',2),('B',1),('A',3)]) == [(1,1),(3,-1)]`,
  },
  signals: {
    task: 'Train two models using signs.py. In the browser, write errors(truth, scores) to return indices of wrong predictions. Choose the first maximum in a tie.',
    starter: 'def errors(truth, scores):\n    pass',
    checks: `assert errors([0,1,1],[[0.2,0.8],[0.4,0.6],[0.5,0.5]]) == [0,2]
assert errors([],[]) == []`,
  },
  commands: {
    task: 'Run parser_lab.py. Represent a tree as (label, list of children) with string leaves. Return minimal NP phrases in order, joined with spaces, including repeated occurrences.',
    starter: 'def chunks(tree):\n    pass',
    checks: `left = ('NP',['the','bay'])
assert chunks(('NP',[left,'near',('NP',['a','rock'])])) == ['the bay','a rock']
assert chunks(('S',[left,'and',left])) == ['the bay','the bay']
assert chunks(('V',['wait'])) == []`,
  },
  mask: {
    task: 'Return the single zero-based [MASK] index or None if missing or duplicated. Convert each score to integer brightness using round(255 * score). Then inspect two heads with language.py and test a counterexample.',
    starter: 'def mask(tokens):\n    pass\n\ndef shades(row):\n    pass',
    checks: `assert mask(['[CLS]','the','[MASK]']) == 2
assert mask(['[MASK]','[MASK]']) is None
assert mask(['bay']) is None
assert shades([0,0.5,1]) == [0,128,255]`,
  },
}
export function briefFor(id: string) {
  const brief = briefs[id.slice(7)]
  if (!brief) throw Error(id)
  const names = brief.starter
    .split('def ')
    .slice(1)
    .map((f) => f.split('(')[0])
  return {
    ...brief,
    tests:
      'from project import ' +
      names.join(', ') +
      '\n\ndef test_project():\n    ' +
      brief.checks.replaceAll('\n', '\n    ') +
      '\n',
  }
}
