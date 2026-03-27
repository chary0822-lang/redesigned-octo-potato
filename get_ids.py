import urllib.request, re
html = urllib.request.urlopen("https://www.youtube.com/results?search_query=boat+fishing").read().decode("utf-8")
print(re.findall(r'"videoId":"([a-zA-Z0-9_-]{11})"', html)[0:5])
