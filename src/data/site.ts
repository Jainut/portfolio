// Dados gerais do site. Edite aqui seus links e informações.
export const site = {
  nome: 'Henrique Gonçalves Rodrigues',
  cidade: 'Contagem, MG',
  fuso: 'America/Sao_Paulo',
  links: {
    github: 'https://github.com/Jainut',
    githubUser: 'Jainut',
    email: 'henriquegoncm@gmail.com',
    linkedin: 'https://www.linkedin.com/in/henrique-gon%C3%A7alves-77a1b12a3/',
    // Currículos em public/ (um por idioma). Gerados por cv/gerar.py.
    cv: { pt: 'curriculo-henrique-goncalves.pdf', en: 'resume-henrique-goncalves-en.pdf' },
  },
};

// Tecnologias por área (ícones do Simple Icons: https://icon-sets.iconify.design/simple-icons/).
// "cor" é a cor da marca, usada no hover.
export const tecnologias = [
  { area: { pt: 'Suporte e NOC', en: 'Technical Support and NOC' }, itens: [
    { nome: 'Windows', icone: 'ph:windows-logo', cor: '#0078D4' },
    { nome: 'Linux', icone: 'simple-icons:linux', cor: '#FCC624' },
    { nome: 'Redes de computadores', icone: 'ph:network', cor: '#FFFFFF' },
    { nome: 'Chamados e troubleshooting', icone: 'ph:ticket', cor: '#FFFFFF' },
    { nome: 'Prometheus', icone: 'simple-icons:prometheus', cor: '#E6522C' },
    { nome: 'Grafana', icone: 'simple-icons:grafana', cor: '#F46800' },
    { nome: 'Alertmanager', icone: 'ph:bell-ringing', cor: '#E6522C' },
    { nome: 'Docker', icone: 'simple-icons:docker', cor: '#2496ED' },
  ] },
  { area: { pt: 'Linguagens', en: 'Languages' }, itens: [
    { nome: 'JavaScript', icone: 'simple-icons:javascript', cor: '#F7DF1E' },
    { nome: 'TypeScript', icone: 'simple-icons:typescript', cor: '#3178C6' },
    { nome: 'C#', icone: 'simple-icons:dotnet', cor: '#9B4F96' },
    { nome: 'C', icone: 'simple-icons:c', cor: '#A8B9CC' },
    { nome: 'Python', icone: 'simple-icons:python', cor: '#3776AB' },
    { nome: 'SQL', icone: 'simple-icons:postgresql', cor: '#4169E1' },
  ] },
  { area: { pt: 'Back-end', en: 'Back-end' }, itens: [
    { nome: 'Node.js', icone: 'simple-icons:nodedotjs', cor: '#5FA04E' },
    { nome: 'Express', icone: 'simple-icons:express', cor: '#FFFFFF' },
    { nome: 'Prisma', icone: 'simple-icons:prisma', cor: '#FFFFFF' },
    { nome: 'Zod', icone: 'simple-icons:zod', cor: '#408AFF' },
    { nome: 'Socket.IO', icone: 'simple-icons:socketdotio', cor: '#FFFFFF' },
    { nome: 'JWT', icone: 'simple-icons:jsonwebtokens', cor: '#FB015B' },
  ] },
  { area: { pt: 'Bancos de dados', en: 'Databases' }, itens: [
    { nome: 'PostgreSQL', icone: 'simple-icons:postgresql', cor: '#4169E1' },
    { nome: 'MySQL', icone: 'simple-icons:mysql', cor: '#4479A1' },
    { nome: 'SQLite', icone: 'simple-icons:sqlite', cor: '#4FB3E0' },
  ] },
  { area: { pt: 'Front-end', en: 'Front-end' }, itens: [
    { nome: 'React', icone: 'simple-icons:react', cor: '#61DAFB' },
    { nome: 'Vite', icone: 'simple-icons:vite', cor: '#9135FF' },
    { nome: 'Tailwind CSS', icone: 'simple-icons:tailwindcss', cor: '#06B6D4' },
    { nome: 'Astro', icone: 'simple-icons:astro', cor: '#FF5D01' },
  ] },
  { area: { pt: 'IoT e tempo real', en: 'IoT and real-time' }, itens: [
    { nome: 'MQTT', icone: 'simple-icons:mqtt', cor: '#9D4BFF' },
    { nome: 'ESP32 / ESP8266', icone: 'simple-icons:espressif', cor: '#E7352C' },
    { nome: 'Arduino', icone: 'simple-icons:arduino', cor: '#00878F' },
    { nome: 'NFC', icone: 'ph:contactless-payment', cor: '#FFFFFF' },
  ] },
  { area: { pt: 'Infraestrutura e ferramentas', en: 'Infrastructure and tools' }, itens: [
    { nome: 'Docker', icone: 'simple-icons:docker', cor: '#2496ED' },
    { nome: 'Linux', icone: 'simple-icons:linux', cor: '#FCC624' },
    { nome: 'PowerShell', icone: 'simple-icons:powershell', cor: '#5391FE' },
    { nome: 'Git', icone: 'simple-icons:git', cor: '#F05032' },
    { nome: 'GitHub', icone: 'simple-icons:github', cor: '#FFFFFF' },
    { nome: 'Render', icone: 'simple-icons:render', cor: '#FFFFFF' },
    { nome: 'Vercel', icone: 'simple-icons:vercel', cor: '#FFFFFF' },
  ] },
];

// Trajetória: datas tiradas dos seus repositórios no GitHub.
export const trajetoria = [
  { data: { pt: 'fev 2025', en: 'Feb 2025' }, titulo: { pt: 'Início do Técnico', en: 'Technical degree' }, texto: { pt: 'Início do curso técnico em Desenvolvimento de Sistemas pelo SENAI e algumas atividades de lógica.', en: 'Beginning of the technical course in Systems Development at SENAI and some logic activities.' } },
  { data: { pt: 'abr 2025', en: 'Apr 2025' }, titulo: { pt: 'Primeiros projetos de programação', en: 'First programming projects' }, texto: { pt: 'Projetos iniciais de lógica e programação durante o curso técnico.', en: 'Early logic and programming projects during the technical course.' } },
  { data: { pt: 'out 2025', en: 'Oct 2025' }, titulo: { pt: 'Evoluindo na lógica e projetos', en: 'Evolution in logic and projects' }, texto: { pt: 'Atividades do curso técnico em C# e versionamento com Git.', en: 'Technical course assignments in C# and version control with Git.' } },
  { data: { pt: 'mar 2026', en: 'Mar 2026' }, titulo: { pt: 'Primeira API REST', en: 'First REST API' }, texto: { pt: 'Node.js, Express, Prisma e PostgreSQL.', en: 'Node.js, Express, Prisma and PostgreSQL.' } },
  { data: { pt: 'abr 2026', en: 'Apr 2026' }, titulo: { pt: 'Rastreabilidade de Ferramentas', en: 'Tool Tracking System' }, texto: { pt: 'Sistema com leitura NFC, MQTT e painel em tempo real.', en: 'System with NFC reading, MQTT and a real-time dashboard.' } },
  { data: { pt: 'jul 2026', en: 'Jul 2026' }, titulo: { pt: 'Conclusão do curso técnico', en: 'Technical degree' }, texto: { pt: 'Técnico em Desenvolvimento de Sistemas pelo SENAI.', en: 'Systems Development Technician, SENAI.' } },
  { data: { pt: 'ago 2026', en: 'Aug 2026' }, titulo: { pt: 'Ultron', en: 'Ultron' }, texto: { pt: 'Assistente de voz local com LLM e automação residencial.', en: 'Local voice assistant with an LLM and home automation.' } },
  { data: { pt: 'sep 2026', en: 'Sep 2026' }, titulo: { pt: 'Automação e projetos pessoais', en: 'Automation and personal projects' }, texto: { pt: 'Desenvolvimento de automações e projetos após a conclusão do técnico.', en: 'Development of automations and projects after completing the technical course.' } },
  { data: { pt: 'dez 2026', en: 'Dec 2026' }, titulo: { pt: 'Projeto de Monitoramento NOC', en: 'NOC Monitoring Project' }, texto: { pt: 'Stack de monitoramento NOC com Prometheus, Grafana, Alertmanager e Docker.', en: 'NOC monitoring stack with Prometheus, Grafana, Alertmanager and Docker.' } },
];

// Seção "Agora". Atualize quando mudar.
export const agora = {
  atualizado: { pt: 'dez 2026', en: 'Dec 2026' },
  itens: [
    { rotulo: { pt: 'Construindo', en: 'Building' }, texto: { pt: 'Laboratório de suporte e monitoramento NOC', en: 'IT support and NOC monitoring lab' } },
    { rotulo: { pt: 'Procurando', en: 'Looking for' }, texto: { pt: 'Suporte Técnico Júnior, NOC ou Desenvolvedor Full Stack Júnior, remoto no Brasil e disponibilidade para São Paulo', en: 'Junior Technical Support, NOC or Junior Full Stack Developer roles, remote in Brazil and available for São Paulo' } },
    { rotulo: { pt: 'Aberto a', en: 'Open to' }, texto: { pt: 'Sistemas, APIs e automações para empresas', en: 'Systems, APIs and automations for companies' } },
  ],
};
