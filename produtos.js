<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LigSoft — Utilitários Rápidos e Nativos para Windows</title>
  <style>
    :root {
      --bg: #0b1120;
      --card: #131c31;
      --border: #243252;
      --primary: #1d74f5;
      --primary-hover: #155cc7;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --accent: #22c55e;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', system-ui, sans-serif; }
    body { background: var(--bg); color: var(--text); line-height: 1.6; }
    header {
      background: linear-gradient(135deg, #0f172a 0%, #172554 100%);
      border-bottom: 1px solid var(--border);
      padding: 44px 20px;
      text-align: center;
    }
    header h1 { font-size: 2.25rem; margin-bottom: 10px; }
    header p { color: var(--muted); max-width: 640px; margin: 0 auto; font-size: 1.05rem; }
    .container { max-width: 1040px; margin: 0 auto; padding: 36px 20px; }
    .ad-slot {
      background: rgba(255,255,255,0.03);
      border: 1px dashed var(--border);
      border-radius: 10px;
      padding: 14px;
      text-align: center;
      color: var(--muted);
      font-size: 0.85rem;
      margin-bottom: 32px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 24px;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 26px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.2s, border-color 0.2s;
    }
    .card:hover { transform: translateY(-3px); border-color: var(--primary); }
    .card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .sigla {
      background: #1e3a8a;
      color: #93c5fd;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 0.85rem;
    }
    .tag {
      background: rgba(34, 197, 94, 0.15);
      color: var(--accent);
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .card h2 { font-size: 1.35rem; margin-bottom: 8px; }
    .card p { color: var(--muted); font-size: 0.95rem; margin-bottom: 16px; }
    .card ul { list-style: none; margin-bottom: 22px; }
    .card ul li { font-size: 0.9rem; color: #cbd5e1; margin-bottom: 6px; padding-left: 18px; position: relative; }
    .card ul li::before { content: "✓"; color: var(--accent); position: absolute; left: 0; font-weight: bold; }
    .meta { font-size: 0.82rem; color: var(--muted); margin-bottom: 12px; }
    .btn {
      display: block;
      width: 100%;
      text-align: center;
      background: var(--primary);
      color: #fff;
      text-decoration: none;
      font-weight: 600;
      padding: 12px 16px;
      border-radius: 8px;
      transition: background 0.2s;
      cursor: pointer;
      border: none;
      font-size: 0.95rem;
    }
    .btn:hover { background: var(--primary-hover); }
    .support-box {
      margin-top: 44px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 26px;
      text-align: center;
    }
    .support-box h3 { margin-bottom: 8px; }
    .support-box p { color: var(--muted); max-width: 600px; margin: 0 auto 16px; font-size: 0.95rem; }
    .pix-row { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; align-items: center; }
    .pix-pill {
      background: #0f172a;
      border: 1px solid var(--border);
      padding: 9px 18px;
      border-radius: 8px;
      font-family: monospace;
      color: #38bdf8;
      font-size: 0.95rem;
    }
    .btn-pix {
      background: #0ea5e9;
      color: #0b1120;
      font-weight: 700;
      padding: 10px 16px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      transition: background 0.2s;
    }
    .btn-pix:hover { background: #38bdf8; }
    footer {
      text-align: center;
      padding: 28px 20px;
      color: var(--muted);
      font-size: 0.85rem;
      border-top: 1px solid var(--border);
      margin-top: 40px;
    }
  </style>
</head>
<body>
  <header>
    <svg viewBox="0 0 460 115" width="380" height="95" style="margin-bottom: 10px;">
      <defs>
        <linearGradient id="azulTexto" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#60a5fa" />
          <stop offset="50%" stop-color="#1d74f5" />
          <stop offset="100%" stop-color="#06b6d4" />
        </linearGradient>
        <linearGradient id="raioGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="50%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="#0ea5e9" />
        </linearGradient>
        <filter id="brilho" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <text x="52" y="82" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-style="italic" font-size="74" letter-spacing="-1" fill="url(#azulTexto)">LigSoft</text>
      <polygon points="25,70 225,50 212,64 435,46 235,72 248,58" fill="#0f172a" opacity="0.9" />
      <polygon points="22,69 228,47 214,62 438,44 232,74 246,59" fill="url(#raioGrad)" filter="url(#brilho)" />
    </svg>
    <h1>Utilitários Rápidos e Nativos para Windows</h1>
    <p>Ferramentas leves desenvolvidas em Rust, sem instalações pesadas ou lentidão. Feitas para resolver problemas reais do dia a dia com segurança.</p>
  </header>

  <main class="container">
    <!-- Espaço reservado para divulgação futura (para ativar, remova os sinais de comentário)
    <div class="ad-slot">
      Espaço reservado para divulgação / parceiros LigSoft
    </div>
    -->

    <div class="grid" id="lista-produtos"></div>

    <section class="support-box">
      <h3>Apoie o desenvolvimento independente</h3>
      <p>Os utilitários gratuitos da LigSoft são mantidos de forma independente. Se alguma ferramenta economizou seu tempo, considere apoiar novas atualizações:</p>
      <div class="pix-row">
        <span class="pix-pill" id="chave-pix">dirceu.fornielle@hotmail.com</span>
        <button class="btn-pix" id="btn-copiar-pix" onclick="copiarPix()">Copiar Chave Pix</button>
      </div>
    </section>
  </main>

  <footer>
    &copy; 2026 LigSoft Software &bull; Desenvolvido para Windows 10 / 11
  </footer>

  <script src="produtos.js"></script>
  <script>
    const container = document.getElementById("lista-produtos");
    PRODUTOS_LIGSOFT.forEach(p => {
      if (!p.disponivel) return;
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div>
          <div class="card-top">
            <span class="sigla">${p.sigla}</span>
            <span class="tag">${p.status}</span>
          </div>
          <h2>${p.nome}</h2>
          <p>${p.descricao}</p>
          <ul>${p.destaques.map(d => `<li>${d}</li>`).join("")}</ul>
        </div>
        <div>
          <div class="meta">Versão: ${p.versao} &bull; Tamanho: ${p.tamanho}</div>
          <a class="btn" href="${p.arquivoDownload}" download>
            Baixar Instalador Windows
          </a>
        </div>
      `;
      container.appendChild(card);
    });

    function copiarPix() {
      const chave = document.getElementById("chave-pix").innerText.trim();
      const botao = document.getElementById("btn-copiar-pix");
      navigator.clipboard.writeText(chave).then(() => {
        botao.innerText = "Chave Copiada!";
        botao.style.background = "#22c55e";
        setTimeout(() => {
          botao.innerText = "Copiar Chave Pix";
          botao.style.background = "#0ea5e9";
        }, 2500);
      });
    }
  </script>
</body>
</html>
