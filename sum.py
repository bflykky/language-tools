# median of each number of each kind and checkout ("kind checkout a b c (…)"), and against the first checkout
import sys, statistics as s
d = {}; seen = {}
for l in open(sys.argv[1]):
    p, _, tail = l.partition('('); p = p.split()
    assert len(p) >= 3 and tail, l
    d.setdefault((p[0], p[1]), []).append([float(x) for x in p[2:]]); assert seen.setdefault(p[0], tail) == tail, (l, seen[p[0]])
first = {}
for (kind, k), v in d.items():
    m = [s.median(c) for c in zip(*v)]; first.setdefault(kind, m)
    print('SUM', kind, k, 'n', len(v), ' '.join('%.1f' % x for x in m), '|', ' '.join('%+.1f%%' % (100 * x / y - 100) for x, y in zip(m, first[kind])), '|', seen[kind].strip())
