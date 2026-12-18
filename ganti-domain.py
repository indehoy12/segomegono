# Pemakaian: python3 ganti-domain.py https://www.domainanda.com
import sys, glob
d = sys.argv[1].rstrip("/")
for f in glob.glob("*.html") + ["sitemap.xml", "robots.txt"]:
    s = open(f, encoding="utf-8").read().replace("https://DOMAINANDA.com", d)
    open(f, "w", encoding="utf-8").write(s)
print("Selesai. Domain sekarang:", d)
