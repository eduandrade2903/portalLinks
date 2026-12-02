// --- CONFIGURAÇÃO DO CLIMA (Altere aqui se precisar mudar a cidade) ---
const CLIMA_CONFIG = {
    apiKey: "3f127a816a1b44faa3b182615263011",
    local: "-25.42792681100482, -49.27578796349368",
    cidadeExibida: "Curitiba",
    horasExibidas: 5 // Quantas próximas horas mostrar ao lado
};

const links = [
    // --- SISTEMAS INTERNOS (BLOCO SUPERIOR - 3 POR LINHA) ---
    {
        interno: true,
        titulo: "Controle Interno",
        descricao: "Recepção, fichas, estoque e controle patrimonial",
        url: "http://10.1.1.186:8083",
        cor: "#2563eb",
        corBg: "#dbeafe",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`
    },
    {
        interno: true,
        titulo: "Controle de Processos",
        descricao: "Tramitação e gestão de fluxos internos",
        url: "http://10.1.1.186:8081",
        cor: "#059669",
        corBg: "#d1fae5",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="6" height="6" rx="1"></rect><rect x="15" y="3" width="6" height="6" rx="1"></rect><rect x="9" y="15" width="6" height="6" rx="1"></rect><path d="M6 9v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9"></path><path d="M12 13v2"></path></svg>`
    },
    {
        interno: true,
        titulo: "Lista de Ramais & E-mails",
        descricao: "Catálogo de telefones e contatos por setor",
        url: "http://10.1.1.186:3001",
        cor: "#ea580c",
        corBg: "#ffedd5",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`
    },
    {
        interno: true,
        titulo: "Consulta de Pagamentos",
        descricao: "Conferência de repasses a funcionários externos",
        url: "http://10.1.1.186:8080",
        cor: "#7c3aed",
        corBg: "#ede9fe",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`
    },
    {
        interno: true,
        titulo: "iLovePDF (LOCAL)",
        descricao: "Unir, dividir, comprimir e converter arquivos PDF",
        url: "http://10.1.1.186:8082",
        cor: "#dc2626",
        corBg: "#fee2e2",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`
    },
    {
        interno: true,
        titulo: "Envio de Documentos",
        descricao: "Holerites, rescisões, férias e informes",
        url: "https://crhdigital.com.br/",
        cor: "#e11d48",
        corBg: "#ffe4e6",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>`
    },

    // --- ATALHOS CIRCULARES (ORDEM SOLICITADA) ---
    {
        titulo: "Google",
        url: "https://www.google.com/",
        dominio: "google.com",
        sigla: "G",
        cor: "#4285f4"
    },
    {
        titulo: "Google Maps",
        url: "https://www.google.com/maps/",
        dominio: "maps.google.com",
        sigla: "MAP",
        cor: "#ea4335"
    },
    {
        titulo: "Google Gemini",
        url: "https://gemini.google.com/",
        dominio: "gemini.google.com",
        sigla: "AI",
        cor: "#4f46e5"
    },
    {
        titulo: "WhatsApp Web",
        url: "https://web.whatsapp.com/",
        dominio: "whatsapp.com",
        sigla: "WPP",
        cor: "#22c55e"
    },
    {
        titulo: "Canva",
        url: "https://www.canva.com/",
        dominio: "canva.com",
        sigla: "CNV",
        cor: "#06b6d4"
    },
    {
        titulo: "Parabéns.com",
        url: "https://www.parabens.com.br/",
        dominio: "parabens.com.br",
        sigla: "PB",
        cor: "#e11d48"
    },
    {
        titulo: "IOB Ponto",
        url: "https://ponto.iob.com.br/login",
        dominio: "iob.com.br",
        sigla: "IOB",
        cor: "#dc2626"
    },
    {
        titulo: "Secullum Ponto",
        url: "https://autenticador.secullum.com.br/Authorization?response_type=code&client_id=3001&redirect_uri=https://pontoweb.secullum.com.br/Auth",
        dominio: "secullum.com.br",
        sigla: "SEC",
        cor: "#2563eb"
    },

    // --- RESTANTE DOS PORTAIS ---
    {
        titulo: "e-CAC Receita",
        url: "https://cav.receita.fazenda.gov.br/autenticacao/login",
        dominio: "receita.fazenda.gov.br",
        sigla: "RFB",
        cor: "#1d4ed8"
    },
    {
        titulo: "WebSOC",
        url: "https://sistema.soc.com.br/WebSoc/",
        dominio: "soc.com.br",
        sigla: "SOC",
        cor: "#0284c7"
    },
    {
        titulo: "Calculadora de Horas",
        url: "https://sonodaponto.com.br/app/calculadoradehoras",
        dominio: "sonodaponto.com.br",
        sigla: "HOR",
        cor: "#0d9488"
    },
    {
        titulo: "Pluxee",
        url: "https://www.pluxee.com.br/login/",
        dominio: "pluxee.com.br",
        sigla: "PLX",
        cor: "#059669"
    },
    {
        titulo: "Escola Digital PR",
        url: "https://aluno.escoladigital.pr.gov.br/",
        dominio: "escoladigital.pr.gov.br",
        sigla: "EDU",
        cor: "#2563eb"
    },
    {
        titulo: "NFS-e Nacional",
        url: "https://www.nfse.gov.br/EmissorNacional/Login?ReturnUrl=%2femissornacional",
        cor: "#15803d",
        sigla: "NFS-e",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M9 15l2 2 4-4"></path></svg>`
    },
    {
        titulo: "CRM-PR",
        url: "https://crmpr.org.br/",
        cor: "#047857",
        sigla: "CRM",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>`
    },
    {
        titulo: "CRM-SP",
        url: "https://crmvirtual.cfm.org.br/SP",
        cor: "#0f766e",
        sigla: "CRM-SP",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>`
    },
    {
        titulo: "EBS Boletim",
        url: "http://www.ebs.com.br/treinamento/cursos/ferias/co/ferias_normais_exemplo2.html",
        cor: "#16a34a",
        sigla: "EBS",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`
    },
    {
        titulo: "Consulta Escolas PR",
        url: "https://www.consultaescolas.pr.gov.br/consultaescolas/pages/templates/initial2.xhtml?windowId=459",
        cor: "#1d4ed8",
        sigla: "SEED",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`
    },
    {
        titulo: "Terceiros PR",
        url: "https://terceiros.pr.gov.br/login",
        cor: "#0369a1",
        sigla: "PR",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`
    },
    {
        interno: true,
        acaoModal: true, // Abre o formulário em vez de redirecionar
        titulo: "Abrir Chamado TI",
        descricao: "Suporte técnico direto via WhatsApp da TI",
        url: "#chamado-ti",
        cor: "#16a34a",
        corBg: "#dcfce7",
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`
    },
];

const internalGrid = document.getElementById("internal-grid");
const shortcutsGrid = document.getElementById("shortcuts-grid");
const bgParallax = document.getElementById("bg-parallax");
const weatherWidget = document.getElementById("weather-widget");
const clockTimeEl = document.getElementById("clock-time");
const clockDateEl = document.getElementById("clock-date");

// --- RELÓGIO EM TEMPO REAL ---
function atualizarRelogio() {
    const agora = new Date();

    const horaFormatada = agora.toLocaleTimeString("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    const dataFormatada = agora.toLocaleDateString("pt-BR", {
        timeZone: "America/Sao_Paulo",
        weekday: "long",
        day: "2-digit",
        month: "short"
    });

    clockTimeEl.textContent = horaFormatada;
    clockDateEl.textContent = dataFormatada;
}

// --- LÓGICA DO CLIMA ---
function interpretarCodigoOpenMeteo(code, isDay = 1) {
    if (code === 0) return { icone: isDay ? "☀️" : "🌙", texto: "Céu limpo" };
    if (code === 1) return { icone: isDay ? "🌤️" : "🌙", texto: "Predom. limpo" };
    if (code === 2) return { icone: "⛅", texto: "Parcial. nublado" };
    if (code === 3) return { icone: "☁️", texto: "Nublado" };
    if (code === 45 || code === 48) return { icone: "🌫️", texto: "Neblina" };
    if ([51, 53, 55, 56, 57].includes(code)) return { icone: "🌦️", texto: "Garoa" };
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { icone: "🌧️", texto: "Chuva" };
    if ([95, 96, 99].includes(code)) return { icone: "⛈️", texto: "Trovoadas" };
    return { icone: "🌡️", texto: "Clima local" };
}

async function carregarClima() {
    const temChaveWeatherApi = CLIMA_CONFIG.apiKey && CLIMA_CONFIG.apiKey !== "COLE_SUA_CHAVE_AQUI";

    try {
        if (temChaveWeatherApi) {
            const url = `https://api.weatherapi.com/v1/forecast.json?key=${CLIMA_CONFIG.apiKey}&q=${encodeURIComponent(CLIMA_CONFIG.local)}&days=2&lang=pt`;
            const resposta = await fetch(url);
            if (!resposta.ok) throw new Error("Falha WeatherAPI");
            const dados = await resposta.json();

            const tempAtual = Math.round(dados.current.temp_c);
            const condicaoTexto = dados.current.condition.text;
            const iconeAtualUrl = "https:" + dados.current.condition.icon;

            const todasHoras = [
                ...dados.forecast.forecastday[0].hour,
                ...dados.forecast.forecastday[1].hour
            ];

            const agoraEpoch = Math.floor(Date.now() / 1000);
            let indiceInicio = todasHoras.findIndex(h => h.time_epoch > agoraEpoch);
            if (indiceInicio === -1) indiceInicio = 0;

            let horasHtml = "";
            for (let i = indiceInicio; i < indiceInicio + CLIMA_CONFIG.horasExibidas; i++) {
                const item = todasHoras[i];
                if (!item) break;

                const horaStr = item.time.split(" ")[1].slice(0, 2) + "h";
                const tempHora = Math.round(item.temp_c);
                const iconeHoraUrl = "https:" + item.condition.icon;

                horasHtml += `
                    <div class="hour-item" title="${item.condition.text}">
                        <span class="hour-time">${horaStr}</span>
                        <img src="${iconeHoraUrl}" alt="${item.condition.text}" width="26" height="26">
                        <span class="hour-temp">${tempHora}°</span>
                    </div>
                `;
            }

            weatherWidget.innerHTML = `
                <div class="weather-current">
                    <img src="${iconeAtualUrl}" alt="${condicaoTexto}" width="44" height="44">
                    <div class="weather-temp-group">
                        <span class="weather-temp">${tempAtual}°C</span>
                        <span class="weather-meta">${CLIMA_CONFIG.cidadeExibida} · ${condicaoTexto}</span>
                    </div>
                </div>
                <div class="weather-hourly">
                    ${horasHtml}
                </div>
            `;
        } else {
            // Reserva automática via Open-Meteo (modelo europeu ECMWF) caso a chave da WeatherAPI ainda não tenha sido inserida
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${CLIMA_CONFIG.latitude}&longitude=${CLIMA_CONFIG.longitude}&current=temperature_2m,weather_code,is_day&hourly=temperature_2m,weather_code,is_day&models=ecmwf_ifs025&timezone=America%2FSao_Paulo&forecast_days=2`;
            const resposta = await fetch(url);
            if (!resposta.ok) throw new Error("Falha Open-Meteo");
            const dados = await resposta.json();

            const tempAtual = Math.round(dados.current.temperature_2m);
            const infoAtual = interpretarCodigoOpenMeteo(dados.current.weather_code, dados.current.is_day);

            const agora = new Date();
            let indiceInicio = dados.hourly.time.findIndex(t => new Date(t) > agora);
            if (indiceInicio === -1) indiceInicio = 0;

            let horasHtml = "";
            for (let i = indiceInicio; i < indiceInicio + CLIMA_CONFIG.horasExibidas; i++) {
                if (!dados.hourly.time[i]) break;
                const horaStr = dados.hourly.time[i].split("T")[1].slice(0, 2) + "h";
                const tempHora = Math.round(dados.hourly.temperature_2m[i]);
                const infoHora = interpretarCodigoOpenMeteo(dados.hourly.weather_code[i], dados.hourly.is_day[i]);

                horasHtml += `
                    <div class="hour-item" title="${infoHora.texto}">
                        <span class="hour-time">${horaStr}</span>
                        <span class="hour-icon">${infoHora.icone}</span>
                        <span class="hour-temp">${tempHora}°</span>
                    </div>
                `;
            }

            weatherWidget.innerHTML = `
                <div class="weather-current">
                    <span class="weather-main-icon">${infoAtual.icone}</span>
                    <div class="weather-temp-group">
                        <span class="weather-temp">${tempAtual}°C</span>
                        <span class="weather-meta">${CLIMA_CONFIG.cidadeExibida} · ${infoAtual.texto}</span>
                    </div>
                </div>
                <div class="weather-hourly">
                    ${horasHtml}
                </div>
            `;
        }
    } catch (erro) {
        weatherWidget.innerHTML = `<div class="weather-loading">Clima indisponível no momento</div>`;
    }
}

// --- RENDERIZAÇÃO DOS CARDS E ATALHOS ---
function criarFallback(item) {
    const conteudo = item.iconeSvg || item.sigla || item.titulo.substring(0, 3).toUpperCase();
    return `<div class="fallback-icon">${conteudo}</div>`;
}

function renderizarPortal(lista) {
    internalGrid.innerHTML = "";
    shortcutsGrid.innerHTML = "";

    lista.forEach(item => {
        const el = document.createElement("a");

        if (item.acaoModal) {
            el.addEventListener("click", (e) => {
                e.preventDefault();
                abrirModalChamado();
            });
        }

        el.href = item.url;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.style.setProperty("--accent", item.cor || "#2563eb");

        if (item.interno) {
            el.className = "internal-card";
            el.style.setProperty("--accent-bg", item.corBg || "#dbeafe");

            el.innerHTML = `
                <div class="internal-icon">${item.iconeSvg}</div>
                <div class="internal-info">
                    <span class="internal-title">${item.titulo}</span>
                    <span class="internal-desc">${item.descricao || ""}</span>
                </div>
            `;

            internalGrid.appendChild(el);
        } else {
            el.className = "shortcut-item";

            const circle = document.createElement("div");
            circle.className = "circle-btn";

            if (item.imagem) {
                const img = document.createElement("img");
                img.src = item.imagem;
                img.alt = item.titulo;
                img.onerror = () => { circle.innerHTML = criarFallback(item); };
                circle.appendChild(img);
            } else if (item.iconeSvg || !item.dominio) {
                circle.innerHTML = criarFallback(item);
            } else {
                const img = document.createElement("img");
                img.src = `https://www.google.com/s2/favicons?domain=${item.dominio}&sz=128`;
                img.alt = item.titulo;
                img.loading = "lazy";

                img.onload = () => {
                    if (img.naturalWidth <= 16) {
                        circle.innerHTML = criarFallback(item);
                    }
                };
                img.onerror = () => {
                    circle.innerHTML = criarFallback(item);
                };

                circle.appendChild(img);
            }

            const title = document.createElement("span");
            title.className = "shortcut-title";
            title.textContent = item.titulo;

            el.appendChild(circle);
            el.appendChild(title);
            shortcutsGrid.appendChild(el);
        }
    });
}

// Efeito parallax suave no fundo
window.addEventListener("scroll", () => {
    const offset = window.scrollY * 0.25;
    bgParallax.style.transform = `translateY(-${offset}px)`;
}, { passive: true });

// --- CONFIGURAÇÃO DO WAHA (CHAMADOS TI) ---
const WAHA_CONFIG = {
    sessao: "default", // Sessão conectada ao celular oficial da TI
    // Adicione todos os números pessoais da equipe de suporte no formato 55 + DDD + número + @c.us
    destinatariosSuporte: [
        // "554188796712@c.us",
        // "554184843996@c.us",
        "554184303124@c.us",
        //"554189038812@c.us"
    ]
};

const modalChamado = document.getElementById("modal-chamado");
const formChamado = document.getElementById("form-chamado");
const feedbackChamado = document.getElementById("chamado-feedback");
const btnEnviarChamado = document.getElementById("btn-enviar-chamado");
const inputAnexo = document.getElementById("chamado-anexo");
const previewWrapper = document.getElementById("preview-wrapper");
const previewImg = document.getElementById("preview-img");
const btnRemoverAnexo = document.getElementById("btn-remover-anexo");

function abrirModalChamado() {
    feedbackChamado.classList.add("oculto");
    modalChamado.classList.remove("oculto");
    document.getElementById("chamado-nome").focus();
}

function fecharModalChamado() {
    modalChamado.classList.add("oculto");
}

function limparAnexo() {
    inputAnexo.value = "";
    previewImg.src = "";
    previewWrapper.classList.add("oculto");
}

// Pré-visualização da foto/print selecionado
inputAnexo.addEventListener("change", () => {
    const arquivo = inputAnexo.files[0];
    if (!arquivo) {
        limparAnexo();
        return;
    }

    const leitor = new FileReader();
    leitor.onload = (e) => {
        previewImg.src = e.target.result;
        previewWrapper.classList.remove("oculto");
    };
    leitor.readAsDataURL(arquivo);
});

btnRemoverAnexo.addEventListener("click", limparAnexo);
document.getElementById("btn-fechar-modal").addEventListener("click", fecharModalChamado);
document.getElementById("btn-cancelar-modal").addEventListener("click", fecharModalChamado);
modalChamado.addEventListener("click", (e) => {
    if (e.target === modalChamado) fecharModalChamado();
});

// Converte o arquivo de imagem para Base64 puro (sem o prefixo data:image/...;base64,)
function lerArquivoComoBase64(arquivo) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const resultado = reader.result;
            const base64Puro = resultado.split(",")[1];
            resolve({
                mimetype: arquivo.type || "image/png",
                filename: arquivo.name || "anexo.png",
                data: base64Puro
            });
        };
        reader.onerror = reject;
        reader.readAsDataURL(arquivo);
    });
}

let enviandoChamado = false;

    formChamado.onsubmit = async (e) => {
        e.preventDefault();

        if (enviandoChamado) return;
        enviandoChamado = true;

        const nome = document.getElementById("chamado-nome").value.trim();
        const setor = document.getElementById("chamado-setor").value;
        const ramal = document.getElementById("chamado-ramal").value.trim();
        const descricao = document.getElementById("chamado-descricao").value.trim();
        const arquivoImagem = inputAnexo.files[0];

        const dataHora = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });

        const mensagemFormatada = [
            `🛠️ *NOVO CHAMADO - PORTAL TI*`,
            ``,
            `👤 *Solicitante:* ${nome}`,
            `🏢 *Setor:* ${setor}`,
            `📞 *Ramal:* ${ramal || "Não informado"}`,
            `🕒 *Data/Hora:* ${dataHora}`,
            ``,
            `📝 *Descrição:*`,
            `${descricao}`
        ].join("\n");

        btnEnviarChamado.disabled = true;
        btnEnviarChamado.textContent = "Enviando...";
        feedbackChamado.classList.add("oculto");

        try {
            // 1. Grava no banco de dados (Adianti) com setor e ramal separados
            const resBanco = await fetch("/api/salvar-chamado-bd", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    setor: setor,
                    ramal: ramal,
                    texto: `[${nome}] ${descricao}`
                })
            });

            if (!resBanco.ok) {
                throw new Error(`Erro ao registrar no banco (${resBanco.status})`);
            }

            // 2. Prepara anexo (se houver) e notifica a equipe no WhatsApp
            let dadosImagem = null;
            if (arquivoImagem) {
                dadosImagem = await lerArquivoComoBase64(arquivoImagem);
            }

            const envios = WAHA_CONFIG.destinatariosSuporte.map(async (chatId) => {
                const rota = dadosImagem ? "/api/chamado-imagem" : "/api/chamado-texto";
                const payload = dadosImagem
                    ? { chatId, file: dadosImagem, caption: mensagemFormatada, session: WAHA_CONFIG.sessao }
                    : { chatId, text: mensagemFormatada, session: WAHA_CONFIG.sessao };

                const res = await fetch(rota, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });

                if (!res.ok) {
                    const erroDetalhe = await res.text();
                    throw new Error(`HTTP ${res.status}: ${erroDetalhe}`);
                }
            });

            await Promise.all(envios);

            feedbackChamado.textContent = "Chamado enviado! A equipe de TI já recebeu no WhatsApp.";
            feedbackChamado.className = "feedback-msg sucesso";
            formChamado.reset();
            limparAnexo();

            setTimeout(() => {
                fecharModalChamado();
            }, 2200);
        } catch (erro) {
            feedbackChamado.textContent = `Não foi possível registrar o chamado (${erro.message}).`;
            feedbackChamado.className = "feedback-msg erro";
        } finally {
            enviandoChamado = false;
            btnEnviarChamado.disabled = false;
            btnEnviarChamado.textContent = "Enviar Chamado";
        }
    };

// Inicializa
atualizarRelogio();
setInterval(atualizarRelogio, 1000);
renderizarPortal(links);
carregarClima();
setInterval(carregarClima, 30 * 60 * 1000);