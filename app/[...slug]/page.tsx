import Link from "next/link";

const WA =
  "https://wa.me/5511900000000?text=Ol%C3%A1%2C%20Monique!%20Conheci%20o%20Monis%20Pelo%20Mundo%20e%20gostaria%20de%20conversar%20sobre%20um%20roteiro%20personalizado.";

type PageData = {
  title: string;
  sub: string;
  image: string;
  intro: string;
};

const pages: Record<string, PageData> = {
  destinos: {
    title: "Destinos",
    sub: "Lugares que despertam alguma coisa em você.",
    image:
      "https://images.unsplash.com/photo-1692903438784-6c5415a2d217?auto=format&fit=crop&w=2200&q=88",
    intro:
      "Do primeiro desejo ao último detalhe, descubra possibilidades para a sua próxima história.",
  },
  "destinos/orlando": {
    title: "Orlando",
    sub: "A magia muda quando a viagem tem a medida da sua família.",
    image:
      "https://images.unsplash.com/photo-1650623598066-235c97af15c7?auto=format&fit=crop&w=2200&q=88",
    intro:
      "Parques, descobertas e pausas bem planejadas. Orlando pode ser exatamente do jeito que sua família precisa.",
  },
  "destinos/chile": {
    title: "Chile",
    sub: "Entre a cidade, a cordilheira e a primeira neve.",
    image:
      "https://images.unsplash.com/photo-1673526002708-385ae7efe1f5?auto=format&fit=crop&w=2200&q=88",
    intro:
      "Uma viagem de contrastes, sabores e paisagens que parecem maiores quando vividas sem pressa.",
  },
  "destinos/caribe": {
    title: "Caribe",
    sub: "Dias medidos pelo movimento do mar.",
    image:
      "https://images.unsplash.com/photo-1692903438784-6c5415a2d217?auto=format&fit=crop&w=2200&q=88",
    intro:
      "Resorts, ilhas e águas transparentes escolhidos de acordo com o seu jeito de descansar.",
  },
  "destinos/nordeste": {
    title: "Nordeste",
    sub: "O extraordinário mora mais perto do que parece.",
    image:
      "https://images.unsplash.com/photo-1602587557627-1281a7b5a9a2?auto=format&fit=crop&w=2200&q=88",
    intro:
      "Dunas, lagoas, sabores e um litoral generoso para viver no seu próprio ritmo.",
  },
  experiencias: {
    title: "Como você quer se sentir?",
    sub: "Às vezes, o destino aparece depois da sensação.",
    image:
      "https://images.unsplash.com/photo-1528913010160-240d3500c209?auto=format&fit=crop&w=2200&q=88",
    intro:
      "Pés na areia. Neve pela primeira vez. A magia pelos olhos das crianças. Comece por aquilo que você quer viver.",
  },
  "roteiros-personalizados": {
    title: "Só seu.",
    sub: "Uma viagem não precisa caber em um pacote pronto.",
    image:
      "https://images.unsplash.com/photo-1666196385049-1defd0829081?auto=format&fit=crop&w=2200&q=88",
    intro:
      "Você traz a vontade. Monique escuta, pesquisa e desenha um caminho com a sua medida.",
  },
  conteudos: {
    title: "Inspirações",
    sub: "Histórias, ideias e pequenos começos.",
    image:
      "https://images.unsplash.com/photo-1596423668364-cba6be3331a5?auto=format&fit=crop&w=2200&q=88",
    intro:
      "Conteúdos para transformar dúvidas em possibilidades e vontade em uma conversa.",
  },
  sobre: {
    title: "Monique",
    sub: "Uma pessoa real por trás de cada viagem.",
    image:
      "https://images.unsplash.com/photo-1605723517503-3cadb5818a0c?auto=format&fit=crop&w=2200&q=88",
    intro:
      "Com aproximadamente 16 anos no turismo, Monique Ricci Venezian acredita que uma grande viagem começa quando alguém realmente escuta.",
  },
};

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  const key = slug.join("/");

  const fallback: PageData = /orlando/.test(key)
    ? pages["destinos/orlando"]
    : /neve/.test(key)
      ? {
          title: "Neve",
          sub: "A primeira vez fica para sempre.",
          image:
            "https://images.unsplash.com/photo-1596423668364-cba6be3331a5?auto=format&fit=crop&w=2200&q=88",
          intro:
            "Inverno, montanhas e a emoção de descobrir uma paisagem completamente nova.",
        }
      : pages.experiencias;

  const page = pages[key] || fallback;

  return (
    <main className="internal">
      <header className="internal-nav">
        <Link href="/" className="brand">
          <strong>MONIS</strong>
          <span>PELO MUNDO</span>
        </Link>
        <Link href="/">Início</Link>
        <a href={WA} target="_blank">
          Planejar viagem
        </a>
      </header>

      <section
        className="internal-hero"
        style={{
          backgroundImage: `linear-gradient(0deg,rgba(7,30,32,.72),rgba(7,30,32,.1)),url(${page.image})`,
        }}
      >
        <div>
          <span>MONIS PELO MUNDO · CURADORIA PESSOAL</span>
          <h1>{page.title}</h1>
          <p>{page.sub}</p>
        </div>
      </section>

      <section className="internal-intro">
        <span>DESCUBRA · INSPIRE-SE · CONVERSE</span>
        <h2>{page.intro}</h2>
        <p>
          O roteiro certo não é o que inclui tudo. É o que combina com o seu
          momento, o seu ritmo e as pessoas que vão com você.
        </p>
      </section>

      <section className="internal-panels">
        <article>
          <span>01</span>
          <h3>Experiências</h3>
          <p>Escolhas que transformam o destino em memória.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Planejamento</h3>
          <p>Detalhes pensados antes de você embarcar.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Seu ritmo</h3>
          <p>Espaço para viver, descobrir e respirar.</p>
        </article>
      </section>

      <section className="internal-cta">
        <span>A SUA VIAGEM COMEÇA AQUI</span>
        <h2>
          Vamos desenhar
          <br />
          <em>essa experiência?</em>
        </h2>
        <a className="button light" href={WA} target="_blank">
          Conversar com a Monique ↗
        </a>
      </section>
    </main>
  );
}
