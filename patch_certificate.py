# Adds your NVIT certificate to data.js without touching your other edits.
import sys
s = open('data.js', encoding='utf-8').read()
if 'certificates:' in s:
    print('Already added. Nothing to do.'); sys.exit()
i = s.index('const PROFILE = {') + len('const PROFILE = {')
block = '''
  certificates: [
    { title: "Applied Enhanced Human-Centered UX/UI Product Design",
      issuer: "NVIT (IT Solutions, Consulting & Training)", date: "11 October 2024",
      detail: "9-month live, instructor-led, hands-on training",
      id: "AUIUX-01-00081",
      image: "images/certificates/nvit-uiux.webp",
      file: "certificates/NVIT-Applied-UIUX-Certificate.pdf",
      verify: "" },   // add the verification link here once you have confirmed it opens
  ],'''
s = s[:i] + block + s[i:]
open('data.js', 'w', encoding='utf-8').write(s)
print('Done. Your certificate is added. Refresh your browser with Ctrl + Shift + R.')
