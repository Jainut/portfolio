"""Gera o currículo ATS em PT e EN (HTML -> PDF via Chrome)."""
import asyncio, html
from pathlib import Path
from playwright.async_api import async_playwright
from pypdf import PdfReader, PdfWriter

OUT = Path(__file__).parent  # gera aqui; depois copie os PDFs para public/

LINKEDIN = 'https://www.linkedin.com/in/henrique-gon%C3%A7alves-77a1b12a3/'

CV = {
  'pt': {
    'arquivo': 'curriculo-henrique-goncalves.pdf',
    'titulo': 'Desenvolvedor Back-end Júnior | Suporte Técnico e Operações de TI',
    'local': 'Contagem, MG, Brasil',
    'sec': ['Resumo Profissional', 'Competências Técnicas', 'Projetos', 'Formação', 'Idiomas'],
    'resumo': 'Técnico em Desenvolvimento de Sistemas pelo SENAI, com experiência prática no desenvolvimento e na integração de APIs REST, bancos de dados relacionais, autenticação, comunicação em tempo real e deploy de aplicações web. Trabalho principalmente com Node.js, TypeScript, Express, PostgreSQL e Prisma ORM, além de C# e Git. Tenho experiência com integração entre hardware e software (NFC, ESP32, MQTT) e com ambientes Linux e Windows. Busco oportunidade como Desenvolvedor Back-end Júnior ou em Suporte Técnico, Operações de TI ou Monitoramento (NOC).',
    'skills': [
      ('Back-end', 'Node.js, TypeScript, JavaScript, Express, C#, Python, APIs REST, autenticação JWT, validação com Zod'),
      ('Banco de dados', 'PostgreSQL, SQL, Prisma ORM, SQLite, Supabase, modelagem de dados relacionais'),
      ('Tempo real e IoT', 'Socket.IO, MQTT, NFC, ESP32, ESP8266, Arduino'),
      ('Infraestrutura e deploy', 'Docker, Linux, Windows, PowerShell, Git, GitHub, Oracle Cloud, Render, Netlify, Vercel'),
      ('Suporte e diagnóstico', 'análise de APIs e logs, diagnóstico de aplicações web, configuração de serviços, resolução de problemas técnicos'),
      ('Front-end e dados', 'React, Vite, Tailwind CSS, Power BI'),
    ],
    'projetos': [
      ('GOF – Rastreabilidade de Ferramentas 4.0', 'Projeto de Conclusão de Curso, SENAI', '2026', [
        'Desenvolvi a API REST para controle de usuários, estoque, empréstimos e devoluções de ferramentas com Node.js, Express, PostgreSQL e Prisma ORM.',
        'Implementei autenticação JWT com três perfis de acesso (almoxarife, operador e administrador) e comunicação em tempo real com MQTT e Socket.IO.',
        'Participei da integração NFC com ESP32 e da interface em React, e configurei o deploy da API e do front-end.',
      ], 'github.com/Jainut/GOF_API | github.com/Jainut/GOF_Interface'),
      ('Ultron – Assistente de Voz Local', 'Projeto pessoal', '2026', [
        'Desenvolvi um assistente de voz executado localmente, com reconhecimento de fala (Whisper), interpretação de comandos por LLM local (Ollama) e síntese de voz (Kokoro).',
        'Integrei controle de dispositivos residenciais e um painel web em tempo real, com suporte a comandos pela linha de comando.',
      ], 'github.com/Jainut/Ultron_Assistant'),
      ('StudyVest – Plataforma de Estudos', 'Projeto pessoal', '2026', [
        'Aplicação full-stack com repetição espaçada, banco de questões e caderno de erros; API em Express 5 e TypeScript com Zod, Prisma e PostgreSQL, autenticação JWT e ambiente em Docker.',
      ], 'github.com/Jainut/studyVest'),
    ],
    'formacao': [
      ('Técnico em Desenvolvimento de Sistemas', 'SENAI', 'fev 2025 – jul 2026 | Concluído'),
      ('Ensino Médio', None, 'Conclusão prevista em 2026'),
    ],
    'idiomas': ['Português – Nativo', 'Inglês – Intermediário (B2)'],
    'repo': 'Repositórios',
    'repo1': 'Repositório',
  },
  'en': {
    'arquivo': 'resume-henrique-goncalves-en.pdf',
    'titulo': 'Junior Back-end Developer | IT Support and Operations',
    'local': 'Contagem, MG, Brazil',
    'sec': ['Professional Summary', 'Technical Skills', 'Projects', 'Education', 'Languages'],
    'resumo': 'Systems Development Technician (SENAI, Brazil) with hands-on experience building and integrating REST APIs, relational databases, authentication, real-time communication and web application deployment. I work mainly with Node.js, TypeScript, Express, PostgreSQL and Prisma ORM, as well as C# and Git. Experienced in hardware and software integration (NFC, ESP32, MQTT) and in Linux and Windows environments. Seeking a Junior Back-end Developer role or a position in IT Support, IT Operations or Network Operations (NOC).',
    'skills': [
      ('Back-end', 'Node.js, TypeScript, JavaScript, Express, C#, Python, REST APIs, JWT authentication, Zod validation'),
      ('Databases', 'PostgreSQL, SQL, Prisma ORM, SQLite, Supabase, relational data modeling'),
      ('Real-time and IoT', 'Socket.IO, MQTT, NFC, ESP32, ESP8266, Arduino'),
      ('Infrastructure and deployment', 'Docker, Linux, Windows, PowerShell, Git, GitHub, Oracle Cloud, Render, Netlify, Vercel'),
      ('Support and troubleshooting', 'API and log analysis, web application troubleshooting, service configuration, technical problem solving'),
      ('Front-end and data', 'React, Vite, Tailwind CSS, Power BI'),
    ],
    'projetos': [
      ('GOF – Tool Traceability System 4.0', 'Capstone Project, SENAI', '2026', [
        'Built the REST API for managing users, inventory, tool checkouts and returns with Node.js, Express, PostgreSQL and Prisma ORM.',
        'Implemented JWT authentication with three access roles (storekeeper, operator and administrator) and real-time communication with MQTT and Socket.IO.',
        'Contributed to the NFC integration with ESP32 and to the React interface, and configured deployment for the API and front-end.',
      ], 'github.com/Jainut/GOF_API | github.com/Jainut/GOF_Interface'),
      ('Ultron – Local Voice Assistant', 'Personal project', '2026', [
        'Built a voice assistant that runs locally, with speech recognition (Whisper), command interpretation by a local LLM (Ollama) and speech synthesis (Kokoro).',
        'Integrated home device control and a real-time web dashboard; commands can also be sent from the command line, reusing the running instance.',
      ], 'github.com/Jainut/Ultron_Assistant'),
      ('StudyVest – Study Planning Platform', 'Personal project', '2026', [
        'Full-stack application with spaced repetition, a question bank and a mistakes notebook; API built with Express 5 and TypeScript using Zod, Prisma and PostgreSQL, JWT authentication and a Docker setup.',
      ], 'github.com/Jainut/studyVest'),
    ],
    'formacao': [
      ('Systems Development Technician', 'SENAI', 'Feb 2025 – Jul 2026 | Completed'),
      ('High School', None, 'Expected completion: 2026'),
    ],
    'idiomas': ['Portuguese – Native', 'English – Upper Intermediate (B2)'],
    'repo': 'Repositories',
    'repo1': 'Repository',
  },
}

CSS = """
@page { size: A4; margin: 15mm 16mm 14mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Liberation Sans', Arial, sans-serif; font-size: 10pt; line-height: 1.38; color: #111; }
a { color: inherit; text-decoration: none; }
h1 { font-size: 20pt; font-weight: 700; letter-spacing: 0.01em; }
.cargo { font-size: 11pt; font-weight: 600; margin-top: 2pt; color: #222; }
.contato { margin-top: 5pt; font-size: 9.5pt; color: #222; }
h2 { font-size: 10.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;
     border-bottom: 0.8pt solid #111; padding-bottom: 2pt; margin: 11pt 0 5pt; }
p { text-align: left; }
.skills p { margin-bottom: 2pt; }
.proj { margin-bottom: 7pt; break-inside: avoid; }
.proj-cab { display: flex; justify-content: space-between; gap: 8pt; }
.proj-nome { font-weight: 700; }
.proj-meta { color: #333; }
ul { margin: 2pt 0 0 13pt; }
li { margin-bottom: 1.5pt; }
.repo { margin-top: 2pt; color: #333; font-size: 9.5pt; }
.form { margin-bottom: 4pt; }
"""

def esc(s): return html.escape(s, quote=False)

def montar(lang):
    d = CV[lang]
    s = d['sec']
    partes = []
    partes.append(f"""<header>
<h1>HENRIQUE GONÇALVES</h1>
<p class="cargo">{esc(d['titulo'])}</p>
<p class="contato">{esc(d['local'])} | +55 11 95289-3438 | <a href="mailto:henriquegoncm@gmail.com">henriquegoncm@gmail.com</a><br>
<a href="{LINKEDIN}">linkedin.com/in/henrique-gonçalves-77a1b12a3</a> | <a href="https://github.com/Jainut">github.com/Jainut</a></p>
</header>""")
    partes.append(f"<h2>{s[0]}</h2><p>{esc(d['resumo'])}</p>")
    partes.append(f"<h2>{s[1]}</h2><div class='skills'>" + ''.join(f"<p><b>{esc(a)}:</b> {esc(b)}</p>" for a, b in d['skills']) + "</div>")
    pj = []
    for nome, meta, ano, itens, repo in d['projetos']:
        rot = d['repo'] if repo and '|' in repo else d['repo1']
        r = f"<p class='repo'>{rot}: {esc(repo)}</p>" if repo else ''
        pj.append(f"""<div class="proj"><div class="proj-cab"><span><span class="proj-nome">{esc(nome)}</span> | <span class="proj-meta">{esc(meta)}</span></span><span class="proj-meta">{ano}</span></div>
<ul>{''.join(f'<li>{esc(i)}</li>' for i in itens)}</ul>{r}</div>""")
    partes.append(f"<h2>{s[2]}</h2>" + ''.join(pj))
    fm = []
    for curso, inst, per in d['formacao']:
        fm.append(f"<p class='form'><b>{esc(curso)}</b>{' – ' + esc(inst) if inst else ''} | {esc(per)}</p>")
    partes.append(f"<h2>{s[3]}</h2>" + ''.join(fm))
    partes.append(f"<h2>{s[4]}</h2><p>{' | '.join(esc(i) for i in d['idiomas'])}</p>")
    return f"<!DOCTYPE html><html lang='{'pt-BR' if lang=='pt' else 'en'}'><head><meta charset='utf-8'><title>Henrique Gonçalves</title><style>{CSS}</style></head><body>{''.join(partes)}</body></html>"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page()
        for lang in ('pt', 'en'):
            h = OUT / f'cv-{lang}.html'
            h.write_text(montar(lang), encoding='utf-8')
            await pg.goto(h.as_uri()); await pg.wait_for_timeout(300)
            tmp = OUT / f'tmp-{lang}.pdf'
            await pg.pdf(path=str(tmp), format='A4', print_background=True, prefer_css_page_size=True)
            # metadados (ajudam ATS e buscadores)
            r = PdfReader(str(tmp)); w = PdfWriter()
            for pgx in r.pages: w.add_page(pgx)
            w.add_metadata({'/Title': 'Currículo – Henrique Gonçalves' if lang == 'pt' else 'Resume – Henrique Gonçalves',
                            '/Author': 'Henrique Gonçalves',
                            '/Subject': CV[lang]['titulo'],
                            '/Keywords': 'Node.js, TypeScript, Express, PostgreSQL, Prisma, APIs REST, JWT, Socket.IO, MQTT, Docker, Linux, Suporte Técnico, NOC'})
            with open(OUT / CV[lang]['arquivo'], 'wb') as f: w.write(f)
            tmp.unlink()
            print(lang, len(r.pages), 'página(s)')
        await b.close()

asyncio.run(main())
