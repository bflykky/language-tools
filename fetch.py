# the components of list.txt into vue/ ; fails when one is missing
import urllib.request,urllib.parse,os,sys,time
from concurrent.futures import ThreadPoolExecutor
L=[l.rstrip('\n').split(' ',1) for l in open('list.txt')][:70];os.makedirs('vue',exist_ok=True)
def g(a):
    i,(r,p)=a
    for n in range(12):
        try: d=urllib.request.urlopen(f'https://raw.githubusercontent.com/{r}/HEAD/{urllib.parse.quote(p)}',timeout=20).read();open(f'vue/{i}.vue','wb').write(d);return 1
        except Exception as e: err=e; time.sleep(3*(n+1))
    print(i,err); return 0
n=sum(ThreadPoolExecutor(4).map(g,enumerate(L,1))); print(n,'of',len(L)); sys.exit(n<len(L))
