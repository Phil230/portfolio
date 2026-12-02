# Adds "My portfolio site" as a Build project in data.js without touching your other edits.
import sys
s = open('data.js', encoding='utf-8').read()
if 'id: "portfoliosite"' in s:
    print('Already added. Nothing to do.'); sys.exit()
proj = '''{ id: "portfoliosite", type: "build", placeholder: false,
    title: "My Portfolio Site", category: "Web development",
    description: "This site: designed by me and built with AI assistance, versioned in Git and published on GitHub Pages.",
    tools: ["HTML", "CSS", "JavaScript", "Git", "GitHub Pages", "AI-assisted (Claude)"],
    image: "images/portfolio-site/cover.webp", link: "", github: "https://github.com/Phil230/portfolio",
    built: "A responsive portfolio with a project grid, case notes, a hero that shows real work, a résumé link and a certificate. I designed it and directed the build; Claude, an AI assistant, wrote the code.",
    why: "To show my design work and my move into development in one place, and to learn Git, GitHub Pages and how to work with AI on real code.",
    learned: "How to give an AI clear instructions, test every change in a browser, and use Git to back up and publish my work." },'''
marker = '{ id: "moniepoint"'
if marker not in s:
    print('Could not find where to insert it. Send me a screenshot of the top of data.js.'); sys.exit(1)
s = s.replace(marker, proj + '\n  ' + marker, 1)
open('data.js', 'w', encoding='utf-8').write(s)
print('Done. Your portfolio is added as a Build project. Refresh your browser with Ctrl + Shift + R.')
