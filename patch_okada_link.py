# Adds your Figma prototype link to the Okada project in data.js.
import re, sys
URL = 'https://www.figma.com/proto/3FARAyL8F3XNc8L5rGKjhE?node-id=1033-472'
s = open('data.js', encoding='utf-8').read()
i = s.find('id: "okada"')
if i == -1:
    print('Could not find the Okada project in data.js.'); sys.exit(1)
j = s.find('{ id: "', i + 5); j = len(s) if j == -1 else j
seg = s[i:j]
if 'linkLabel' in seg:
    print('Already added. Nothing to do.'); sys.exit()
seg, n = re.subn(r'link:\s*"[^"]*"', 'link: "%s", linkLabel: "View prototype"' % URL, seg, count=1)
if not n:
    print('Could not find the link line.'); sys.exit(1)
open('data.js', 'w', encoding='utf-8').write(s[:i] + seg + s[j:])
print('Done. The Okada prototype link is added. Refresh your browser with Ctrl + Shift + R.')
