# usage: python tts_text.py <script.txt> <out-tts.txt> — английские термины русскими буквами для озвучки
import sys,re
R=[("Claude Code","Клод Код"),("Claude","Клод"),("GitHub","гитхаб"),("gitignore","гит-игнор"),("git status","гит статус"),("git diff","гит дифф"),
("git add","гит эдд"),("git commit","гит коммит"),("git push","гит пуш"),("git restore","гит рестор"),("git revert","гит риверт"),("git","гит"),
("Pull request","Пулл-реквест"),("pull request","пулл-реквест"),("Merge","Мёрдж"),("diff","дифф"),("«fix»","«фикс»"),("main","мэйн"),
("python-study","пайтон-стади"),("Python","Пайтон"),("VS Code","ви-эс код"),("force","форс"),("hard","хард"),("env","энв"),
("SQL","эс-кью-эль"),("AI-аналитик","эй-ай аналитик"),("AI","эй-ай"),("SELECT","селект"),("FROM","фром"),("WHERE","вэар"),("ORDER BY","ордер бай"),("LIMIT","лимит"),
("COUNT","каунт"),("SUM","сам"),("AVG","эй-ви-джи"),("GROUP BY","груп бай"),("JOIN","джойн"),("id","ай-ди"),("pandas","пандас"),
("Excel","Эксель"),("Google","Гугл"),("CSV","си-эс-ви"),("PDF","пэ-дэ-эф"),("MCP","эм-си-пи"),("Notion","Ноушн"),("API","эй-пи-ай"),
("B1","Би один"),("B2","Би два"),("B3","Би три"),("A1","А один"),("A2","А два"),("A3","А три")]
t=open(sys.argv[1],encoding='utf-8').read()
for a,b in R: t=re.sub(r'(?<![\w-])'+re.escape(a)+r'(?![\w-])',b,t)
open(sys.argv[2],'w',encoding='utf-8').write(t)
