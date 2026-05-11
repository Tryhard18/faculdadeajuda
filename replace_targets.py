import re

with open('index.html', 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace('href="#" target="_blank"', 'href="#"')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(text)

print('Cleaned targets')
