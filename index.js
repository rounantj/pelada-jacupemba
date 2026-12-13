const TOKEN = "9264523761:AAENvvazelRg5DsWkEBIWPo_T1f3r8AInnU";
const CHAT = "8644496275";
const COMANDO = /^\/(ligar|desligar|auto|status|health|sistema [01]|horario ([01]?\d|2[0-3]) ([0-5]?\d) ([01]?\d|2[0-3]) ([0-5]?\d)|ciclo \d+(\.\d+)? \d+(\.\d+)?)$/;

const HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Viveiro</title>
  <style>
    :root {
      --papel: #f3efe6;
      --tinta: #1c2822;
      --folha: #fffdf8;
      --linha: #e3d9c8;
      --verde: #1f6b45;
      --verde-fundo: #e5f2ea;
      --barro: #8d3a2f;
      --barro-fundo: #f8e8e4;
      --mudo: #5e6a62;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Iowan Old Style", Palatino, "Palatino Linotype", Georgia, serif;
      color: var(--tinta);
      background: var(--papel);
    }
    main {
      max-width: 720px;
      margin: 0 auto;
      padding: 28px 18px 48px;
    }
    h1 {
      font-size: 2rem;
      font-weight: 600;
      margin: 0 0 4px;
    }
    .lede {
      margin: 0 0 22px;
      color: var(--mudo);
      font-family: system-ui, sans-serif;
      font-size: 0.98rem;
    }
    .banner, .card {
      background: var(--folha);
      border: 1px solid var(--linha);
      border-radius: 16px;
      padding: 18px;
      margin-bottom: 14px;
    }
    .banner.aberto {
      background: var(--barro-fundo);
      border-color: #e4c2bb;
    }
    .banner h2, .card h2 {
      margin: 0 0 8px;
      font-size: 0.82rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      font-family: system-ui, sans-serif;
      font-weight: 650;
    }
    .horas {
      display: flex;
      align-items: baseline;
      gap: 14px;
      flex-wrap: wrap;
    }
    .hora {
      font-size: 3rem;
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.03em;
      line-height: 1;
    }
    .ate {
      color: var(--mudo);
      font-family: system-ui, sans-serif;
    }
    .nota {
      margin: 10px 0 0;
      font-family: system-ui, sans-serif;
      color: var(--mudo);
    }
    .ciclo {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .ciclo div {
      background: var(--papel);
      border-radius: 12px;
      padding: 12px;
    }
    .ciclo strong {
      display: block;
      font-size: 1.6rem;
      font-variant-numeric: tabular-nums;
    }
    .ciclo span, .saude span, button, label, input, .aviso {
      font-family: system-ui, sans-serif;
    }
    .saude {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .saude div {
      border-radius: 12px;
      padding: 10px 12px;
      background: var(--papel);
    }
    .saude b { display: block; font-size: 1.05rem; }
    .ok b { color: var(--verde); }
    .falha b { color: var(--barro); }
    .acoes {
      display: grid;
      grid-template-columns: 1fr;
      gap: 8px;
    }
    button {
      border: 0;
      border-radius: 12px;
      padding: 14px 16px;
      font-size: 1rem;
      cursor: pointer;
    }
    button:disabled { opacity: 0.55; cursor: wait; }
    .ligar { background: var(--verde); color: white; }
    .desligar { background: var(--barro); color: white; }
    .auto, .salvar { background: var(--tinta); color: white; }
    .grade {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
    }
    label { display: block; font-size: 0.78rem; color: var(--mudo); margin-bottom: 4px; }
    input {
      width: 100%;
      font-size: 1.1rem;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid var(--linha);
      background: white;
    }
    .aviso { min-height: 1.2em; color: var(--mudo); }
    @media (max-width: 560px) {
      .hora { font-size: 2.4rem; }
      .ciclo, .saude, .grade { grid-template-columns: 1fr 1fr; }
    }
  </style>
</head>
<body>
  <main>
    <h1>Viveiro</h1>
    <p class="lede">A placa recebe estes botões pelo Telegram e devolve o horário, a saúde e o disjuntor na mesma conversa.</p>

    <section class="banner" id="disjuntor">
      <h2>Disjuntor</h2>
      <p id="disjuntor-texto">Lendo a placa…</p>
    </section>

    <section class="card">
      <h2>Horário programado</h2>
      <div class="horas">
        <div class="hora" id="inicio">—</div>
        <div class="ate">até</div>
        <div class="hora" id="fim">—</div>
      </div>
      <p class="nota" id="sistema">Sistema —</p>
    </section>

    <section class="card">
      <h2>Ciclo dentro do horário</h2>
      <div class="ciclo">
        <div><span>Ligada</span><strong id="ciclo-on">—</strong></div>
        <div><span>Desligada</span><strong id="ciclo-off">—</strong></div>
      </div>
    </section>

    <section class="card">
      <h2>Saúde</h2>
      <div class="saude" id="saude">
        <div id="s-wifi"><span>Wi-Fi</span><b>—</b></div>
        <div id="s-hora"><span>Hora</span><b>—</b></div>
        <div id="s-telegram"><span>Telegram</span><b>—</b></div>
        <div id="s-health"><span>Geral</span><b>—</b></div>
      </div>
    </section>

    <section class="card">
      <h2>Manual, fora do horário</h2>
      <div class="acoes">
        <button class="ligar" id="btn-ligar" type="button">Ligar agora</button>
        <button class="desligar" id="btn-desligar" type="button">Desligar agora</button>
        <button class="auto" id="btn-auto" type="button">Voltar ao horário</button>
      </div>
      <p class="aviso" id="aviso"></p>
    </section>

    <section class="card">
      <h2>Mudar o horário</h2>
      <div class="grade">
        <div><label for="hi">Início, hora</label><input id="hi" type="number" min="0" max="23" value="6"></div>
        <div><label for="mi">Início, minuto</label><input id="mi" type="number" min="0" max="59" value="0"></div>
        <div><label for="hf">Fim, hora</label><input id="hf" type="number" min="0" max="23" value="20"></div>
        <div><label for="mf">Fim, minuto</label><input id="mf" type="number" min="0" max="59" value="0"></div>
      </div>
      <p><button class="salvar" id="btn-horario" type="button">Salvar horário</button></p>
      <div class="grade">
        <div><label for="on">Segundos ligada</label><input id="on" type="number" min="1" max="3600" value="30"></div>
        <div><label for="off">Segundos desligada</label><input id="off" type="number" min="1" max="3600" value="60"></div>
      </div>
      <p><button class="salvar" id="btn-ciclo" type="button">Salvar ciclo</button></p>
    </section>
  </main>
  <script>
    const $ = (id) => document.getElementById(id);
    let ocupado = false;
    let formularioLido = false;

    function pill(id, nome, valor, bom) {
      const el = $(id);
      el.className = bom ? "ok" : "falha";
      el.innerHTML = "<span>" + nome + "</span><b>" + valor + "</b>";
    }

    function mostrar(dados) {
      const e = dados.estado || {};
      if (!dados.painel) {
        $("disjuntor").className = "banner";
        $("disjuntor-texto").textContent = dados.texto
          ? "A mensagem fixada ainda não é o painel da placa. Grave o configuration.ino novo no ESP32."
          : "Ainda não há mensagem fixada. Grave o configuration.ino novo no ESP32.";
        return;
      }
      const aberto = e.breaker === "aberto";
      $("disjuntor").className = "banner" + (aberto ? " aberto" : "");
      const motivos = {
        sem_wifi: "Sem Wi-Fi. A bomba fica desligada até a rede voltar.",
        sem_hora: "Sem hora. A bomba fica desligada até o relógio sincronizar.",
        sem_telegram: "Sem resposta do Telegram. A bomba fica desligada.",
        ok: "Fechado. A bomba segue o horário, ou o manual se você pediu."
      };
      $("disjuntor-texto").textContent = aberto
        ? "Aberto. " + (motivos[e.motivo] || "Padrão offline: bomba desligada.")
        : motivos.ok;
      $("inicio").textContent = e.inicio || "—";
      $("fim").textContent = e.fim || "—";
      const sistemaLigado = e.master === "on";
      $("sistema").textContent = sistemaLigado
        ? "Sistema ligado. Fora desse intervalo a bomba fica desligada."
        : "Sistema desligado. O horário está salvo, mas a bomba não roda.";
      $("ciclo-on").textContent = e.ciclo_on ? e.ciclo_on + " s" : "—";
      $("ciclo-off").textContent = e.ciclo_off ? e.ciclo_off + " s" : "—";
      pill("s-wifi", "Wi-Fi", e.wifi === "ok" ? "ok" : "offline", e.wifi === "ok");
      pill("s-hora", "Hora", e.hora && e.hora !== "sem_hora" ? e.hora : "sem hora", e.hora && e.hora !== "sem_hora");
      pill("s-telegram", "Telegram", e.telegram === "ok" ? "ok" : "falha", e.telegram === "ok");
      pill("s-health", "Geral", e.health === "ok" ? "ok" : "falha", e.health === "ok");
      if (e.aviso) $("aviso").textContent = e.aviso;
      if (!formularioLido) {
        if (e.inicio && e.inicio.includes(":")) {
          const [h, m] = e.inicio.split(":");
          $("hi").value = String(Number(h));
          $("mi").value = String(Number(m));
        }
        if (e.fim && e.fim.includes(":")) {
          const [h, m] = e.fim.split(":");
          $("hf").value = String(Number(h));
          $("mf").value = String(Number(m));
        }
        if (e.ciclo_on) $("on").value = e.ciclo_on;
        if (e.ciclo_off) $("off").value = e.ciclo_off;
        formularioLido = true;
      }
    }

    async function ler() {
      try {
        const resposta = await fetch("/api/estado");
        const dados = await resposta.json();
        if (!resposta.ok) throw new Error(dados.erro || "falha ao ler");
        mostrar(dados);
      } catch (erro) {
        $("disjuntor-texto").textContent = "Não consegui ler o Telegram. " + erro.message;
      }
    }

    async function mandar(texto) {
      if (ocupado) return;
      ocupado = true;
      document.querySelectorAll("button").forEach((b) => b.disabled = true);
      $("aviso").textContent = "Enviando para a placa pelo Telegram…";
      try {
        const resposta = await fetch("/api/comando", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({texto})
        });
        const dados = await resposta.json();
        if (!resposta.ok) throw new Error(dados.erro || "comando recusado");
        $("aviso").textContent = "Comando fixado no Telegram. A placa responde em alguns segundos.";
      } catch (erro) {
        $("aviso").textContent = erro.message;
      } finally {
        ocupado = false;
        document.querySelectorAll("button").forEach((b) => b.disabled = false);
        ler();
      }
    }

    $("btn-ligar").onclick = () => mandar("/ligar");
    $("btn-desligar").onclick = () => mandar("/desligar");
    $("btn-auto").onclick = () => mandar("/auto");
    $("btn-horario").onclick = () => {
      const n = (id) => Number($(id).value);
      mandar("/horario " + n("hi") + " " + n("mi") + " " + n("hf") + " " + n("mf"));
    };
    $("btn-ciclo").onclick = () => {
      const ligado = Number($("on").value);
      const desligado = Number($("off").value);
      const minutos = (desligado / 60).toFixed(2).replace(/\\.?0+$/, "");
      mandar("/ciclo " + ligado + " " + minutos);
    };

    ler();
    setInterval(ler, 4000);
  </script>
</body>
</html>
`;

function semSegredo(mensagem) {
  return String(mensagem).split(TOKEN).join("***");
}

function json(codigo, corpo) {
  return new Response(JSON.stringify(corpo), {
    status: codigo,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

async function telegram(method, payload) {
  let resposta;
  try {
    resposta = await fetch("https://api.telegram.org/bot" + TOKEN + "/" + method, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (erro) {
    throw new Error(semSegredo("Sem rede até o Telegram: " + erro.message));
  }
  const texto = await resposta.text();
  let dados = {};
  try {
    dados = JSON.parse(texto);
  } catch (erro) {
    dados = {};
  }
  if (!resposta.ok || !dados.ok) {
    throw new Error(semSegredo(dados.description || texto.slice(0, 240) || "falha no Telegram"));
  }
  return dados;
}

async function lerFixada() {
  const dados = await telegram("getChat", { chat_id: CHAT });
  const fixada = (dados.result || {}).pinned_message || {};
  const texto = fixada.text || "";
  const estado = {};
  if (texto.startsWith("PAINEL")) {
    for (const linha of texto.split("\n").slice(1)) {
      const corte = linha.indexOf("=");
      if (corte > 0) estado[linha.slice(0, corte).trim()] = linha.slice(corte + 1).trim();
    }
  }
  return { texto, painel: Object.keys(estado).length > 0, estado };
}

async function enviarComando(texto) {
  if (!COMANDO.test(texto)) throw new Error("Comando não permitido");
  const enviado = await telegram("sendMessage", {
    chat_id: CHAT,
    text: texto,
    disable_notification: true,
  });
  await telegram("pinChatMessage", {
    chat_id: CHAT,
    message_id: enviado.result.message_id,
    disable_notification: true,
  });
}

export async function handle(request) {
  const path = new URL(request.url).pathname;
  if (request.method === "OPTIONS") return json(204, {});
  if (request.method === "GET" && path === "/api/estado") {
    try {
      return json(200, await lerFixada());
    } catch (erro) {
      return json(502, { erro: semSegredo(erro.message) });
    }
  }
  if (request.method === "POST" && path === "/api/comando") {
    const bruto = await request.text();
    if (bruto.length > 400) return json(400, { erro: "pedido grande demais" });
    try {
      const pedido = JSON.parse(bruto || "{}");
      await enviarComando(String(pedido.texto || "").trim());
      return json(200, { ok: true });
    } catch (erro) {
      return json(400, { erro: semSegredo(erro.message) });
    }
  }
  if (request.method === "GET" && (path === "/" || path === "/index.html")) {
    return new Response(HTML, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }
  return json(404, { erro: "não encontrado" });
}

export default { fetch: handle };

const noNode = typeof process !== "undefined" && process.versions && process.versions.node && typeof caches === "undefined";
const direto = noNode && process.argv[1] && process.argv[1].endsWith("index.js");
if (direto) {
  const { createServer } = await import("node:http");
  const servidor = createServer(async (req, res) => {
    const pedacos = [];
    for await (const pedaco of req) pedacos.push(pedaco);
    const corpo = Buffer.concat(pedacos);
    const comCorpo = req.method !== "GET" && req.method !== "HEAD";
    const pedido = new Request("http://127.0.0.1:8787" + req.url, {
      method: req.method,
      headers: req.headers["content-type"] ? { "Content-Type": req.headers["content-type"] } : {},
      body: comCorpo ? corpo : undefined,
    });
    const resposta = await handle(pedido);
    const buf = Buffer.from(await resposta.arrayBuffer());
    res.writeHead(resposta.status, {
      "Content-Type": resposta.headers.get("Content-Type") || "application/json",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
    });
    res.end(buf);
  });
  servidor.listen(8787, "127.0.0.1", () => {
    console.log("Painel em http://127.0.0.1:8787");
  });
}
