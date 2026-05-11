import re

with open('index.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Replace all external FAUL links with '#'
text = re.sub(r'href="https?://[^"]*fa\.ulisboa\.pt[^"]*"', 'href="#"', text)
text = re.sub(r'href="https?://[^"]*sas\.ulisboa\.pt[^"]*"', 'href="#"', text)
text = re.sub(r'href="https?://[^"]*aefa\.pt[^"]*"', 'href="#"', text)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(text)

print('Done')
