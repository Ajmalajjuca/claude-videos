"""Current Indian news headlines for topic research (Google News RSS, India edition; no key needed).
python3 news.py "<query>" [n]   (or: engine/pe news "<query>" [n])  -> date | headline - outlet | link
Use it for Turn 1 'Abhi Kyun' (this month's money conversations); then open the primary source (PIB, RBI, GST
Council, ministry/state notification, court order) for every number: a headline is never the source of a number."""
import sys, re, html, urllib.request, urllib.parse
q, n = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 10
u = 'https://news.google.com/rss/search?' + urllib.parse.urlencode({'q': q, 'hl': 'en-IN', 'gl': 'IN', 'ceid': 'IN:en'})
x = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=25).read().decode()
for t, link, d in re.findall(r'<item><title>(.*?)</title><link>(.*?)</link>.*?<pubDate>(.*?)</pubDate>', x, re.S)[:n]:
    print(d[5:16], '|', html.unescape(t), '|', link)
