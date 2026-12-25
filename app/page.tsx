import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, CreditCard, Network, Server, BrainCircuit, Terminal, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Lucas Emanoel | Desenvolvedor Backend',
  description: 'Portfólio de Lucas Emanoel: Node.js, TypeScript, NestJS, PostgreSQL, Docker, CI/CD e projetos de arquitetura backend.',
};

const github = 'https://github.com/lucasemanoel3103';
const linkedin = 'https://www.linkedin.com/in/lucas-emanoel-dev/';
const email = 'mailto:lucasemanoel625@gmail.com';

const projects = [
  {
    name: 'Gateway de Pagamentos', area: 'Backend · Sistemas financeiros', icon: CreditCard,
    description: 'Uma API que simula a lógica interna de um gateway de pagamentos, explorando regras de negócio e consistência além de um CRUD.',
    details: ['Máquina de estados e idempotência', 'Estornos parciais e registro atômico de eventos', 'Testes automatizados, Docker e CI/CD'],
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Jest', 'Docker', 'GitHub Actions'],
    url: github + '/gateway-pagamento',
    flow: ['API REST', 'Domínio de pagamentos', 'PostgreSQL'],
  },
  {
    name: 'OrderHub', area: 'Backend · Microsserviços', icon: Network,
    description: 'Projeto de estudo prático sobre arquitetura distribuída, começando pela comunicação entre uma API Gateway e um serviço de produtos.',
    details: ['Monorepo com NestJS', 'Comunicação TCP entre serviços', 'Próximos passos: persistência e tratamento de falhas'],
    stack: ['NestJS', 'TypeScript', 'Microsserviços', 'TCP'],
    url: github + '/orderhub',
    flow: ['API Gateway', 'Products Service', 'Catálogo'],
  },
];

const roadmap = [
  { name: 'DeployLab', area: 'DevOps e Cloud', icon: Server, description: 'Laboratório de entrega contínua, infraestrutura como código, containers, observabilidade e deploy automatizado.' },
  { name: 'DocuMind', area: 'Engenharia de IA', icon: BrainCircuit, description: 'Aplicação de perguntas e respostas sobre documentos, com embeddings, recuperação de contexto (RAG) e avaliação de respostas.' },
];

const skills = [
  { title: 'Backend', items: ['Node.js', 'TypeScript', 'NestJS', 'Express', 'APIs REST'] },
  { title: 'Dados', items: ['PostgreSQL', 'Prisma', 'Redis', 'MySQL'] },
  { title: 'Entrega e qualidade', items: ['Docker', 'Linux', 'Git', 'GitHub Actions', 'Jest'] },
  { title: 'Integrações e automação', items: ['n8n', 'APIs de terceiros', 'Agentes de IA', 'React / Next.js'] },
];

export default function Portfolio() {
  return (
    <div lang="pt-BR" className="min-h-screen bg-[#0b111c] text-slate-200 font-sans selection:bg-cyan-400 selection:text-slate-950">
      <header className="border-b border-slate-800/80">
        <nav aria-label="Navegação principal" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <a href="#inicio" className="flex items-center gap-2 font-bold tracking-tight text-white"><Terminal size={21} className="text-cyan-400" aria-hidden="true" /> Lucas Emanoel</a>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-300">
            <a className="hover:text-cyan-300" href="#projetos">Projetos</a>
            <a className="hover:text-cyan-300" href="#experiencia">Experiência</a>
            <a className="hover:text-cyan-300" href="#tecnologias">Stack</a>
            <a className="rounded-lg border border-slate-700 px-3 py-2 hover:border-cyan-400 hover:text-cyan-300" href="#contato">Contato</a>
          </div>
        </nav>
      </header>
      <main id="inicio" className="mx-auto max-w-6xl px-6">
        <section className="grid items-center gap-12 py-16 md:grid-cols-[1.45fr_0.75fr] md:py-24">
          <div>
            <div className="mb-5 flex items-center gap-2 text-sm text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Disponível para oportunidades</div>
            <p className="mb-3 text-lg font-medium text-slate-300">Olá, eu sou Lucas Emanoel.</p>
            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">Desenvolvedor <span className="text-cyan-300">Backend.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">Construo APIs, integrações e automações com Node.js, TypeScript e NestJS. Minha evolução profissional tem foco em arquitetura de software, DevOps e inteligência artificial aplicada.</p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-mono text-slate-300">
              {['Node.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Docker', 'CI/CD'].map(tech => <span key={tech} className="rounded-md border border-slate-700 bg-slate-900/70 px-3 py-1.5">{tech}</span>)}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projetos" className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200">Ver projetos <ArrowDown size={17} aria-hidden="true" /></a>
              <a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 font-medium text-white transition hover:border-cyan-400"><Github size={18} aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-xs md:ml-auto md:mr-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl shadow-black/30">
              <Image src="/imagem.png" alt="Foto de Lucas Emanoel" fill sizes="(max-width: 768px) 80vw, 320px" className="object-cover" priority />
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-400"><MapPin size={16} aria-hidden="true" /> Bragança Paulista, SP · Brasil</p>
          </div>
        </section>

        <section id="projetos" className="scroll-mt-8 border-t border-slate-800 py-16 md:py-20">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div><h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Projetos em destaque</h2><p className="mt-2 max-w-xl text-slate-400">Projetos autorais que demonstram minhas decisões técnicas e evolução.</p></div>
            <a href={github + '?tab=repositories'} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-cyan-300 hover:text-white">Todos os repositórios <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map(project => (
              <article key={project.name} className="flex flex-col rounded-2xl border border-slate-700/80 bg-slate-900/65 p-6 transition hover:border-cyan-400/70 sm:p-8">
                <div className="mb-6 flex items-start justify-between gap-4"><div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-300"><project.icon size={26} aria-hidden="true" /></div><span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-200">Em desenvolvimento</span></div>
                <p className="mb-2 text-xs font-mono text-cyan-300">{project.area}</p>
                <h3 className="text-2xl font-semibold tracking-tight text-white">{project.name}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">{project.description}</p>
                <div className="my-6 flex flex-wrap items-center gap-2 rounded-xl border border-slate-800 bg-[#0b111c] p-4 text-xs font-mono text-slate-300" aria-label="Fluxo simplificado do projeto">
                  {project.flow.map((step, index) => <span key={step} className="inline-flex items-center gap-2">{index > 0 && <span className="text-cyan-400" aria-hidden="true">→</span>}<span className="rounded-md border border-slate-700 px-2 py-2">{step}</span></span>)}
                </div>
                <ul className="mb-6 space-y-2.5 text-sm text-slate-300">{project.details.map(detail => <li key={detail} className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" /> {detail}</li>)}</ul>
                <ul className="mb-6 flex flex-wrap gap-2 text-xs font-mono text-slate-300">{project.stack.map(tech => <li key={tech} className="rounded bg-slate-800 px-2.5 py-1.5">{tech}</li>)}</ul>
                <a href={project.url} target="_blank" rel="noreferrer" className="mt-auto inline-flex w-fit items-center gap-2 font-medium text-cyan-300 hover:text-white"><Github size={18} aria-hidden="true" /> Ver código e documentação <ArrowUpRight size={16} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
          <h3 className="mb-4 mt-12 text-xl font-semibold text-white">Próximos projetos</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {roadmap.map(project => <article key={project.name} className="rounded-xl border border-dashed border-slate-700 p-5"><div className="flex items-center gap-3"><project.icon size={23} className="text-slate-400" aria-hidden="true" /><h4 className="font-semibold text-white">{project.name}</h4><span className="ml-auto rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">Planejado</span></div><p className="mt-3 text-sm font-medium text-cyan-300">{project.area}</p><p className="mt-2 text-sm leading-relaxed text-slate-400">{project.description}</p></article>)}
          </div>
        </section>

        <section id="experiencia" className="scroll-mt-8 grid gap-10 border-t border-slate-800 py-16 md:grid-cols-[0.85fr_1.15fr] md:py-20">
          <div><h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Sobre mim</h2><p className="mt-5 leading-relaxed text-slate-300">Sou estudante de Análise e Desenvolvimento de Sistemas, com experiência profissional em desenvolvimento e integração de aplicações. Gosto de entender o problema, modelar a solução e acompanhar o ciclo completo de entrega.</p><p className="mt-4 leading-relaxed text-slate-300">Aprofundo meus conhecimentos em microsserviços, infraestrutura, automação e engenharia de IA por meio de projetos práticos.</p></div>
          <div><h3 className="mb-5 text-xl font-semibold text-white">Experiência profissional</h3><div className="space-y-6 border-l border-slate-700 pl-6">
            <article><p className="text-xs font-mono text-cyan-300">Atuação atual</p><h4 className="mt-1 text-lg font-semibold text-white">Desenvolvedor freelancer</h4><p className="mt-2 text-sm leading-relaxed text-slate-300">Desenvolvimento de aplicações, integrações de sistemas, automação de processos e soluções de atendimento com IA.</p></article>
            <article><p className="text-xs font-mono text-slate-400">Experiência anterior</p><h4 className="mt-1 text-lg font-semibold text-white">Desenvolvedor Full Stack Júnior · Sirius Assessoria</h4><p className="mt-2 text-sm leading-relaxed text-slate-300">Desenvolvimento de soluções para provedores de internet, envolvendo APIs, bancos de dados, automação e infraestrutura de aplicações.</p></article>
          </div><a href={linkedin} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-white">Histórico profissional no LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </section>

        <section id="tecnologias" className="scroll-mt-8 border-t border-slate-800 py-16 md:py-20"><h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Tecnologias</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{skills.map(group => <div key={group.title} className="rounded-xl border border-slate-800 bg-slate-900/45 p-5"><h3 className="mb-4 font-semibold text-white">{group.title}</h3><ul className="space-y-2.5 text-sm text-slate-300">{group.items.map(tech => <li key={tech} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />{tech}</li>)}</ul></div>)}</div></section>

        <section id="contato" className="scroll-mt-8 mb-12 rounded-2xl border border-slate-700 bg-slate-900/70 p-8 text-center md:p-14"><h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Vamos conversar?</h2><p className="mx-auto mt-4 max-w-lg text-slate-300">Estou aberto a oportunidades em desenvolvimento backend e a desafios que envolvam DevOps e IA aplicada.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><a href={email} className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-200"><Mail size={18} aria-hidden="true" /> Enviar e-mail</a><a href={linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 font-medium text-white hover:border-cyan-400"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a><a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 font-medium text-white hover:border-cyan-400"><Github size={18} aria-hidden="true" /> GitHub</a></div></section>
      </main>
      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-400">Lucas Emanoel · Feito com Next.js e TypeScript</footer>
    </div>
  );
}
