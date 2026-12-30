(() => {
  const STORAGE_KEY = "hexatombe_gm_state_v1";
  const D = window.HEXATOMBE_DATA;

  const CONDICOES_LISTA = [
    "Sangrando",
    "Machucado",
    "Morrendo",
    "Envenenado",
    "Fatigado",
    "Exausto",
    "Atordoado",
    "Caído",
    "Desprevenido",
    "Em Chamas",
    "Trêmulo",
    "Apaixonado",
    "Agarrado",
    "Inconsciente",
    "Indefeso",
    "Silenciado",
    "Asfixiado"
  ];

  let state = loadState();
  let ui = {
    view: "eventos",
    selectedTeamId: state.equipes[0]?.id || "mascarados",
    selectedNpcId: state.npcs[0]?.id || "jonas_aguiar",
    selectedPlaceId: state.lugares[0]?.id || "base_mascarados",
    grimorioTab: "mandamentos",
    npcFilterSearch: "",
    npcFilterTeam: "todos",
    npcFilterStatus: "vivos",
    scavengeDT: "20",
    lastRenderedView: null,
    lastRenderedNpcId: null
  };
  let rollToastTimer = null;
  let rollToastCleanupTimer = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function createDefaultState() {
    const npcs = clone(D.npcs).map((n) => ({
      ...n,
      formaAlternativaAtiva: false,
      horaDoShowAtiva: false,
      mascaraPv: 5,
      condicoes: [],
      aguaHoje: false,
      comidaHoje: false,
      desertorPenalidade: 0,
      batalhaIntencoesCom: "",
      notas: ""
    }));

    return {
      day: 1,
      phaseIndex: 0,
      sacrificesToday: 0,
      sacrificesHistory: [],
      intencoesDesbloqueadas: [],
      psikoleraMusica: [],
      equipes: clone(D.equipes).map((t) => ({
        ...t,
        desertorPenalidade: 0
      })),
      lugares: clone(D.lugares),
      npcs,
      combate: {
        rodada: 1,
        turnoIndex: 0,
        participantes: []
      },
      veiculo: {
        nome: "Van Operacional",
        categoria: "III",
        pv: 150,
        pvMax: 150,
        defesa: 10,
        rd: 10,
        combustivel: 5,
        defeitos: []
      },
      eventos: [
        {
          id: uid(),
          dia: 1,
          fase: "Preparação",
          tipo: "ritual",
          titulo: "Início do Hexatombe",
          detalhe: "As equipes atravessam o portal do Tributo e despertam na arena do Povoado. Faltam 6 noites para a Lua de Sangue.",
          hora: nowStr()
        }
      ],
      rollHistory: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.npcs) && Array.isArray(parsed.equipes)) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Falha ao ler estado salvo:", e);
    }
    return createDefaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Falha ao salvar estado:", e);
    }
  }

  function uid() {
    return Math.random().toString(36).slice(2, 10);
  }

  function nowStr() {
    const d = new Date();
    return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentPhase() {
    return D.fasesDia[state.phaseIndex] || D.fasesDia[0];
  }

  function getTeam(id) {
    return state.equipes.find((e) => e.id === id) || null;
  }

  function getPlace(id) {
    return state.lugares.find((l) => l.id === id) || null;
  }

  function getNpc(id) {
    return state.npcs.find((n) => n.id === id) || null;
  }

  function getStigma(id) {
    return D.estigmas.find((s) => s.id === id) || null;
  }

  function getLivingSurvivorsCount() {
    return state.npcs.filter(
      (n) => n.vivo && n.equipeId !== "ameacas" && n.papel !== "Agente"
    ).length;
  }

  function getEffectiveSheet(npc) {
    const useAlt = npc.formaAlternativaAtiva && npc.formaAlternativa;
    const base = useAlt ? { ...npc, ...npc.formaAlternativa } : { ...npc };
    let pvMax = base.pvMax;
    let defesa = base.defesa;
    let atkBonusExtra = 0;
    let dtExtra = 0;
    let extraDamageDice = 0;

    if (npc.horaDoShow && npc.horaDoShowAtiva) {
      pvMax += 20;
      defesa += 10;
      atkBonusExtra += 5;
      dtExtra += 5;
      extraDamageDice += 2;
    }

    const team = getTeam(npc.equipeId);
    let desertorMalus = npc.desertorPenalidade || 0;
    if (team && team.status === "desertora") {
      pvMax = Math.max(1, Math.floor(pvMax / 2));
      desertorMalus = Math.max(desertorMalus, team.desertorPenalidade || 0);
    }

    return {
      ...base,
      pvMax,
      defesa,
      atkBonusExtra,
      dtExtra,
      extraDamageDice,
      isDesertor: Boolean(team && team.status === "desertora"),
      desertorMalus
    };
  }

  // ==================== DICE ENGINE ====================
  function rollDie(sides) {
    return Math.floor(Math.random() * sides) + 1;
  }

  function recordRoll(title, total, detail, isCrit = false) {
    const entry = {
      id: uid(),
      title,
      total,
      detail,
      isCrit,
      hora: nowStr()
    };
    state.rollHistory.unshift(entry);
    if (state.rollHistory.length > 40) state.rollHistory.length = 40;
    saveState();
    renderLastRoll(true);
    showRollToast(entry);
    if (ui.view === "combate") renderMain();
    return entry;
  }

  function showRollToast(entry) {
    const host = document.getElementById("roll-toast-host");
    if (!host) return;
    if (rollToastTimer) clearTimeout(rollToastTimer);
    if (rollToastCleanupTimer) clearTimeout(rollToastCleanupTimer);

    host.innerHTML = `
      <div class="roll-toast ${entry.isCrit ? "is-crit" : ""}" id="active-roll-toast">
        <div style="min-width:0;">
          <div class="small" style="font-weight:700;color:#F4EDE4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(entry.title)}</div>
          <div class="mono small" style="color:#B9A7AA;margin-top:2px;word-break:break-word;">${esc(entry.detail)}</div>
        </div>
        <div class="roll-toast-total">${entry.total}</div>
      </div>
    `;

    const toastEl = document.getElementById("active-roll-toast");
    requestAnimationFrame(() => {
      toastEl?.classList.add("is-visible");
    });

    rollToastTimer = setTimeout(() => {
      toastEl?.classList.remove("is-visible");
      rollToastCleanupTimer = setTimeout(() => {
        if (host.firstElementChild === toastEl) host.innerHTML = "";
      }, 240);
    }, 3400);
  }

  function rollOP(diceCount, bonus = 0, label = "Teste", critMin = 21, desertorPenalty = 0, isDesertor = false) {
    const effDice = diceCount - (isDesertor ? 1 : 0);
    let rolls = [];
    let kept = 0;
    let modeText = "";

    if (effDice > 0) {
      for (let i = 0; i < effDice; i++) rolls.push(rollDie(20));
      kept = Math.max(...rolls);
      modeText = `${effDice}d20 (maior)`;
    } else {
      const count = 2 + Math.abs(effDice);
      for (let i = 0; i < count; i++) rolls.push(rollDie(20));
      kept = Math.min(...rolls);
      modeText = `${count}d20 (menor)`;
    }

    const total = kept + bonus - desertorPenalty;
    const isCrit = kept >= critMin || kept === 20;
    const penaltyStr = desertorPenalty > 0 ? ` - ${desertorPenalty} (Desertor)` : "";
    const bonusStr = bonus >= 0 ? `+ ${bonus}` : `- ${Math.abs(bonus)}`;
    const detail = `${modeText}: [${rolls.join(", ")}] -> ${kept} ${bonusStr}${penaltyStr}${isCrit ? " · CRÍTICO!" : ""}`;

    return recordRoll(label, total, detail, isCrit);
  }

  function parseAndRollDiceExpr(expr, multBaseDice = 1) {
    const clean = expr.replace(/\s+/g, "").toLowerCase();
    const parts = clean.match(/[+-]?[^+-]+/g) || [];
    let total = 0;
    const breakdown = [];

    parts.forEach((part, idx) => {
      const sign = part.startsWith("-") ? -1 : 1;
      const body = part.replace(/^[+-]/, "");
      const m = body.match(/^(\d*)d(\d+)(kh|kl)?$/);
      if (m) {
        let n = parseInt(m[1] || "1", 10);
        if (idx === 0 && multBaseDice > 1) n *= multBaseDice;
        const sides = parseInt(m[2], 10);
        const mod = m[3];
        const rolls = [];
        for (let i = 0; i < n; i++) rolls.push(rollDie(sides));
        let sub = 0;
        if (mod === "kh") {
          sub = Math.max(...rolls);
        } else if (mod === "kl") {
          sub = Math.min(...rolls);
        } else {
          sub = rolls.reduce((a, b) => a + b, 0);
        }
        total += sign * sub;
        breakdown.push(`${sign < 0 ? "-" : ""}${n}d${sides}${mod || ""}[${rolls.join(",")}]`);
      } else {
        const val = parseInt(body, 10);
        if (!isNaN(val)) {
          total += sign * val;
          breakdown.push(`${sign < 0 ? "-" : "+"}${val}`);
        }
      }
    });

    return { total, breakdown: breakdown.join(" ") };
  }

  function rollDamage(atk, npc, isCrit = false) {
    const eff = getEffectiveSheet(npc);
    let expr = atk.dano;

    // Adiciona dados extras de Hora do Show (+2 dados do mesmo tipo)
    if (eff.extraDamageDice > 0) {
      const m = expr.match(/^(\d+)d(\d+)(.*)$/);
      if (m) {
        const newCount = parseInt(m[1], 10) + eff.extraDamageDice;
        expr = `${newCount}d${m[2]}${m[3]}`;
      }
    }

    const mult = isCrit ? (atk.critMult || 2) : 1;
    const baseRes = parseAndRollDiceExpr(expr, mult);
    let total = baseRes.total;
    const details = [`Base: ${baseRes.breakdown} (${atk.tipo})`];

    // Se houver dado extra elemental explícito no campo extra (ex: +1d8 Sangue)
    const extraMatch = (atk.extra || "").match(/\+(\d+d\d+)\s*([A-Za-zÀ-ú]+)?/);
    if (extraMatch) {
      const multExtra = /multiplica/i.test(atk.extra) ? mult : 1;
      const exRes = parseAndRollDiceExpr(extraMatch[1], multExtra);
      total += exRes.total;
      details.push(`Extra: ${exRes.breakdown} ${extraMatch[2] || ""}`);
    }

    // Bônus Música do Diabo se PSIKOLERA de máscara
    if (npc.equipeId === "psikolera" && npc.horaDoShowAtiva && state.psikoleraMusica.length > 0) {
      const diceMap = ["1d4", "1d6", "1d8", "1d10", "1d12"];
      const songDie = diceMap[Math.min(state.psikoleraMusica.length, 5) - 1];
      const songRes = parseAndRollDiceExpr(songDie, 1);
      total += songRes.total;
      details.push(`Música do Diabo: ${songRes.breakdown}`);
    }

    return recordRoll(
      `${npc.nome} · Dano ${atk.nome}${isCrit ? ` (CRÍTICO x${mult})` : ""}`,
      total,
      details.join(" | "),
      isCrit
    );
  }

  function addEvent(tipo, titulo, detalhe) {
    state.eventos.unshift({
      id: uid(),
      dia: state.day,
      fase: currentPhase().nome,
      tipo,
      titulo,
      detalhe,
      hora: nowStr()
    });
    saveState();
  }

  // ==================== MODAL SYSTEM ====================
  function openModal(html, opts = {}) {
    const backdrop = document.getElementById("modal-backdrop");
    const panel = document.getElementById("modal-panel");
    panel.classList.toggle("modal-panel--showcase", Boolean(opts.showcase));
    panel.innerHTML = html;
    backdrop.classList.remove("hidden");
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
    });
  }

  function closeModal() {
    const backdrop = document.getElementById("modal-backdrop");
    const panel = document.getElementById("modal-panel");
    backdrop.classList.remove("is-open");
    setTimeout(() => {
      if (!backdrop.classList.contains("is-open")) {
        backdrop.classList.add("hidden");
        panel.classList.remove("modal-panel--showcase");
      }
    }, 220);
  }

  document.getElementById("modal-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "modal-backdrop") closeModal();
  });

  // ==================== RITUAL FLOW: RING BELL & ADVANCE ====================
  function openBellModal() {
    const livingSacrifices = state.npcs.filter((n) => n.isSacrificio && n.vivo);
    const allLiving = state.npcs.filter((n) => n.vivo && n.equipeId !== "ameacas" && n.papel !== "Agente");
    const isSecondToday = state.sacrificesToday >= 1;

    openModal(`
      <div class="card-header">
        <div>
          <h2 class="serif" style="font-size:22px;">Badalar da Coroa de Espinhos</h2>
          <p class="small muted">Dia ${state.day} · ${currentPhase().nome}</p>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="window.closeHexModal()">Fechar</button>
      </div>

      ${isSecondToday ? `
        <div class="card" style="background:var(--red-bg);border-color:var(--red-border);margin-bottom:14px;">
          <strong style="color:var(--red-ink);">Regra VII / VIII — Segundo Sacrifício na Mesma Noite</strong>
          <p class="small" style="margin-top:4px;">Já houve um sacrifício hoje. O responsável pela morte (ou um participante digno eleito pela Coroa) herdará o estigma deste sacrifício!</p>
        </div>
      ` : ""}

      <div class="stack">
        <div class="field">
          <label class="field-label">Qual sacrifício morreu?</label>
          <select class="select" id="bell-victim">
            ${livingSacrifices.length
              ? livingSacrifices.map((s) => {
                  const t = getTeam(s.equipeId);
                  const st = getStigma(s.estigmaId);
                  return `<option value="${s.id}">${esc(s.nome)} (${esc(t?.nome || "")} · Estigma: ${esc(st?.nome || "—")})</option>`;
                }).join("")
              : `<option value="">Nenhum sacrifício marcado vivo</option>`}
          </select>
        </div>

        <div class="field">
          <label class="field-label">Quem realizou a morte / herdará o estigma (se 2º da noite)?</label>
          <select class="select" id="bell-killer">
            <option value="">Acidente / Sem algoz direto (Coroa elege sucessor)</option>
            ${allLiving.map((p) => {
              const t = getTeam(p.equipeId);
              return `<option value="${p.id}">${esc(p.nome)} (${esc(t?.nome || "")})</option>`;
            }).join("")}
          </select>
        </div>

        <div class="field">
          <label class="field-label">Observação narrativa</label>
          <input class="input" id="bell-note" placeholder="Ex: Emboscada sob a lua perto da Capela..." />
        </div>

        <div class="row" style="justify-content:flex-end;margin-top:8px;">
          <button class="btn btn-secondary" onclick="window.closeHexModal()">Cancelar</button>
          <button class="btn btn-danger-soft" id="btn-confirm-bell" ${livingSacrifices.length ? "" : "disabled"}>Confirmar Sacrifício &amp; Tocar Sino</button>
        </div>
      </div>
    `);

    const btn = document.getElementById("btn-confirm-bell");
    if (btn) {
      btn.addEventListener("click", () => {
        const victimId = document.getElementById("bell-victim").value;
        const killerId = document.getElementById("bell-killer").value;
        const note = document.getElementById("bell-note").value.trim();
        executeSacrifice(victimId, killerId, note);
        closeModal();
      });
    }
  }

  function executeSacrifice(victimId, killerId, note) {
    const victim = getNpc(victimId);
    if (!victim) return;

    const victimTeam = getTeam(victim.equipeId);
    const stigma = getStigma(victim.estigmaId);
    const isSecond = state.sacrificesToday >= 1;

    victim.vivo = false;
    victim.pv = 0;
    victim.isSacrificio = false;
    if (!victim.condicoes.includes("Morto")) victim.condicoes.push("Morto");

    // Marcar equipe do sacrifício como desertora (Regra III)
    if (victimTeam && victimTeam.status !== "eliminada") {
      victimTeam.status = "desertora";
      victimTeam.sacrificioId = null;
    }

    // Desbloquear intenção do estigma (p. 24)
    if (stigma && !state.intencoesDesbloqueadas.includes(stigma.id)) {
      state.intencoesDesbloqueadas.push(stigma.id);
    }

    // Aplicar punição da Coroa em TODAS as equipes desertoras existentes (Regra IV)
    const desertorReports = [];
    state.equipes.forEach((team) => {
      if (team.status === "desertora") {
        team.desertorPenalidade = Math.min(6, (team.desertorPenalidade || 0) + 1);
        const members = state.npcs.filter(
          (n) => n.equipeId === team.id && n.vivo && n.papel !== "Agente"
        );
        members.forEach((m) => {
          const perda = rollDie(10);
          m.pv = Math.max(0, m.pv - perda);
          m.desertorPenalidade = Math.min(6, (m.desertorPenalidade || 0) + 1);
          desertorReports.push(`${m.nome} (-${perda} PV, Fortitude DT 20)`);
        });
      }
    });

    // Regra VII/VIII: se for o 2º sacrifício da noite, algoz herda o estigma!
    let herdeiroMsg = "";
    if (isSecond && killerId) {
      const killer = getNpc(killerId);
      if (killer && killer.vivo) {
        killer.isSacrificio = true;
        killer.estigmaId = victim.estigmaId;
        const killerTeam = getTeam(killer.equipeId);
        if (killerTeam) killerTeam.sacrificioId = killer.id;
        herdeiroMsg = ` Regra VII: ${killer.nome} herdou o estigma ${stigma?.nome || ""}!`;
      }
    }

    state.sacrificesToday += 1;
    state.sacrificesHistory.push({
      dia: state.day,
      vitima: victim.nome,
      equipe: victimTeam?.nome || "—",
      estigma: stigma?.nome || "—",
      algoz: killerId ? getNpc(killerId)?.nome : "Desconhecido"
    });

    const resumo = `Sino da Coroa badala por ${victim.nome} (${victimTeam?.nome || ""}). Intenção "${stigma?.nome || ""}" revelada.${herdeiroMsg}${
      desertorReports.length ? " Castigo nos Desertores: " + desertorReports.join("; ") : ""
    }${note ? " Nota: " + note : ""}`;

    addEvent("sacrificio", `Sacrifício Realizado (Dia ${state.day})`, resumo);
    renderAll();
  }

  function advancePhaseOrDay() {
    if (state.phaseIndex < 2) {
      state.phaseIndex += 1;
      addEvent("fase", `Fase: ${currentPhase().nome}`, currentPhase().descricao);
      saveState();
      renderAll();
      return;
    }

    // Fim do Dia (Conclusão -> próximo dia)
    const missingSacrifice = state.sacrificesToday === 0;
    const livingParticipants = state.npcs.filter(
      (n) => n.vivo && n.equipeId !== "ameacas" && n.papel !== "Agente"
    );
    const thirsty = livingParticipants.filter((n) => !n.aguaHoje);
    const hungry = livingParticipants.filter((n) => !n.comidaHoje);

    openModal(`
      <div class="card-header">
        <div>
          <h2 class="serif" style="font-size:22px;">Encerrar Dia ${state.day}</h2>
          <p class="small muted">Revisão de conclusão e sobrevivência diária</p>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="window.closeHexModal()">Fechar</button>
      </div>

      <div class="stack">
        ${missingSacrifice ? `
          <div class="card" style="background:var(--red-bg);border-color:var(--red-border);">
            <strong style="color:var(--red-ink);">Alerta — Regra II: Nenhum sacrifício realizado hoje!</strong>
            <p class="small" style="margin-top:4px;">Se um dia terminar sem nenhum sacrifício morto, o Hexatombe fracassa. Você pode tocar o sino antes de virar o dia ou forçar a virada mesmo assim.</p>
          </div>
        ` : `
          <div class="card" style="background:var(--green-bg);border-color:var(--green-border);">
            <strong style="color:var(--green-ink);">Sacrifício do Dia ${state.day} cumprido (${state.sacrificesToday} realizado).</strong>
          </div>
        `}

        <div class="card">
          <div class="card-title" style="margin-bottom:6px;">Consumo de Água &amp; Comida</div>
          <p class="small muted" style="margin-bottom:8px;">Participantes sem marcação hoje: <strong>${thirsty.length}</strong> sem água (-10 PV máx) e <strong>${hungry.length}</strong> sem comida (-10 PE máx).</p>
          <label class="row small" style="cursor:pointer;">
            <input type="checkbox" id="chk-apply-survival" checked />
            <span>Aplicar penalidade automática (-10 PV máx / -10 PE máx) em quem não consumiu hoje e resetar marcações para o novo dia</span>
          </label>
        </div>

        ${state.day === 6 ? `
          <div class="card" style="background:var(--yellow-bg);border-color:var(--yellow-border);">
            <strong style="color:var(--yellow-ink);">Fim da Sexta Noite — Lua de Sangue</strong>
            <p class="small">Sobreviventes atuais: <strong>${getLivingSurvivorsCount()}</strong> (exige exatamente 6 para concluir o ritual; desertores perecem à meia-noite se o sacrifício final não ocorrer).</p>
          </div>
        ` : ""}

        <div class="row" style="justify-content:flex-end;margin-top:6px;">
          <button class="btn btn-secondary" onclick="window.closeHexModal()">Cancelar</button>
          ${missingSacrifice ? `<button class="btn btn-danger-soft" id="btn-goto-bell">Tocar Sino Antes</button>` : ""}
          <button class="btn btn-primary" id="btn-confirm-next-day">${state.day < 6 ? `Iniciar Dia ${state.day + 1}` : "Concluir Sexto Dia"}</button>
        </div>
      </div>
    `);

    const btnBell = document.getElementById("btn-goto-bell");
    if (btnBell) {
      btnBell.addEventListener("click", () => {
        closeModal();
        openBellModal();
      });
    }

    document.getElementById("btn-confirm-next-day").addEventListener("click", () => {
      const applySurvival = document.getElementById("chk-apply-survival").checked;
      if (applySurvival) {
        livingParticipants.forEach((p) => {
          if (!p.aguaHoje) {
            p.pvMax = Math.max(1, p.pvMax - 10);
            p.pv = Math.min(p.pv, p.pvMax);
          }
          if (!p.comidaHoje) {
            p.peMax = Math.max(0, p.peMax - 10);
            p.pe = Math.min(p.pe, p.peMax);
          }
          p.aguaHoje = false;
          p.comidaHoje = false;
        });
      }
      if (state.day < 6) {
        state.day += 1;
        state.phaseIndex = 0;
        state.sacrificesToday = 0;
        addEvent(
          "dia",
          `Amanhecer do Dia ${state.day}${state.day === 6 ? " — Dia Final (Lua de Sangue)" : ""}`,
          state.day === 6
            ? "A arena se torna um Inferno. Os espinhos estreitam o território e criaturas infernais rondam a caatinga."
            : "Novo dia no Hexatombe. Fase de Preparação iniciada."
        );
      } else {
        addEvent(
          "ritual",
          "Conclusão do Sexto Dia",
          `Lua de Sangue no auge. Sobreviventes vivos: ${getLivingSurvivorsCount()}.`
        );
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  // ==================== QUICK DICE MODAL ====================
  function openQuickDiceModal() {
    openModal(`
      <div class="card-header">
        <div>
          <h2 class="serif" style="font-size:22px;">Rolador Rápido</h2>
          <p class="small muted">Ordem Paranormal RPG &amp; Expressões Livres</p>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="window.closeHexModal()">Fechar</button>
      </div>
      <div class="stack">
        <div class="row">
          <button class="btn btn-secondary btn-sm" onclick="window.quickRollExpr('1d20','d20')">1d20</button>
          <button class="btn btn-secondary btn-sm" onclick="window.quickRollExpr('2d20kh','2d20 (Maior)')">2d20</button>
          <button class="btn btn-secondary btn-sm" onclick="window.quickRollExpr('3d20kh','3d20 (Maior)')">3d20</button>
          <button class="btn btn-secondary btn-sm" onclick="window.quickRollExpr('4d20kh','4d20 (Maior)')">4d20</button>
          <button class="btn btn-secondary btn-sm" onclick="window.quickRollExpr('2d20kl','Desvantagem 2d20')">Desvantagem</button>
          <button class="btn btn-secondary btn-sm" onclick="window.quickRollExpr('1d100','d100')">1d100</button>
          <button class="btn btn-secondary btn-sm" onclick="window.quickRollExpr('1d6','Aliado em Perigo (Par/Ímpar)')">Aliado 1d6</button>
        </div>
        <div class="grid-2">
          <div class="field">
            <label class="field-label">Expressão (ex: 3d20kh+10, 4d8+20)</label>
            <input class="input mono" id="modal-dice-expr" value="3d20kh+10" />
          </div>
          <div class="field">
            <label class="field-label">Rótulo</label>
            <input class="input" id="modal-dice-label" value="Teste do Mestre" />
          </div>
        </div>
        <div class="row" style="justify-content:flex-end;">
          <button class="btn btn-primary" id="btn-modal-roll">Rolar Agora</button>
        </div>
        <div class="card" style="background:var(--bg-canvas);" id="modal-roll-preview">
          <div class="small muted">Resultado aparecerá aqui e na barra lateral.</div>
        </div>
      </div>
    `);

    const exec = () => {
      const expr = document.getElementById("modal-dice-expr").value.trim() || "1d20";
      const label = document.getElementById("modal-dice-label").value.trim() || expr;
      const res = parseAndRollDiceExpr(expr);
      const entry = recordRoll(label, res.total, res.breakdown);
      document.getElementById("modal-roll-preview").innerHTML = `
        <div class="small muted">${esc(entry.title)}</div>
        <div class="last-roll-total">${entry.total}</div>
        <div class="last-roll-detail">${esc(entry.detail)}</div>
      `;
    };
    document.getElementById("btn-modal-roll").addEventListener("click", exec);
    document.getElementById("modal-dice-expr").addEventListener("keydown", (e) => {
      if (e.key === "Enter") exec();
    });
  }

  // ==================== NEW NPC MODAL (COM TABELA VD AS3 p.141) ====================
  function openNewNpcModal() {
    openModal(`
      <div class="card-header">
        <div>
          <h2 class="serif" style="font-size:22px;">Novo NPC ou Ameaça</h2>
          <p class="small muted">Use um VD da tabela de Arquivos Secretos #3 (p. 141) ou personalize</p>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="window.closeHexModal()">Fechar</button>
      </div>
      <div class="stack">
        <div class="grid-2">
          <div class="field">
            <label class="field-label">Nome</label>
            <input class="input" id="new-npc-name" placeholder="Ex: Giovanni Opspor / Vampiro" />
          </div>
          <div class="field">
            <label class="field-label">Papel</label>
            <select class="select" id="new-npc-role">
              <option value="Participante">Participante</option>
              <option value="Sacrifício">Sacrifício</option>
              <option value="Ameaça">Ameaça / Criatura</option>
              <option value="Aliado">Aliado</option>
            </select>
          </div>
        </div>
        <div class="grid-2">
          <div class="field">
            <label class="field-label">Equipe</label>
            <select class="select" id="new-npc-team">
              ${state.equipes.map((t) => `<option value="${t.id}">${esc(t.nome)}</option>`).join("")}
              <option value="ameacas">Ameaças / Fauna</option>
            </select>
          </div>
          <div class="field">
            <label class="field-label">Local Inicial</label>
            <select class="select" id="new-npc-place">
              ${state.lugares.map((l) => `<option value="${l.id}">${esc(l.nome)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="grid-3">
          <div class="field">
            <label class="field-label">Preencher por VD (AS3 p.141)</label>
            <select class="select" id="new-npc-vd-preset">
              <option value="">Personalizado</option>
              ${D.tabelas.vdPadrao.map((r) => `<option value="${r.vd}">VD ${r.vd} (${r.patente})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label class="field-label">PV Máximo</label>
            <input type="number" class="input mono" id="new-npc-pv" value="80" />
          </div>
          <div class="field">
            <label class="field-label">Defesa</label>
            <input type="number" class="input mono" id="new-npc-def" value="20" />
          </div>
        </div>
        <div class="grid-2">
          <div class="field">
            <label class="field-label">Estigma (se Sacrifício)</label>
            <select class="select" id="new-npc-stigma">
              <option value="">Nenhum</option>
              ${D.estigmas.map((s) => `<option value="${s.id}">${esc(s.nome)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label class="field-label">Ataque Principal (ex: 3d20+10 / 2d8+10)</label>
            <input class="input mono" id="new-npc-atk" value="2d20+10 | 2d8+10" />
          </div>
        </div>
        <div class="field">
          <label class="field-label">Notas / Habilidades</label>
          <textarea class="textarea" rows="2" id="new-npc-notes" placeholder="Detalhes, resistências ou poderes..."></textarea>
        </div>
        <div class="row" style="justify-content:flex-end;">
          <button class="btn btn-secondary" onclick="window.closeHexModal()">Cancelar</button>
          <button class="btn btn-primary" id="btn-save-new-npc">Criar Ficha</button>
        </div>
      </div>
    `);

    const vdSelect = document.getElementById("new-npc-vd-preset");
    vdSelect.addEventListener("change", () => {
      const vd = parseInt(vdSelect.value, 10);
      const row = D.tabelas.vdPadrao.find((r) => r.vd === vd);
      if (row) {
        document.getElementById("new-npc-pv").value = row.pv;
        document.getElementById("new-npc-def").value = row.def;
        document.getElementById("new-npc-atk").value = `${row.atk[0]}d20+${row.atk[1]} | 3d8+10 (média ${row.dano})`;
      }
    });

    document.getElementById("btn-save-new-npc").addEventListener("click", () => {
      const nome = document.getElementById("new-npc-name").value.trim();
      if (!nome) return;
      const role = document.getElementById("new-npc-role").value;
      const teamId = document.getElementById("new-npc-team").value;
      const placeId = document.getElementById("new-npc-place").value;
      const pv = parseInt(document.getElementById("new-npc-pv").value, 10) || 50;
      const def = parseInt(document.getElementById("new-npc-def").value, 10) || 18;
      const vd = parseInt(vdSelect.value, 10) || 60;
      const stigmaId = document.getElementById("new-npc-stigma").value;
      const atkRaw = document.getElementById("new-npc-atk").value.trim();
      const notes = document.getElementById("new-npc-notes").value.trim();

      const vdRow = D.tabelas.vdPadrao.find((r) => r.vd === vd);
      const atkMatch = atkRaw.match(/(\d+)d20\+(\d+)/);
      const dmgMatch = atkRaw.match(/\|\s*([0-9d+]+)/);

      const newNpc = {
        id: "npc_" + uid(),
        nome,
        subtitulo: `${role} · Criado pelo Mestre`,
        equipeId: teamId,
        lugarId: placeId,
        papel: role,
        isSacrificio: role === "Sacrifício",
        estigmaId: stigmaId || undefined,
        vivo: true,
        vd,
        tipo: teamId === "ameacas" ? "Criatura · Médio" : "Pessoa · Médio",
        atributos: { agi: 2, for: 2, int: 2, pre: 2, vig: 2 },
        pv, pvMax: pv, pvTemp: 0,
        pe: 15, peMax: 15,
        defesa: def,
        deslocamento: "9m | 6q",
        sentidos: [
          { nome: "Percepção", dice: 2, bonus: 5 },
          { nome: "Iniciativa", dice: 2, bonus: 5 }
        ],
        resistenciasTestes: [
          { nome: "Fortitude", dice: vdRow ? vdRow.fort[0] : 2, bonus: vdRow ? vdRow.fort[1] : 5 },
          { nome: "Reflexos", dice: vdRow ? vdRow.ref[0] : 2, bonus: vdRow ? vdRow.ref[1] : 5 },
          { nome: "Vontade", dice: vdRow ? vdRow.von[0] : 2, bonus: vdRow ? vdRow.von[1] : 5 }
        ],
        resistenciasDano: "",
        vulnerabilidades: "",
        pericias: [],
        ataques: [
          {
            nome: "Ataque Principal",
            alcance: "Corpo a corpo",
            dice: atkMatch ? parseInt(atkMatch[1], 10) : 2,
            bonus: atkMatch ? parseInt(atkMatch[2], 10) : 10,
            critMin: 20,
            critMult: 2,
            dano: dmgMatch ? dmgMatch[1] : "2d8+10",
            tipo: "corte",
            extra: ""
          }
        ],
        habilidades: notes ? [{ tipo: "Nota", nome: "Descrição / Poderes", desc: notes }] : [],
        formaAlternativaAtiva: false,
        horaDoShowAtiva: false,
        mascaraPv: 5,
        condicoes: [],
        aguaHoje: false,
        comidaHoje: false,
        desertorPenalidade: 0,
        batalhaIntencoesCom: "",
        notas: notes
      };

      state.npcs.push(newNpc);
      if (newNpc.isSacrificio) {
        const team = getTeam(teamId);
        if (team) {
          team.sacrificioId = newNpc.id;
          if (stigmaId) team.estigmaId = stigmaId;
        }
      }
      ui.selectedNpcId = newNpc.id;
      addEvent("npc", `Ficha Criada: ${nome}`, `Adicionado em ${getTeam(teamId)?.nome || "Ameaças"} (VD ${vd}, PV ${pv}).`);
      saveState();
      closeModal();
      renderAll();
    });
  }

  // ==================== TOPBAR & SIDEBAR ====================
  function renderTopbar() {
    const vivos = getLivingSurvivorsCount();
    const sacOk = state.sacrificesToday > 0;
    const desertores = state.equipes.filter((t) => t.status === "desertora").length;
    const phase = currentPhase();

    document.getElementById("topbar-metrics").innerHTML = `
      <div class="metric-chip">
        <span class="muted">Dia</span>
        <strong>${state.day} / 6</strong>
        ${state.day === 6 ? `<span class="badge badge-red">Lua de Sangue</span>` : ""}
      </div>
      <div class="metric-chip">
        <span class="muted">Fase</span>
        <strong>${esc(phase.nome)}</strong>
      </div>
      <div class="metric-chip">
        <span class="muted">Participantes Vivos</span>
        <strong>${vivos}</strong>
        <span class="small muted">(meta: 6)</span>
      </div>
      <div class="metric-chip">
        <span class="muted">Sacrifício Hoje</span>
        <span class="badge ${sacOk ? "badge-green" : "badge-yellow"}">${sacOk ? `${state.sacrificesToday} Realizado` : "Pendente"}</span>
      </div>
      ${desertores > 0 ? `
        <div class="metric-chip">
          <span class="badge badge-red">${desertores} Equipe(s) Desertora(s)</span>
        </div>
      ` : ""}
    `;
  }

  function renderLastRoll(pulse = false) {
    const box = document.getElementById("last-roll-body");
    const widget = document.getElementById("last-roll-widget");
    const last = state.rollHistory[0];
    if (!last) {
      box.innerHTML = `<span class="last-roll-empty">Nenhuma rolagem ainda.</span>`;
      return;
    }
    box.innerHTML = `
      <div class="last-roll-title">${esc(last.title)}</div>
      <div class="last-roll-total" style="color:${last.isCrit ? "var(--accent)" : "var(--ink-primary)"};">${last.total}</div>
      <div class="last-roll-detail">${esc(last.detail)}</div>
    `;
    if (pulse && widget) {
      widget.classList.add("is-pulsing");
      setTimeout(() => widget.classList.remove("is-pulsing"), 550);
    }
  }

  // ==================== VIEW 1: DIAS & EVENTOS ====================
  function renderEventosView() {
    const phase = currentPhase();
    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Dias, Fases &amp; Eventos</h2>
          <p class="page-desc">Controle o ritmo de 6 dias do Hexatombe, role encontros oficiais e registre o histórico da mesa.</p>
        </div>
        <div class="row">
          <label class="field-label" for="sel-day-jump">Ir para Dia:</label>
          <select class="select" id="sel-day-jump" style="width:auto;">
            ${[1, 2, 3, 4, 5, 6].map((d) => `<option value="${d}" ${state.day === d ? "selected" : ""}>Dia ${d}${d === 6 ? " (Final)" : ""}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="phase-stepper">
        ${D.fasesDia.map((f, idx) => `
          <button class="phase-step ${state.phaseIndex === idx ? "active" : ""}" data-set-phase="${idx}">
            <div class="phase-step-title">${idx + 1}. ${esc(f.nome)} <span class="muted small">(${esc(f.momento)})</span></div>
            <div class="phase-step-sub">${esc(f.descricao)}</div>
          </button>
        `).join("")}
      </div>

      <div class="grid-bento">
        <div class="stack">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Geradores Oficiais do Hexatombe</h3>
              <span class="badge">${esc(phase.nome)} · Dia ${state.day}</span>
            </div>
            <div class="grid-2" style="gap:8px;">
              <button class="btn btn-secondary" data-gen="enc_base_dia">Encontro Diurno de Base (1d8)</button>
              <button class="btn btn-secondary" data-gen="enc_base_noite">Encontro Noturno de Base (1d6)</button>
              <button class="btn btn-secondary" data-gen="enc_exp_dia">Encontro Diurno Exploração (1d10)</button>
              <button class="btn btn-secondary" data-gen="enc_exp_noite">Encontro Noturno Exploração (1d8)</button>
              <button class="btn btn-secondary" data-gen="jornada">Consequência de Jornada (1d6)</button>
              <button class="btn btn-secondary" data-gen="aliado_perigo">Aliado em Perigo (1d6)</button>
            </div>
            <div class="row" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);">
              <span class="small muted">Procurar Recursos (1d12):</span>
              <select class="select" id="sel-scavenge-dt" style="width:auto;">
                <option value="15" ${ui.scavengeDT === "15" ? "selected" : ""}>Teste 15+</option>
                <option value="20" ${ui.scavengeDT === "20" ? "selected" : ""}>Teste 20+</option>
                <option value="25" ${ui.scavengeDT === "25" ? "selected" : ""}>Teste 25+</option>
              </select>
              <button class="btn btn-primary btn-sm" data-gen="recursos">Rolar Recurso</button>
            </div>
            <div id="gen-result-box" class="card" style="margin-top:10px;background:var(--bg-canvas);padding:12px;">
              <span class="small muted">Clique em qualquer gerador acima para rolar e registrar no diário.</span>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Intenções da Coroa de Espinhos</h3>
              <span class="small muted">${state.intencoesDesbloqueadas.length} / 6 desbloqueadas</span>
            </div>
            <div class="stack" style="gap:8px;">
              ${D.estigmas.map((st) => {
                const unlocked = state.intencoesDesbloqueadas.includes(st.id);
                return `
                  <div class="attack-row" style="align-items:flex-start;">
                    <div>
                      <div class="row">
                        <strong>${esc(st.nome)}</strong>
                        <span class="small muted">(${esc(st.subtitulo)})</span>
                        <span class="badge ${unlocked ? "badge-red" : ""}">${unlocked ? "Ativa" : "Bloqueada"}</span>
                      </div>
                      <p class="small" style="margin-top:3px;"><strong>Missão:</strong> ${esc(st.missao)}</p>
                      <p class="small muted"><strong>Recompensa:</strong> ${esc(st.recompensa)}</p>
                    </div>
                    <button class="btn btn-secondary btn-xs" data-toggle-stigma="${st.id}">${unlocked ? "Bloquear" : "Ativar"}</button>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>

        <div class="stack">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Diário de Eventos da Campanha</h3>
              <span class="small muted">${state.eventos.length} registros</span>
            </div>
            <div class="row" style="margin-bottom:10px;">
              <input class="input" id="input-custom-event" placeholder="Registrar evento manual (aliança, morte, descoberta...)" style="flex:1;" />
              <button class="btn btn-primary btn-sm" id="btn-add-event">Registrar</button>
            </div>
            <div class="log-list">
              ${state.eventos.map((ev) => `
                <div class="log-item">
                  <div>
                    <div class="row" style="gap:6px;">
                      <span class="badge ${ev.tipo === "sacrificio" ? "badge-red" : ev.tipo === "encontro" ? "badge-yellow" : ev.tipo === "dia" ? "badge-blue" : ""}">Dia ${ev.dia} · ${esc(ev.fase)}</span>
                      <strong>${esc(ev.titulo)}</strong>
                    </div>
                    <p class="small muted" style="margin-top:3px;">${esc(ev.detalhe)}</p>
                  </div>
                  <span class="mono small muted">${esc(ev.hora)}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Circo &amp; Veículo Operacional</h3>
              <span class="badge badge-blue">${esc(state.veiculo.nome)} (Cat. ${esc(state.veiculo.categoria)})</span>
            </div>
            <div class="grid-2" style="gap:10px;margin-bottom:10px;">
              <div class="card" style="padding:10px;background:var(--bg-canvas);">
                <div class="small muted">PV do Veículo</div>
                <div class="row" style="justify-content:space-between;margin-top:4px;">
                  <strong class="mono" style="font-size:16px;">${state.veiculo.pv} / ${state.veiculo.pvMax}</strong>
                  <div class="row" style="gap:4px;">
                    <button class="btn btn-secondary btn-xs" data-veh-pv="-10">-10</button>
                    <button class="btn btn-secondary btn-xs" data-veh-pv="10">+10</button>
                  </div>
                </div>
              </div>
              <div class="card" style="padding:10px;background:var(--bg-canvas);">
                <div class="small muted">Pilha de Combustível</div>
                <div class="row" style="justify-content:space-between;margin-top:4px;">
                  <strong class="mono" style="font-size:16px;">${state.veiculo.combustivel}d6</strong>
                  <div class="row" style="gap:4px;">
                    <button class="btn btn-secondary btn-xs" id="btn-roll-fuel">Rolar Viagem</button>
                    <button class="btn btn-secondary btn-xs" id="btn-refuel">Encher (5d6)</button>
                  </div>
                </div>
              </div>
            </div>
            <div class="row">
              <button class="btn btn-secondary btn-sm" id="btn-veh-massive">Dano Massivo Veículo (1d8)</button>
              <button class="btn btn-secondary btn-sm" id="btn-circo-soco">Máquina de Soco (Circo)</button>
              <button class="btn btn-secondary btn-sm" id="btn-circo-dardos">Acerte os Dardos (3x)</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 2: EQUIPES & BASE ====================
  function renderGruposView() {
    const team = getTeam(ui.selectedTeamId) || state.equipes[0];
    const members = state.npcs.filter((n) => n.equipeId === team.id && n.papel !== "Agente");
    const sacrifice = team.sacrificioId ? getNpc(team.sacrificioId) : members.find((m) => m.isSacrificio);
    const stigma = getStigma(team.estigmaId);
    const basePlace = getPlace(team.baseId);

    const songOrder = ["franco", "cindy_lopes", "ale", "eloy_furtado", "caio"];
    const songDice = ["—", "+1d4", "+1d6", "+1d8", "+1d10", "+1d12"];

    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Equipes, Sacrifícios &amp; Base</h2>
          <p class="page-desc">Gerencie as 6 equipes do ritual, estoques de água/comida/sucata, deserção e melhorias da base.</p>
        </div>
        <button class="btn btn-primary" id="btn-new-team">+ Nova Equipe</button>
      </div>

      <div class="tabs">
        ${state.equipes.map((t) => {
          const alive = state.npcs.filter((n) => n.equipeId === t.id && n.papel !== "Agente" && n.vivo).length;
          return `
            <button class="tab-btn ${team.id === t.id ? "active" : ""}" data-select-team="${t.id}">
              ${esc(t.nome)} <span class="mono small muted">(${alive})</span>
            </button>
          `;
        }).join("")}
      </div>

      <div class="grid-bento">
        <div class="stack">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title" style="font-size:18px;">${esc(team.nome)}</h3>
                <p class="small muted">${esc(team.subtitulo || "")}</p>
              </div>
              <span class="badge ${team.status === "ativa" ? "badge-green" : team.status === "desertora" ? "badge-red" : ""}">
                ${team.status === "ativa" ? "Equipe Ativa" : team.status === "desertora" ? `Desertora (-${team.desertorPenalidade || 0}d10 / -${team.desertorPenalidade || 0})` : "Eliminada"}
              </span>
            </div>

            <div class="grid-3" style="gap:10px;margin-bottom:14px;">
              <div class="field">
                <label class="field-label">Status da Equipe</label>
                <select class="select" id="sel-team-status">
                  <option value="ativa" ${team.status === "ativa" ? "selected" : ""}>Ativa</option>
                  <option value="desertora" ${team.status === "desertora" ? "selected" : ""}>Desertora</option>
                  <option value="eliminada" ${team.status === "eliminada" ? "selected" : ""}>Eliminada</option>
                </select>
              </div>
              <div class="field">
                <label class="field-label">Estigma da Coroa</label>
                <select class="select" id="sel-team-stigma">
                  <option value="">Indefinido</option>
                  ${D.estigmas.map((s) => `<option value="${s.id}" ${team.estigmaId === s.id ? "selected" : ""}>${esc(s.nome)}</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <label class="field-label">Base Atual</label>
                <select class="select" id="sel-team-base">
                  ${state.lugares.map((l) => `<option value="${l.id}" ${team.baseId === l.id ? "selected" : ""}>${esc(l.nome)}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="card" style="background:var(--bg-canvas);padding:12px;margin-bottom:14px;">
              <div class="row" style="justify-content:space-between;">
                <div>
                  <span class="small muted">Sacrifício Atual:</span>
                  <strong>${sacrifice ? esc(sacrifice.nome) : "Nenhum vivo / Sem vínculo"}</strong>
                  ${stigma ? `<span class="badge badge-red" style="margin-left:6px;">${esc(stigma.nome)}</span>` : ""}
                </div>
                ${basePlace ? `<span class="small muted">Local: <strong>${esc(basePlace.nome)}</strong></span>` : ""}
              </div>
            </div>

            <div class="card-title" style="margin-bottom:8px;">Recursos da Equipe</div>
            <div class="grid-3" style="gap:10px;margin-bottom:14px;">
              ${[
                { key: "agua", label: "Água" },
                { key: "comida", label: "Comida" },
                { key: "sucata", label: "Sucata" }
              ].map((res) => `
                <div class="card" style="padding:10px;background:var(--bg-canvas);">
                  <div class="small muted">${res.label}</div>
                  <div class="row" style="justify-content:space-between;margin-top:4px;">
                    <strong class="mono" style="font-size:18px;">${team.recursos[res.key] || 0}</strong>
                    <div class="row" style="gap:4px;">
                      <button class="btn btn-secondary btn-xs" data-res-adj="${res.key}:-1">-</button>
                      <button class="btn btn-secondary btn-xs" data-res-adj="${res.key}:1">+</button>
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>

            <div class="field">
              <label class="field-label">Notas da Equipe</label>
              <textarea class="textarea" id="txt-team-notes" rows="2">${esc(team.notas || "")}</textarea>
            </div>
          </div>

          ${team.id === "psikolera" ? `
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Música do Diabo (PSIKOLERA)</h3>
                <span class="badge badge-yellow">Bônus Atual: ${songDice[Math.min(state.psikoleraMusica.length, 5)]} de dano</span>
              </div>
              <p class="small muted" style="margin-bottom:10px;">Só pode ser usada de máscara (Hora do Show). Ordem canônica de entrada: 1. Franco, 2. Cindy, 3. Alê, 4. Eloy, 5. Caio.</p>
              <div class="row">
                ${songOrder.map((pid, idx) => {
                  const p = getNpc(pid);
                  const active = state.psikoleraMusica.includes(pid);
                  return `<button class="condition-chip ${active ? "active" : ""}" data-toggle-song="${pid}">${idx + 1}. ${esc(p?.nome || pid)}</button>`;
                }).join("")}
              </div>
            </div>
          ` : ""}

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Membros da Equipe (${members.length})</h3>
              <button class="btn btn-secondary btn-sm" id="btn-consume-team-ration">Consumir 1 Água + 1 Comida/Vivo</button>
            </div>
            ${members.length ? `
              <div class="stack" style="gap:8px;">
                ${members.map((m) => {
                  const eff = getEffectiveSheet(m);
                  return `
                    <div class="attack-row">
                      <div>
                        <div class="row" style="gap:6px;">
                          <strong>${esc(m.nome)}</strong>
                          ${m.isSacrificio ? `<span class="badge badge-red">Sacrifício</span>` : ""}
                          ${!m.vivo ? `<span class="badge">Morto</span>` : m.pv <= eff.pvMax / 2 ? `<span class="badge badge-yellow">Machucado</span>` : `<span class="badge badge-green">Vivo</span>`}
                        </div>
                        <div class="small muted mono">PV ${m.pv}/${eff.pvMax} · Def ${eff.defesa} · VD ${eff.vd}</div>
                      </div>
                      <button class="btn btn-secondary btn-xs" data-open-npc="${m.id}">Abrir Ficha</button>
                    </div>
                  `;
                }).join("")}
              </div>
            ` : `<p class="small muted">Nenhum membro cadastrado nesta equipe ainda. Crie em "NPCs &amp; Fichas".</p>`}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Melhorias da Base</h3>
            <span class="small muted">${team.melhorias.length} / ${D.melhoriasBase.length} construídas</span>
          </div>
          <div class="stack" style="gap:8px;">
            ${D.melhoriasBase.map((up) => {
              const built = team.melhorias.includes(up.id);
              return `
                <div class="attack-row" style="align-items:flex-start;">
                  <div>
                    <div class="row" style="gap:6px;">
                      <strong>${esc(up.nome)}</strong>
                      <span class="badge ${built ? "badge-green" : ""}">${esc(up.custo)}</span>
                    </div>
                    <p class="small muted" style="margin-top:2px;">${esc(up.beneficio)}</p>
                  </div>
                  <button class="btn ${built ? "btn-secondary" : "btn-primary"} btn-xs" data-toggle-upgrade="${up.id}">
                    ${built ? "Remover" : "Construir"}
                  </button>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 3: NPCS & FICHAS ====================
  function getFilteredNpcs() {
    return state.npcs.filter((n) => {
      if (ui.npcFilterTeam === "agentes") {
        if (n.papel !== "Agente") return false;
      } else if (ui.npcFilterTeam !== "todos") {
        if (n.equipeId !== ui.npcFilterTeam) return false;
      }
      if (ui.npcFilterStatus === "vivos" && !n.vivo) return false;
      if (ui.npcFilterStatus === "mortos" && n.vivo) return false;
      if (ui.npcFilterStatus === "sacrificios" && !n.isSacrificio) return false;
      if (ui.npcFilterStatus === "machucados") {
        const eff = getEffectiveSheet(n);
        if (!n.vivo || n.pv > eff.pvMax / 2) return false;
      }
      if (ui.npcFilterSearch) {
        const q = ui.npcFilterSearch.toLowerCase();
        if (!`${n.nome} ${n.subtitulo} ${n.papel}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }

  function getNpcMeta(npc) {
    const ref = D.npcs.find((x) => x.id === npc.id) || {};
    const eff = getEffectiveSheet(npc);
    const codinome = npc.formaAlternativaAtiva && npc.formaAlternativa
      ? npc.formaAlternativa.nome
      : (npc.codinome || ref.codinome || eff.nome);
    return {
      codinome,
      epigrafe: npc.epigrafe || ref.epigrafe || npc.subtitulo || "",
      epigrafeDestaque: npc.epigrafeDestaque || ref.epigrafeDestaque || ""
    };
  }

  function renderHexSilhouetteSVG(className = "hex-sheet-silhouette") {
    return `
      <svg class="${className}" viewBox="0 0 260 300" fill="none" aria-hidden="true">
        <path d="M130 14 L152 46 L186 30 L178 68 L216 74 L194 108 L228 134 L192 158 L206 196 L168 196 L176 238 L130 220 L84 238 L92 196 L54 196 L68 158 L32 134 L66 108 L44 74 L82 68 L74 30 L108 46 Z" stroke="currentColor" stroke-width="2.2" stroke-opacity="0.55" fill="currentColor" fill-opacity="0.06"/>
        <path d="M74 128 C78 86, 102 62, 130 62 C158 62, 182 86, 186 128 L194 252 L66 252 Z" stroke="currentColor" stroke-width="1.8" stroke-opacity="0.45"/>
        <polygon points="94,116 118,124 104,132" fill="currentColor" fill-opacity="0.75"/>
        <polygon points="166,116 142,124 156,132" fill="currentColor" fill-opacity="0.75"/>
        <path d="M112 156 L116 198 M124 152 L126 206 M136 152 L134 206 M148 156 L144 198" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.5"/>
      </svg>
    `;
  }

  function renderAttributeWheelSVG(npc, eff) {
    const attrs = [
      { key: "agi", abbr: "AGI", name: "AGILIDADE", cx: 170, cy: 66 },
      { key: "for", abbr: "FOR", name: "FORÇA", cx: 74, cy: 136 },
      { key: "int", abbr: "INT", name: "INTELECTO", cx: 266, cy: 136 },
      { key: "pre", abbr: "PRE", name: "PRESENÇA", cx: 108, cy: 252 },
      { key: "vig", abbr: "VIG", name: "VIGOR", cx: 232, cy: 252 }
    ];

    const hexPoints = (cx, cy, r) => {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 180) * (60 * i - 90);
        pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
      }
      return pts.join(" ");
    };

    return `
      <svg class="hex-attr-wheel" viewBox="0 0 340 326" role="group" aria-label="Atributos de ${esc(eff.nome)}">
        <defs>
          <radialGradient id="hexWheelCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#E01128" stop-opacity="0.92" />
            <stop offset="72%" stop-color="#8A0817" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#4A040C" stop-opacity="0.98" />
          </radialGradient>
        </defs>

        <!-- Anel espinhoso de ligação -->
        <circle cx="170" cy="170" r="102" fill="none" stroke="#E01128" stroke-width="5" stroke-opacity="0.32" />
        <circle cx="170" cy="170" r="96" fill="none" stroke="#E01128" stroke-width="1.6" stroke-dasharray="7 5" stroke-opacity="0.72" />
        <polygon points="170,66 266,136 232,252 108,252 74,136" fill="none" stroke="#E01128" stroke-width="1.5" stroke-opacity="0.45" />
        <path d="M170 46 L176 58 L170 70 M292 132 L280 140 L266 136 M250 278 L236 264 L232 252 M90 278 L104 264 L108 252 M48 132 L60 140 L74 136" stroke="#E01128" stroke-width="2" stroke-linecap="round" stroke-opacity="0.75" fill="none" />

        <!-- Medalhão central ATRIBUTOS -->
        <circle cx="170" cy="170" r="44" fill="url(#hexWheelCore)" stroke="#FF3950" stroke-width="2" />
        <circle cx="170" cy="170" r="39" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="1.5" />
        <text x="170" y="175" text-anchor="middle" font-family="Metal Mania, Cinzel, serif" font-size="14.5" letter-spacing="1" fill="#0E0608">ATRIBUTOS</text>

        <!-- Nós hexagonais clicáveis -->
        ${attrs.map((a) => {
          const val = npc.atributos[a.key] ?? 0;
          const rollPayload = `${val}:0:${esc(npc.nome)} · ${a.abbr}:21`;
          return `
            <g class="hex-attr-node" role="button" tabindex="0" aria-label="Rolar ${a.name} (${val})" data-roll-op="${rollPayload}">
              <polygon class="node-hex" points="${hexPoints(a.cx, a.cy, 41)}" />
              <polygon points="${hexPoints(a.cx, a.cy, 36)}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1" />
              <text class="node-val" x="${a.cx}" y="${a.cy - 6}" text-anchor="middle">${val}</text>
              <text class="node-name" x="${a.cx}" y="${a.cy + 7}" text-anchor="middle">${a.name}</text>
              <text class="node-abbr" x="${a.cx}" y="${a.cy + 22}" text-anchor="middle">${a.abbr}</text>
            </g>
          `;
        }).join("")}
      </svg>
    `;
  }

  function renderHexBannerCards(npc, eff, opts = {}) {
    const { showActions = true, maxItems = null } = opts;
    const attackCards = eff.ataques.map((atk, idx) => {
      const totalAtkBonus = atk.bonus + eff.atkBonusExtra;
      const hasRoll = atk.dice > 0 || atk.bonus > 0;
      return `
        <article class="hex-ability-card hex-weapon-card">
          <div class="hex-banner-head">
            <span class="hex-banner-title">${esc(atk.nome)}</span>
            <span class="hex-banner-meta">${esc(atk.alcance)}${atk.critMin <= 20 ? ` · ${atk.critMin}/x${atk.critMult}` : ""}</span>
          </div>
          <div class="hex-banner-body">
            <div class="mono small" style="color:#F5ECE2;">
              ${hasRoll ? `${atk.dice}d20+${totalAtkBonus} · ` : ""}${esc(atk.dano)} ${esc(atk.tipo)}
              ${atk.extra ? `<span style="color:#FFB6BE;"> · ${esc(atk.extra)}</span>` : ""}
            </div>
            ${showActions ? `
              <div class="hex-weapon-footer">
                <span class="small" style="color:#BCA9AC;">Clique para rolar</span>
                <div class="row" style="gap:6px;">
                  ${hasRoll ? `<button class="btn btn-primary btn-xs" data-roll-op="${atk.dice}:${totalAtkBonus}:${esc(npc.nome)} · Ataque ${esc(atk.nome)}:${atk.critMin || 20}">Ataque</button>` : ""}
                  <button class="btn btn-secondary btn-xs" data-roll-dmg="${idx}:0">Dano</button>
                  ${atk.critMin <= 20 ? `<button class="btn btn-danger-soft btn-xs" data-roll-dmg="${idx}:1">Crítico</button>` : ""}
                </div>
              </div>
            ` : ""}
          </div>
        </article>
      `;
    });

    const abilityCards = eff.habilidades.map((h) => {
      const isHighlight = h.tipo === "Intenção" || /sangue|mutilador|colosso|predador/i.test(h.nome);
      return `
        <article class="hex-ability-card ${isHighlight ? "is-crimson" : ""}">
          <div class="hex-banner-head">
            <span class="hex-banner-title">${esc(h.nome)}</span>
            <span class="hex-banner-meta">${esc(h.tipo)}</span>
          </div>
          <div class="hex-banner-body">
            <p>${esc(h.desc)}</p>
          </div>
        </article>
      `;
    });

    const combined = [...abilityCards, ...attackCards];
    return (maxItems ? combined.slice(0, maxItems) : combined).join("");
  }

  function openHexShowcaseModal(npc) {
    const eff = getEffectiveSheet(npc);
    const meta = getNpcMeta(npc);
    const team = getTeam(npc.equipeId);
    const stigma = npc.isSacrificio ? getStigma(npc.estigmaId) : null;

    openModal(`
      <div class="hex-showcase">
        ${renderHexSilhouetteSVG("hex-showcase-silhouette")}
        <div class="hex-showcase-top">
          <div>
            <div class="hex-sheet-kicker">${esc(team?.nome || "Ameaça")} · ${esc(npc.nome)} · VD ${eff.vd}</div>
            <h2 class="hex-sheet-title" style="font-size:clamp(34px,4vw,52px);">${esc(meta.codinome)}</h2>
            <p class="hex-epitaph">
              ${esc(meta.epigrafe)}
              ${meta.epigrafeDestaque ? `<span class="hex-epitaph-blood"> ${esc(meta.epigrafeDestaque)}</span>` : ""}
            </p>
          </div>
          <div class="row">
            ${stigma ? `<span class="badge badge-red">Estigma: ${esc(stigma.nome)}</span>` : ""}
            ${npc.formaAlternativaAtiva ? `<span class="badge badge-yellow">Forma Suprema</span>` : ""}
            <button class="btn btn-secondary btn-sm" onclick="window.closeHexModal()">Fechar</button>
          </div>
        </div>

        <div class="hex-showcase-grid">
          <div>
            ${renderAttributeWheelSVG(npc, eff)}
          </div>
          <div class="hex-banner-stack">
            ${renderHexBannerCards(npc, eff, { showActions: true, maxItems: 5 })}
          </div>
          <div class="hex-showcase-side">
            <div class="hex-vital-label">Estado Vital</div>
            <div class="hex-vital-num">${npc.pv} / ${eff.pvMax} <span class="small" style="color:#B9A7AA;">PV</span></div>
            <div class="hex-hp-track"><div class="hex-hp-fill ${!npc.vivo || npc.pv === 0 ? "morrendo" : npc.pv <= eff.pvMax / 2 ? "machucado" : ""}" style="width:${eff.pvMax > 0 ? Math.max(0, Math.min(100, Math.round((npc.pv / eff.pvMax) * 100))) : 0}%"></div></div>
            <div class="row" style="justify-content:space-between;">
              <span class="small" style="color:#B9A7AA;">Defesa</span>
              <strong class="mono">${eff.defesa}</strong>
            </div>
            <div class="row" style="justify-content:space-between;">
              <span class="small" style="color:#B9A7AA;">PE / PD</span>
              <strong class="mono">${npc.pe} / ${npc.peMax}</strong>
            </div>
            <div class="row" style="justify-content:space-between;">
              <span class="small" style="color:#B9A7AA;">Deslocamento</span>
              <strong class="mono">${esc(eff.deslocamento)}</strong>
            </div>
            ${eff.resistenciasDano ? `<div class="small" style="color:#FF7B89;">RD: ${esc(eff.resistenciasDano)}</div>` : ""}
            ${npc.condicoes.length ? `
              <div class="row" style="gap:4px;margin-top:4px;">
                ${npc.condicoes.map((c) => `<span class="badge badge-red">${esc(c)}</span>`).join("")}
              </div>
            ` : ""}
          </div>
        </div>

        <div class="hex-showcase-watermark">
          <span>Hexatombe · Transmissão do Outro Lado</span>
          <span>Ordem Paranormal</span>
        </div>
      </div>
    `, { showcase: true });

    const panel = document.getElementById("modal-panel");
    panel?.querySelectorAll("[data-roll-op]").forEach((el) => {
      const triggerRoll = () => {
        const [dice, bonus, label, critMin] = el.dataset.rollOp.split(":");
        rollOP(parseInt(dice, 10), parseInt(bonus, 10), label, parseInt(critMin || "21", 10), eff.desertorMalus, eff.isDesertor);
      };
      el.addEventListener("click", triggerRoll);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          triggerRoll();
        }
      });
    });

    panel?.querySelectorAll("[data-roll-dmg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [idx, isCrit] = btn.dataset.rollDmg.split(":");
        const atk = eff.ataques[parseInt(idx, 10)];
        if (atk) rollDamage(atk, npc, isCrit === "1");
      });
    });
  }

  function renderFichasView() {
    const filtered = getFilteredNpcs();
    const npc = getNpc(ui.selectedNpcId) || filtered[0] || state.npcs[0];
    const eff = getEffectiveSheet(npc);
    const meta = getNpcMeta(npc);
    const team = getTeam(npc.equipeId);
    const pct = eff.pvMax > 0 ? Math.max(0, Math.min(100, Math.round((npc.pv / eff.pvMax) * 100))) : 0;
    const hpClass = !npc.vivo || npc.pv === 0 ? "morrendo" : npc.pv <= eff.pvMax / 2 ? "machucado" : "";
    const isAwakened = Boolean(npc.formaAlternativaAtiva || npc.horaDoShowAtiva);
    const shouldAnimateSheet = ui.lastRenderedNpcId !== npc.id;
    ui.lastRenderedNpcId = npc.id;

    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">NPCs, Fichas &amp; Rolagens</h2>
          <p class="page-desc">Visualização estilo Hexatombe — clique na roda de atributos, perícias, ataques ou danos para rolar.</p>
        </div>
        <button class="btn btn-primary" id="btn-open-new-npc">+ Novo NPC / Ameaça</button>
      </div>

      <div class="card" style="padding:12px 14px;margin-bottom:16px;">
        <div class="row" style="gap:10px;">
          <input class="input" id="npc-search" placeholder="Buscar nome ou papel..." value="${esc(ui.npcFilterSearch)}" style="max-width:240px;" />
          <select class="select" id="npc-filter-team" style="width:auto;">
            <option value="todos" ${ui.npcFilterTeam === "todos" ? "selected" : ""}>Todas as Equipes</option>
            ${state.equipes.map((t) => `<option value="${t.id}" ${ui.npcFilterTeam === t.id ? "selected" : ""}>${esc(t.nome)}</option>`).join("")}
            <option value="agentes" ${ui.npcFilterTeam === "agentes" ? "selected" : ""}>Agentes (Consciências)</option>
            <option value="ameacas" ${ui.npcFilterTeam === "ameacas" ? "selected" : ""}>Ameaças &amp; Fauna</option>
          </select>
          <select class="select" id="npc-filter-status" style="width:auto;">
            <option value="todos" ${ui.npcFilterStatus === "todos" ? "selected" : ""}>Todos os Status</option>
            <option value="vivos" ${ui.npcFilterStatus === "vivos" ? "selected" : ""}>Somente Vivos</option>
            <option value="machucados" ${ui.npcFilterStatus === "machucados" ? "selected" : ""}>Machucados</option>
            <option value="sacrificios" ${ui.npcFilterStatus === "sacrificios" ? "selected" : ""}>Sacrifícios</option>
            <option value="mortos" ${ui.npcFilterStatus === "mortos" ? "selected" : ""}>Mortos</option>
          </select>
          <span class="small muted mono" style="margin-left:auto;">${filtered.length} fichas</span>
        </div>
      </div>

      <div class="split-layout">
        <div class="roster-list">
          ${filtered.map((item) => {
            const iEff = getEffectiveSheet(item);
            const iTeam = getTeam(item.equipeId);
            const iPct = iEff.pvMax > 0 ? Math.max(0, Math.min(100, Math.round((item.pv / iEff.pvMax) * 100))) : 0;
            const iHpCls = !item.vivo || item.pv === 0 ? "morrendo" : item.pv <= iEff.pvMax / 2 ? "machucado" : "";
            return `
              <button class="roster-item ${npc.id === item.id ? "active" : ""} ${!item.vivo ? "dead" : ""}" data-select-npc="${item.id}">
                <div class="row" style="justify-content:space-between;gap:6px;">
                  <strong>${esc(item.nome)}</strong>
                  <span class="mono small muted">VD ${iEff.vd}</span>
                </div>
                <div class="row" style="gap:4px;margin-top:3px;">
                  <span class="small muted">${esc(iTeam ? iTeam.nome : "Ameaça")}</span>
                  ${item.isSacrificio ? `<span class="badge badge-red">Sacrifício</span>` : ""}
                  ${item.formaAlternativaAtiva ? `<span class="badge badge-yellow">Suprema</span>` : ""}
                  ${item.horaDoShowAtiva ? `<span class="badge badge-yellow">Máscara</span>` : ""}
                  ${!item.vivo ? `<span class="badge">Morto</span>` : ""}
                </div>
                <div class="row" style="justify-content:space-between;margin-top:5px;">
                  <span class="mono small">PV ${item.pv}/${iEff.pvMax}</span>
                  <span class="mono small muted">Def ${iEff.defesa}</span>
                </div>
                <div class="hp-bar-track"><div class="hp-bar-fill ${iHpCls}" style="width:${iPct}%"></div></div>
              </button>
            `;
          }).join("") || `<div class="card small muted">Nenhum NPC encontrado com estes filtros.</div>`}
        </div>

        <section class="hex-sheet ${isAwakened ? "is-awakened" : ""} ${!npc.vivo ? "is-dead" : ""} ${shouldAnimateSheet ? "hex-sheet-enter" : ""}">
          ${renderHexSilhouetteSVG()}

          <header class="hex-sheet-hero">
            <div>
              <div class="hex-sheet-kicker">${esc(team?.nome || "Ameaça")} · ${esc(npc.nome)} · ${esc(eff.tipo)} · VD ${eff.vd} · ${esc(eff.deslocamento)}</div>
              <h3 class="hex-sheet-title">${esc(meta.codinome)}</h3>
              <p class="hex-epitaph">
                ${esc(meta.epigrafe)}
                ${meta.epigrafeDestaque ? `<span class="hex-epitaph-blood"> ${esc(meta.epigrafeDestaque)}</span>` : ""}
              </p>
              <div class="row" style="gap:6px;margin-top:10px;">
                <span class="badge ${npc.vivo ? "badge-green" : "badge-red"}">${npc.vivo ? "Vivo" : "Morto"}</span>
                ${npc.isSacrificio ? `<span class="badge badge-red">Sacrifício · ${esc(getStigma(npc.estigmaId)?.nome || "")}</span>` : ""}
                ${eff.isDesertor ? `<span class="badge badge-red">Desertor (-1d20, -${eff.desertorMalus})</span>` : ""}
                ${npc.formaAlternativaAtiva ? `<span class="badge badge-yellow">Intenção Desperta</span>` : ""}
                ${npc.horaDoShowAtiva ? `<span class="badge badge-yellow">Hora do Show</span>` : ""}
              </div>
            </div>

            <div class="hex-sheet-actions">
              <button class="btn btn-primary btn-sm" id="btn-open-showcase" title="Abrir ficha em tela cheia estilo transmissão do Hexatombe">Modo Exibição</button>
              ${npc.formaAlternativa ? `
                <button class="btn ${npc.formaAlternativaAtiva ? "btn-danger-soft" : "btn-secondary"} btn-sm" id="btn-toggle-alt-form">
                  ${npc.formaAlternativaAtiva ? "Forma Normal" : "Despertar Forma Suprema"}
                </button>
              ` : ""}
              ${npc.horaDoShow ? `
                <button class="btn ${npc.horaDoShowAtiva ? "btn-danger-soft" : "btn-secondary"} btn-sm" id="btn-toggle-mask">
                  ${npc.horaDoShowAtiva ? "Tirar Máscara" : "Vestir Máscara"}
                </button>
              ` : ""}
              <button class="btn btn-secondary btn-sm" id="btn-add-to-combat">+ Combate</button>
              <button class="btn btn-secondary btn-sm" id="btn-toggle-alive">${npc.vivo ? "Marcar Morto" : "Reviver"}</button>
            </div>
          </header>

          <div class="hex-sheet-core">
            <!-- Coluna Esquerda: Roda Pentagrama + Vitais -->
            <div class="hex-left-col">
              <div class="hex-wheel-wrap">
                ${renderAttributeWheelSVG(npc, eff)}
                <div class="hex-wheel-hint">Clique em um hexágono para rolar atributo</div>
              </div>

              <div class="hex-vitals-hud">
                <div class="hex-vital-card">
                  <div class="hex-vital-head">
                    <span class="hex-vital-label">Pontos de Vida</span>
                    <span class="mono small" style="color:#B9A7AA;">Machucado ${Math.floor(eff.pvMax / 2)}</span>
                  </div>
                  <div class="row" style="justify-content:space-between;">
                    <span class="hex-vital-num">${npc.pv} <span class="small" style="color:#A99B9D;">/ ${eff.pvMax}</span></span>
                    ${npc.pvTemp > 0 ? `<span class="badge badge-blue">+${npc.pvTemp} temp</span>` : ""}
                  </div>
                  <div class="hex-hp-track"><div class="hex-hp-fill ${hpClass}" style="width:${pct}%"></div></div>
                  <div class="row" style="gap:4px;">
                    <button class="btn btn-secondary btn-xs" data-pv-adj="-10">-10</button>
                    <button class="btn btn-secondary btn-xs" data-pv-adj="-5">-5</button>
                    <button class="btn btn-secondary btn-xs" data-pv-adj="-1">-1</button>
                    <button class="btn btn-secondary btn-xs" data-pv-adj="1">+1</button>
                    <button class="btn btn-secondary btn-xs" data-pv-adj="5">+5</button>
                    <button class="btn btn-secondary btn-xs" data-pv-adj="10">+10</button>
                  </div>
                </div>

                <div class="hex-mini-grid">
                  <div class="hex-vital-card">
                    <div class="hex-vital-label">Defesa</div>
                    <div class="hex-vital-num" style="margin-top:2px;">${eff.defesa}</div>
                    <div class="small" style="color:#B9A7AA;">${eff.resistenciasDano ? `RD: ${esc(eff.resistenciasDano)}` : "Sem RD fixa"}</div>
                    ${eff.vulnerabilidades ? `<div class="small" style="color:#FF5B6E;">Vuln: ${esc(eff.vulnerabilidades)}</div>` : ""}
                  </div>
                  <div class="hex-vital-card">
                    <div class="hex-vital-label">PE / PD</div>
                    <div class="hex-vital-num" style="margin-top:2px;">${npc.pe} <span class="small" style="color:#A99B9D;">/ ${npc.peMax}</span></div>
                    <div class="row" style="gap:4px;margin-top:6px;">
                      <button class="btn btn-secondary btn-xs" data-pe-adj="-3">-3</button>
                      <button class="btn btn-secondary btn-xs" data-pe-adj="-1">-1</button>
                      <button class="btn btn-secondary btn-xs" data-pe-adj="1">+1</button>
                      <button class="btn btn-secondary btn-xs" data-pvtemp-adj="5">+5T</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Coluna Direita: Banners de Habilidades & Ataques -->
            <div class="hex-right-col">
              <div class="hex-section-kicker">
                <span>Poderes, Habilidades &amp; Arsenal</span>
                <span class="mono small" style="color:#A99B9D;">${eff.habilidades.length} hab · ${eff.ataques.length} atq</span>
              </div>
              <div class="hex-banner-stack">
                ${renderHexBannerCards(npc, eff, { showActions: true })}
              </div>

              ${npc.aliadoInfo ? `
                <div class="hex-vital-card" style="margin-top:4px;">
                  <div class="row" style="justify-content:space-between;">
                    <strong class="hex-vital-label">Como Aliado</strong>
                    <button class="btn btn-secondary btn-xs" data-roll-ally="${esc(npc.nome)}">Testar Aliado em Perigo (1d6)</button>
                  </div>
                  <p class="small" style="color:#C9B9BB;margin-top:4px;">${esc(npc.aliadoInfo)}</p>
                </div>
              ` : ""}
            </div>
          </div>

          <!-- Controles Táticos, Sentidos, Perícias, Condições & Notas -->
          <div class="hex-sheet-details">
            <div class="grid-3" style="gap:10px;">
              <div class="field">
                <label class="field-label" style="color:#C9B9BB;">Equipe</label>
                <select class="select" id="sel-npc-team">
                  ${state.equipes.map((t) => `<option value="${t.id}" ${npc.equipeId === t.id ? "selected" : ""}>${esc(t.nome)}</option>`).join("")}
                  <option value="ameacas" ${npc.equipeId === "ameacas" ? "selected" : ""}>Ameaças / Fauna</option>
                </select>
              </div>
              <div class="field">
                <label class="field-label" style="color:#C9B9BB;">Localização Atual</label>
                <select class="select" id="sel-npc-place">
                  ${state.lugares.map((l) => `<option value="${l.id}" ${npc.lugarId === l.id ? "selected" : ""}>${esc(l.nome)}</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <label class="field-label" style="color:#C9B9BB;">Sobrevivência &amp; Duelo</label>
                <div class="row" style="gap:6px;">
                  <button class="condition-chip ${npc.aguaHoje ? "active" : ""}" style="${npc.aguaHoje ? "background:var(--blue-bg);border-color:var(--blue-border);color:var(--blue-ink);" : ""}" id="btn-npc-agua">Água</button>
                  <button class="condition-chip ${npc.comidaHoje ? "active" : ""}" style="${npc.comidaHoje ? "background:var(--green-bg);border-color:var(--green-border);color:var(--green-ink);" : ""}" id="btn-npc-comida">Comida</button>
                  ${npc.horaDoShowAtiva ? `<span class="mono small" style="color:#C9B9BB;">Máscara ${npc.mascaraPv}/5</span>` : ""}
                  <input class="input small" id="inp-batalha-int" placeholder="Batalha de Intenções..." value="${esc(npc.batalhaIntencoesCom || "")}" style="flex:1;min-width:120px;" />
                </div>
              </div>
            </div>

            <div class="grid-2" style="gap:14px;">
              <div>
                <div class="hex-vital-label" style="margin-bottom:8px;">Sentidos &amp; Testes de Resistência</div>
                <div class="row" style="gap:6px;">
                  ${[...eff.sentidos, ...eff.resistenciasTestes].map((s) => `
                    <button class="roll-pill" data-roll-op="${s.dice}:${s.bonus}:${esc(npc.nome)} · ${esc(s.nome)}:21">
                      <span>${esc(s.nome)}</span>
                      <span class="mono">${s.dice}d20${s.bonus >= 0 ? "+" + s.bonus : s.bonus}</span>
                    </button>
                  `).join("")}
                </div>
              </div>
              <div>
                <div class="hex-vital-label" style="margin-bottom:8px;">Perícias</div>
                <div class="row" style="gap:6px;">
                  ${eff.pericias.length ? eff.pericias.map((p) => `
                    <button class="roll-pill" data-roll-op="${p.dice}:${p.bonus}:${esc(npc.nome)} · ${esc(p.nome)}:21">
                      <span>${esc(p.nome)}</span>
                      <span class="mono">${p.dice}d20${p.bonus >= 0 ? "+" + p.bonus : p.bonus}</span>
                    </button>
                  `).join("") : `<span class="small" style="color:#9E8C8E;">Sem perícias listadas.</span>`}
                </div>
              </div>
            </div>

            <div>
              <div class="hex-vital-label" style="margin-bottom:8px;">Condições Ativas</div>
              <div class="row" style="gap:6px;">
                ${CONDICOES_LISTA.map((c) => `
                  <button class="condition-chip ${npc.condicoes.includes(c) ? "active" : ""}" data-toggle-cond="${c}">${esc(c)}</button>
                `).join("")}
              </div>
            </div>

            <div class="field">
              <label class="field-label" style="color:#C9B9BB;">Notas do Mestre para ${esc(npc.nome)}</label>
              <textarea class="textarea" id="txt-npc-notes" rows="2" placeholder="Anotações de cena, segredos, pistas ou alvos memorizados...">${esc(npc.notas || "")}</textarea>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  // ==================== VIEW 4: LUGARES & ARENA ====================
  function renderLugaresView() {
    const place = getPlace(ui.selectedPlaceId) || state.lugares[0];
    const npcsHere = state.npcs.filter((n) => n.lugarId === place.id && n.papel !== "Agente");
    const teamsBasedHere = state.equipes.filter((t) => t.baseId === place.id);
    const livingMoveable = state.npcs.filter((n) => n.vivo && n.papel !== "Agente" && n.lugarId !== place.id);

    const colorByState = {
      seguro: { fill: "var(--green-bg)", stroke: "var(--green-ink)" },
      neutro: { fill: "var(--bg-surface)", stroke: "var(--ink-secondary)" },
      hostil: { fill: "var(--yellow-bg)", stroke: "var(--yellow-ink)" },
      corrompido: { fill: "var(--red-bg)", stroke: "var(--red-ink)" },
      destruido: { fill: "var(--ash-bg)", stroke: "var(--ink-muted)" }
    };

    const lines = [];
    const seen = new Set();
    state.lugares.forEach((l) => {
      (l.conexoes || []).forEach((targetId) => {
        const key = [l.id, targetId].sort().join("--");
        if (seen.has(key)) return;
        seen.add(key);
        const target = getPlace(targetId);
        if (target) {
          lines.push(`<line x1="${l.x}%" y1="${l.y}%" x2="${target.x}%" y2="${target.y}%" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4 4" />`);
        }
      });
    });

    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Lugares &amp; Mapa Point-Crawl</h2>
          <p class="page-desc">Acompanhe a posição de grupos e NPCs na arena do Povoado, teste jornadas e marque regiões tomadas pelos espinhos.</p>
        </div>
        <button class="btn btn-primary" id="btn-new-place">+ Novo Lugar</button>
      </div>

      <div class="grid-bento">
        <div class="stack">
          <div class="arena-map-wrap">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--bg-surface);">
              <span class="mono small" style="color:var(--red-ink);font-weight:600;">LIMITES DE ESPINHOS — DIA ${state.day}/6</span>
              <span class="small muted">Clique em um nó para inspecionar</span>
            </div>
            <svg class="arena-svg" viewBox="0 0 800 480" preserveAspectRatio="xMidYMid meet">
              <rect width="800" height="480" fill="var(--bg-canvas)" />
              <ellipse cx="400" cy="240" rx="${Math.max(130, 380 - (state.day - 1) * 36)}" ry="${Math.max(95, 220 - (state.day - 1) * 18)}" fill="none" stroke="var(--red-ink)" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 4" />
              ${lines.map((ln) => {
                // Convert percentage coords to 800x480
                return ln
                  .replace(/x1="([\d.]+)%"/g, (_, v) => `x1="${(parseFloat(v) / 100) * 800}"`)
                  .replace(/x2="([\d.]+)%"/g, (_, v) => `x2="${(parseFloat(v) / 100) * 800}"`)
                  .replace(/y1="([\d.]+)%"/g, (_, v) => `y1="${30 + (parseFloat(v) / 100) * 420}"`)
                  .replace(/y2="([\d.]+)%"/g, (_, v) => `y2="${30 + (parseFloat(v) / 100) * 420}"`);
              }).join("")}
              ${state.lugares.map((l) => {
                const cx = (l.x / 100) * 800;
                const cy = 30 + (l.y / 100) * 420;
                const st = colorByState[l.estado] || colorByState.neutro;
                const countHere = state.npcs.filter((n) => n.lugarId === l.id && n.vivo && n.papel !== "Agente").length;
                const isSel = place.id === l.id;
                return `
                  <g class="map-node" data-select-place="${l.id}">
                    <circle cx="${cx}" cy="${cy}" r="${isSel ? 21 : 17}" fill="${st.fill}" stroke="${isSel ? "var(--accent)" : st.stroke}" stroke-width="${isSel ? 2.5 : 1.5}" opacity="${l.descoberto ? 1 : 0.55}" />
                    <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="13" font-weight="600" font-family="JetBrains Mono, monospace" fill="var(--ink-primary)">${countHere}</text>
                    <text x="${cx}" y="${cy + 33}" text-anchor="middle" font-size="12" font-weight="${isSel ? "700" : "500"}" fill="var(--ink-primary)">${esc(l.nome)}</text>
                  </g>
                `;
              }).join("")}
            </svg>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Todos os Lugares</h3>
              <span class="small muted">Clique para inspecionar</span>
            </div>
            <div class="grid-3" style="gap:8px;">
              ${state.lugares.map((l) => {
                const count = state.npcs.filter((n) => n.lugarId === l.id && n.vivo && n.papel !== "Agente").length;
                return `
                  <button class="roster-item ${place.id === l.id ? "active" : ""}" data-select-place="${l.id}">
                    <div class="row" style="justify-content:space-between;">
                      <strong class="small">${esc(l.nome)}</strong>
                      <span class="mono small">${count}</span>
                    </div>
                    <div class="row" style="gap:4px;margin-top:4px;">
                      <span class="badge">${esc(l.estado)}</span>
                      ${!l.descoberto ? `<span class="badge">Oculto</span>` : ""}
                    </div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="serif" style="font-size:22px;">${esc(place.nome)}</h3>
              <span class="small muted">${esc(place.tipo)}</span>
            </div>
            <button class="btn btn-secondary btn-sm" id="btn-roll-journey">Teste de Jornada (1d6)</button>
          </div>

          <div class="grid-2" style="gap:10px;margin-bottom:12px;">
            <div class="field">
              <label class="field-label">Estado da Área</label>
              <select class="select" id="sel-place-state">
                <option value="seguro" ${place.estado === "seguro" ? "selected" : ""}>Seguro</option>
                <option value="neutro" ${place.estado === "neutro" ? "selected" : ""}>Neutro</option>
                <option value="hostil" ${place.estado === "hostil" ? "selected" : ""}>Hostil</option>
                <option value="corrompido" ${place.estado === "corrompido" ? "selected" : ""}>Corrompido pelo Sangue</option>
                <option value="destruido" ${place.estado === "destruido" ? "selected" : ""}>Tomado pelos Espinhos</option>
              </select>
            </div>
            <div class="field">
              <label class="field-label">Exploração</label>
              <button class="btn btn-secondary" id="btn-toggle-discovered">${place.descoberto ? "Descoberto pelo Grupo" : "Ainda Não Explorado"}</button>
            </div>
          </div>

          <div class="field" style="margin-bottom:14px;">
            <label class="field-label">Descrição &amp; Notas do Lugar</label>
            <textarea class="textarea" id="txt-place-desc" rows="3">${esc(place.descricao || "")}</textarea>
          </div>

          ${teamsBasedHere.length ? `
            <div style="margin-bottom:12px;">
              <div class="small muted" style="margin-bottom:4px;">Bases sediadas aqui:</div>
              <div class="row">${teamsBasedHere.map((t) => `<span class="badge badge-blue">${esc(t.nome)}</span>`).join("")}</div>
            </div>
          ` : ""}

          <div class="card-title" style="margin-bottom:8px;">Presentes neste Local (${npcsHere.length})</div>
          <div class="stack" style="gap:6px;margin-bottom:14px;">
            ${npcsHere.map((n) => `
              <div class="attack-row">
                <div>
                  <strong>${esc(n.nome)}</strong>
                  <span class="small muted">(${esc(getTeam(n.equipeId)?.nome || "Ameaça")})</span>
                  ${!n.vivo ? `<span class="badge">Morto</span>` : ""}
                </div>
                <button class="btn btn-secondary btn-xs" data-open-npc="${n.id}">Ficha</button>
              </div>
            `).join("") || `<p class="small muted">Ninguém neste local no momento.</p>`}
          </div>

          <div class="row">
            <select class="select" id="sel-move-npc-here" style="flex:1;">
              <option value="">Mover um NPC vivo para cá...</option>
              ${livingMoveable.map((n) => `<option value="${n.id}">${esc(n.nome)} (${esc(getPlace(n.lugarId)?.nome || "")})</option>`).join("")}
            </select>
            <button class="btn btn-primary btn-sm" id="btn-move-npc-here">Mover</button>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 5: COMBATE & DADOS ====================
  function renderCombateView() {
    const c = state.combate;
    const addable = state.npcs.filter((n) => n.vivo && !c.participantes.some((p) => p.npcId === n.id));

    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Combate, Iniciativa &amp; Rolador Livre</h2>
          <p class="page-desc">Controle ordem de turnos, efeitos por rodada e rolagem de dados personalizada.</p>
        </div>
        <div class="row">
          <span class="badge badge-red">Rodada ${c.rodada}</span>
          <button class="btn btn-secondary btn-sm" id="btn-sort-init">Ordenar Iniciativa</button>
          <button class="btn btn-primary btn-sm" id="btn-next-turn">Próximo Turno</button>
          <button class="btn btn-danger-soft btn-sm" id="btn-clear-combat">Limpar Cena</button>
        </div>
      </div>

      <div class="grid-bento">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Rastreador de Iniciativa</h3>
            <div class="row">
              <select class="select" id="sel-add-combatant" style="width:210px;">
                <option value="">Adicionar à cena...</option>
                ${addable.map((n) => `<option value="${n.id}">${esc(n.nome)} (VD ${n.vd})</option>`).join("")}
              </select>
              <button class="btn btn-primary btn-sm" id="btn-add-combatant">Adicionar</button>
            </div>
          </div>

          ${c.participantes.length ? `
            <div class="stack" style="gap:8px;">
              ${c.participantes.map((entry, idx) => {
                const npc = getNpc(entry.npcId);
                if (!npc) return "";
                const eff = getEffectiveSheet(npc);
                const isTurn = idx === c.turnoIndex;
                return `
                  <div class="attack-row" style="${isTurn ? "border-color:var(--accent);background:var(--bg-surface);box-shadow:var(--shadow-subtle);" : ""}">
                    <div>
                      <div class="row" style="gap:6px;">
                        <span class="mono badge ${isTurn ? "badge-red" : ""}">Ini ${entry.iniciativa}</span>
                        <strong>${esc(eff.nome)}</strong>
                        ${isTurn ? `<span class="badge badge-yellow">Turno Atual</span>` : ""}
                        ${!npc.vivo ? `<span class="badge">Morto</span>` : ""}
                      </div>
                      <div class="small muted mono" style="margin-top:3px;">
                        PV ${npc.pv}/${eff.pvMax} · Def ${eff.defesa}
                        ${npc.condicoes.length ? ` · ${npc.condicoes.join(", ")}` : ""}
                      </div>
                    </div>
                    <div class="row" style="gap:4px;">
                      <button class="btn btn-secondary btn-xs" data-combat-pv="${npc.id}:-10">-10</button>
                      <button class="btn btn-secondary btn-xs" data-combat-pv="${npc.id}:-5">-5</button>
                      <button class="btn btn-secondary btn-xs" data-combat-pv="${npc.id}:5">+5</button>
                      <button class="btn btn-secondary btn-xs" data-open-npc="${npc.id}">Ficha</button>
                      <button class="btn btn-danger-soft btn-xs" data-remove-combat="${npc.id}">X</button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          ` : `<p class="small muted">Nenhum combatente na cena. Adicione participantes acima ou diretamente na ficha de cada NPC.</p>`}
        </div>

        <div class="stack">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Bandeja de Dados Livre</h3>
            </div>
            <div class="row" style="gap:6px;margin-bottom:10px;">
              ${["1d4", "1d6", "1d8", "1d10", "1d12", "1d20", "2d20kh", "3d20kh", "4d20kh", "1d100"].map((expr) => `
                <button class="btn btn-secondary btn-sm mono" onclick="window.quickRollExpr('${expr}','${expr}')">${expr}</button>
              `).join("")}
            </div>
            <div class="row">
              <input class="input mono" id="free-dice-expr" value="3d20kh+10" style="flex:1;" />
              <button class="btn btn-primary" id="btn-free-roll">Rolar</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Histórico de Rolagens</h3>
              <button class="btn-link small" id="btn-clear-rolls">Limpar</button>
            </div>
            <div class="log-list">
              ${state.rollHistory.map((r) => `
                <div class="log-item">
                  <div>
                    <div class="small"><strong>${esc(r.title)}</strong></div>
                    <div class="mono small muted">${esc(r.detail)}</div>
                  </div>
                  <div class="mono" style="font-size:18px;font-weight:600;color:${r.isCrit ? "var(--red-ink)" : "var(--ink-primary)"};">${r.total}</div>
                </div>
              `).join("") || `<p class="small muted">As rolagens aparecerão aqui.</p>`}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 6: REGRAS & GRIMÓRIO ====================
  function renderGrimorioView() {
    const t = ui.grimorioTab;
    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Regras &amp; Grimório do Hexatombe</h2>
          <p class="page-desc">Consulta rápida dos Arquivos Secretos #2 e #3 durante a sessão.</p>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${t === "mandamentos" ? "active" : ""}" data-grim-tab="mandamentos">Mandamentos &amp; Desertores</button>
        <button class="tab-btn ${t === "estigmas" ? "active" : ""}" data-grim-tab="estigmas">Estigmas &amp; Poderes de Sacrifício</button>
        <button class="tab-btn ${t === "itens" ? "active" : ""}" data-grim-tab="itens">Itens &amp; Recursos</button>
        <button class="tab-btn ${t === "opcionais" ? "active" : ""}" data-grim-tab="opcionais">Regras Opcionais</button>
        <button class="tab-btn ${t === "vd" ? "active" : ""}" data-grim-tab="vd">Tabela de VD (AS3 p.141)</button>
      </div>

      ${t === "mandamentos" ? `
        <div class="grid-2">
          <div class="card">
            <h3 class="card-title" style="margin-bottom:10px;">Os 10 Mandamentos do Hexatombe</h3>
            <div class="stack" style="gap:8px;">
              ${D.mandamentos.map((m) => `
                <div style="border-bottom:1px solid var(--border);padding-bottom:6px;">
                  <strong class="mono" style="color:var(--red-ink);">${m.num}.</strong>
                  <span class="small">${esc(m.text)}</span>
                </div>
              `).join("")}
            </div>
          </div>
          <div class="card">
            <h3 class="card-title" style="margin-bottom:10px;">Regras dos Desertores</h3>
            <div class="stack" style="gap:8px;">
              ${D.desertorRegras.map((r) => `<p class="small">• ${esc(r)}</p>`).join("")}
            </div>
          </div>
        </div>
      ` : ""}

      ${t === "estigmas" ? `
        <div class="grid-2">
          ${D.estigmas.map((s) => `
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">${esc(s.nome)} <span class="small muted">(${esc(s.subtitulo)})</span></h3>
                <span class="badge badge-red">Estigma</span>
              </div>
              <p class="small serif" style="font-style:italic;margin-bottom:6px;">"${esc(s.mandamento)}"</p>
              <p class="small"><strong>Intenção:</strong> ${esc(s.missao)}</p>
              <p class="small"><strong>Recompensa:</strong> ${esc(s.recompensa)}</p>
              <p class="small muted" style="margin-top:6px;"><strong>Poder do Sacrifício:</strong> ${esc(s.poderSacrificio)}</p>
            </div>
          `).join("")}
        </div>
      ` : ""}

      ${t === "itens" ? `
        <div class="card">
          <table class="data-table">
            <thead>
              <tr><th>Item</th><th>Cat.</th><th>Espaços</th><th>Efeito</th></tr>
            </thead>
            <tbody>
              ${D.itensReferencia.map((it) => `
                <tr>
                  <td><strong>${esc(it.nome)}</strong></td>
                  <td class="mono">${esc(it.cat)}</td>
                  <td class="mono">${esc(it.esp)}</td>
                  <td class="small">${esc(it.desc)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      ` : ""}

      ${t === "opcionais" ? `
        <div class="grid-2">
          <div class="card stack">
            <h3 class="card-title">Batalhas de Intenções (AS3 p.120)</h3>
            <p class="small">Acontece em duelos diretos entre duas pessoas sob influência do Sino:</p>
            <p class="small">• Causa <strong>+1d10</strong> pontos de dano do mesmo tipo no alvo da batalha.</p>
            <p class="small">• Reduz qualquer dano sofrido <strong>pela metade</strong>, exceto dano vindo do alvo da batalha.</p>
            <h3 class="card-title" style="margin-top:8px;">Trocas de Recursos (AS3 p.121)</h3>
            <p class="small">• <strong>Informação</strong> (pista pequena sobre rival): custa <strong>1 recurso</strong>.</p>
            <p class="small">• <strong>Segredo</strong> (conflito interno, fraqueza ou regra): custa <strong>3 recursos</strong>.</p>
          </div>
          <div class="card stack">
            <h3 class="card-title">As Máscaras (AS2 p.97)</h3>
            <p class="small">Ativar forma suprema: <strong>1 ação de movimento + 6 SAN</strong> (e 2 SAN por rodada adicional).</p>
            <p class="small">Benefícios: <strong>+20 PV atuais/máx, +10 PE atuais/máx, +10 Defesa</strong>, +5 testes, +5 DT e +2 dados de dano.</p>
            <h3 class="card-title" style="margin-top:8px;">Regras da Paixão (AS3 p.124) &amp; Aliados em Perigo (AS2 p.24)</h3>
            <p class="small">• <strong>Paixão:</strong> no interlúdio, envolvidos ganham 1d8 PV e PE atuais/máx. Se um morrer, o outro perde permanentemente esse bônus. Condição Apaixonado aplica penalidade igual ao bônus contra o amado.</p>
            <p class="small">• <strong>Aliados em Perigo:</strong> ao usar habilidade em risco, role 1d6: Par = intacto; Ímpar = ferido (2 ferimentos na cena = morre).</p>
          </div>
        </div>
      ` : ""}

      ${t === "vd" ? `
        <div class="card">
          <table class="data-table mono">
            <thead>
              <tr><th>Patente</th><th>VD</th><th>Ataque</th><th>Dano Médio</th><th>PV</th><th>Defesa</th><th>Fort / Ref / Von</th><th>DT</th><th>Presença Pert.</th></tr>
            </thead>
            <tbody>
              ${D.tabelas.vdPadrao.map((r) => `
                <tr>
                  <td style="font-family:var(--font-sans);">${esc(r.patente)}</td>
                  <td><strong>${r.vd}</strong></td>
                  <td>${r.atk[0]}d20+${r.atk[1]}</td>
                  <td>${r.dano}</td>
                  <td>${r.pv}</td>
                  <td>${r.def}</td>
                  <td>${r.fort[0]}O+${r.fort[1]} / ${r.ref[0]}O+${r.ref[1]} / ${r.von[0]}O+${r.von[1]}</td>
                  <td>${r.dt}</td>
                  <td>${r.pp}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      ` : ""}
    `;
  }

  // ==================== VIEW 7: LIVROS (LEITOR DE PÁGINAS) ====================
  const BOOKS_STORAGE_KEY = "hexatombe_books_state_v1";

  function getBooksCatalog() {
    if (Array.isArray(window.HEXATOMBE_BOOKS) && window.HEXATOMBE_BOOKS.length) {
      return window.HEXATOMBE_BOOKS;
    }
    return [
      { id: "op", titulo: "Ordem Paranormal RPG", sub: "Livro de Regras v1.3", pages: 332, widePages: [], toc: [] },
      { id: "as2", titulo: "Arquivos Secretos 2", sub: "O Hexatombe & Os Mascarados", pages: 108, widePages: [], toc: [] },
      { id: "as3", titulo: "Arquivos Secretos 3", sub: "PSIKOLERA & Tabela de VD", pages: 142, widePages: [], toc: [] }
    ];
  }

  function loadBookState() {
    const def = {
      bookId: "op",
      pagesByBook: { op: 1, as2: 1, as3: 1 },
      mode: "single",
      zoom: 100,
      tocOpen: true,
      tocFilter: ""
    };
    try {
      const raw = localStorage.getItem(BOOKS_STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        ...def,
        ...parsed,
        pagesByBook: { ...def.pagesByBook, ...(parsed.pagesByBook || {}) },
        tocFilter: ""
      };
    } catch {
      return def;
    }
  }

  let bookState = loadBookState();

  function saveBookState() {
    try {
      localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify({
        bookId: bookState.bookId,
        pagesByBook: bookState.pagesByBook,
        mode: bookState.mode,
        zoom: bookState.zoom,
        tocOpen: bookState.tocOpen
      }));
    } catch {}
  }

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getSelectedBook() {
    const list = getBooksCatalog();
    return list.find((b) => b.id === bookState.bookId) || list[0];
  }

  function getCurrentBookPage(book) {
    const p = parseInt(bookState.pagesByBook[book.id] || 1, 10);
    return Math.max(1, Math.min(book.pages, isNaN(p) ? 1 : p));
  }

  function bookPagePath(bookId, pageNum) {
    return `books/${bookId}/p${String(pageNum).padStart(4, "0")}.webp`;
  }

  function preloadBookPages(book, page) {
    [page - 1, page + 1, page + 2].forEach((p) => {
      if (p >= 1 && p <= book.pages) {
        const img = new Image();
        img.src = bookPagePath(book.id, p);
      }
    });
  }

  function getSpreadPages(book, page) {
    const wide = book.widePages || [];
    if (page <= 1 || wide.includes(page)) return [page];
    const left = page % 2 === 0 ? page : page - 1;
    const right = left + 1;
    if (left <= 1) return [page];
    if (wide.includes(left) || right > book.pages || wide.includes(right)) {
      return [page];
    }
    return [left, right];
  }

  function getCurrentChapterTitle(book, page) {
    const toc = book.toc || [];
    let current = "";
    for (let i = 0; i < toc.length; i++) {
      if (toc[i].page <= page) current = toc[i].title;
      else break;
    }
    return current;
  }

  function getActiveTocIndex(book, page) {
    const toc = book.toc || [];
    let idx = -1;
    for (let i = 0; i < toc.length; i++) {
      if (toc[i].page <= page) idx = i;
      else break;
    }
    return idx;
  }

  function renderBookTocItems(book, page) {
    const toc = book.toc || [];
    const q = (bookState.tocFilter || "").trim().toLowerCase();
    const activeIdx = getActiveTocIndex(book, page);
    const items = toc
      .map((item, idx) => ({ ...item, idx }))
      .filter((item) => !q || item.title.toLowerCase().includes(q));

    if (!items.length) {
      return `<div class="small muted" style="padding:12px;">Nenhum capítulo encontrado.</div>`;
    }
    return items.map((item) => `
      <button class="toc-item lvl-${Math.min(3, item.level || 1)} ${item.idx === activeIdx ? "active" : ""}" data-toc-page="${item.page}" title="${escHtml(item.title)} (p. ${item.page})">
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(item.title)}</span>
        <span class="toc-page">${item.page}</span>
      </button>
    `).join("");
  }

  function renderBookReaderInner(book) {
    const page = getCurrentBookPage(book);
    const mode = bookState.mode;
    const zoom = bookState.zoom;
    const chapter = getCurrentChapterTitle(book, page);
    const isFs = !!document.fullscreenElement;

    let stageHtml = "";
    if (mode === "scroll") {
      const imgs = [];
      for (let p = 1; p <= book.pages; p++) {
        const baseW = (book.widePages || []).includes(p) ? 1020 : 720;
        const w = Math.round((baseW * zoom) / 100);
        imgs.push(`
          <div class="books-scroll-item" data-scroll-page="${p}">
            <img class="books-page-img" src="${bookPagePath(book.id, p)}" alt="${escHtml(book.titulo)} — Página ${p}" loading="lazy" decoding="async" style="width:${w}px;" />
            <span class="books-scroll-label">Página ${p} / ${book.pages}</span>
          </div>
        `);
      }
      stageHtml = imgs.join("");
    } else {
      const pagesToShow = mode === "spread" ? getSpreadPages(book, page) : [page];
      const isSpreadPair = pagesToShow.length === 2;
      const baseW = isSpreadPair ? 520 : ((book.widePages || []).includes(pagesToShow[0]) ? 1040 : 740);
      const w = Math.round((baseW * zoom) / 100);

      stageHtml = `
        <button class="books-stage-nav prev" data-book-nav="-1" ${page <= 1 ? "disabled" : ""} title="Página anterior (←)">&#8249;</button>
        <div class="books-pages-wrap ${isSpreadPair ? "is-spread" : ""}">
          ${pagesToShow.map((p) => `
            <img class="books-page-img" data-page-click="1" src="${bookPagePath(book.id, p)}" alt="${escHtml(book.titulo)} — Página ${p}" style="width:${w}px;" />
          `).join("")}
        </div>
        <button class="books-stage-nav next" data-book-nav="1" ${page >= book.pages ? "disabled" : ""} title="Próxima página (→)">&#8250;</button>
      `;
    }

    return `
      <div class="books-toolbar">
        <button class="btn btn-secondary btn-sm" id="btn-books-toggle-sidebar" title="Mostrar ou ocultar lista e sumário">
          ${bookState.tocOpen ? "Ocultar Sumário" : "Mostrar Sumário"}
        </button>

        <div class="books-toolbar-group">
          <button class="btn btn-secondary btn-sm" data-book-nav="-1" ${page <= 1 ? "disabled" : ""} title="Página anterior (←)">&larr;</button>
          <input type="number" class="input books-page-input" id="books-page-input" min="1" max="${book.pages}" value="${page}" aria-label="Página atual" />
          <span class="small muted mono">/ ${book.pages}</span>
          <button class="btn btn-secondary btn-sm" data-book-nav="1" ${page >= book.pages ? "disabled" : ""} title="Próxima página (→)">&rarr;</button>
        </div>

        <div class="books-mode-group" role="group" aria-label="Modo de exibição">
          <button class="books-mode-btn ${mode === "single" ? "active" : ""}" data-book-mode="single">1 Pág</button>
          <button class="books-mode-btn ${mode === "spread" ? "active" : ""}" data-book-mode="spread">2 Págs</button>
          <button class="books-mode-btn ${mode === "scroll" ? "active" : ""}" data-book-mode="scroll">Rolagem</button>
        </div>

        <div class="books-toolbar-group">
          <button class="btn btn-secondary btn-sm" data-book-zoom="-15" title="Diminuir zoom (-)">&minus;</button>
          <button class="btn btn-secondary btn-sm mono" data-book-zoom="reset" title="Resetar zoom (0)">${zoom}%</button>
          <button class="btn btn-secondary btn-sm" data-book-zoom="15" title="Aumentar zoom (+)">+</button>
        </div>

        <span style="flex:1"></span>

        <button class="btn btn-secondary btn-sm" id="btn-books-fullscreen">${isFs ? "Sair Tela Cheia" : "Tela Cheia"}</button>
      </div>

      <div class="books-stage ${mode === "scroll" ? "mode-scroll" : ""}" id="books-stage">
        ${stageHtml}
      </div>

      <div class="books-footer">
        <span class="small mono muted" style="min-width:56px;">p. ${page}</span>
        <input type="range" class="books-slider" id="books-slider" min="1" max="${book.pages}" value="${page}" aria-label="Navegar páginas" />
        <span class="books-chapter-label" title="${escHtml(chapter || book.titulo)}">${escHtml(chapter || book.titulo)}</span>
      </div>
    `;
  }

  function renderLivrosView() {
    const books = getBooksCatalog();
    const sel = getSelectedBook();
    const page = getCurrentBookPage(sel);

    return `
      <div class="books-layout ${bookState.tocOpen ? "" : "sidebar-collapsed"}" id="books-layout">
        <aside class="books-sidebar">
          <div class="books-list">
            ${books.map((b) => `
              <button class="book-card ${b.id === sel.id ? "active" : ""}" data-book="${b.id}">
                <img class="book-cover-thumb" src="books/${b.id}/cover.webp" alt="Capa ${escHtml(b.titulo)}" loading="lazy" />
                <div class="book-card-info">
                  <strong>${escHtml(b.titulo)}</strong>
                  <span class="small muted">${escHtml(b.sub)}</span>
                  <div class="book-card-meta">
                    <span class="badge">${b.pages} págs</span>
                    <span class="small mono muted">p. ${getCurrentBookPage(b)}</span>
                  </div>
                </div>
              </button>
            `).join("")}
          </div>

          <div class="books-toc-card">
            <div class="books-toc-header">
              <div class="books-toc-title">Sumário (${(sel.toc || []).length})</div>
              <input type="search" class="input" id="books-toc-filter" placeholder="Filtrar sumário..." value="${escHtml(bookState.tocFilter)}" style="padding:6px 10px;font-size:12.5px;" />
            </div>
            <div class="books-toc" id="books-toc-list">
              ${renderBookTocItems(sel, page)}
            </div>
          </div>
        </aside>

        <section class="books-reader" id="books-reader">
          ${renderBookReaderInner(sel)}
        </section>
      </div>
    `;
  }

  function goToBookPage(deltaOrPage, isAbsolute = false) {
    const book = getSelectedBook();
    const curr = getCurrentBookPage(book);
    let next = curr;
    if (isAbsolute) {
      next = parseInt(deltaOrPage, 10);
    } else {
      const step = bookState.mode === "spread" && Math.abs(deltaOrPage) === 1
        ? (curr === 1 && deltaOrPage > 0 ? 1 : deltaOrPage * 2)
        : deltaOrPage;
      next = curr + step;
    }
    if (isNaN(next)) next = curr;
    next = Math.max(1, Math.min(book.pages, next));

    bookState.pagesByBook[book.id] = next;
    saveBookState();

    const reader = document.getElementById("books-reader");
    if (reader) {
      reader.innerHTML = renderBookReaderInner(book);
      bindBookReaderEvents();
      if (bookState.mode === "scroll") {
        const target = reader.querySelector(`[data-scroll-page="${next}"]`);
        if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }
    const tocList = document.getElementById("books-toc-list");
    if (tocList) {
      tocList.innerHTML = renderBookTocItems(book, next);
      bindBookTocEvents();
    }
    document.querySelectorAll(".book-card").forEach((card) => {
      if (card.dataset.book === book.id) {
        const meta = card.querySelector(".book-card-meta .mono");
        if (meta) meta.textContent = `p. ${next}`;
      }
    });

    preloadBookPages(book, next);
  }

  function bindBookTocEvents() {
    document.querySelectorAll("[data-toc-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToBookPage(btn.dataset.tocPage, true);
      });
    });
  }

  function bindBookReaderEvents() {
    const book = getSelectedBook();
    const toggleBtn = document.getElementById("btn-books-toggle-sidebar");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        bookState.tocOpen = !bookState.tocOpen;
        saveBookState();
        const layout = document.getElementById("books-layout");
        if (layout) layout.classList.toggle("sidebar-collapsed", !bookState.tocOpen);
        toggleBtn.textContent = bookState.tocOpen ? "Ocultar Sumário" : "Mostrar Sumário";
      });
    }

    document.querySelectorAll("[data-book-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToBookPage(parseInt(btn.dataset.bookNav, 10), false);
      });
    });

    const pageInput = document.getElementById("books-page-input");
    if (pageInput) {
      pageInput.addEventListener("change", () => goToBookPage(pageInput.value, true));
      pageInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          goToBookPage(pageInput.value, true);
        }
      });
    }

    const slider = document.getElementById("books-slider");
    if (slider) {
      slider.addEventListener("input", () => {
        const lbl = document.querySelector(".books-footer .mono");
        if (lbl) lbl.textContent = `p. ${slider.value}`;
      });
      slider.addEventListener("change", () => goToBookPage(slider.value, true));
    }

    document.querySelectorAll("[data-book-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bookState.mode = btn.dataset.bookMode;
        saveBookState();
        goToBookPage(getCurrentBookPage(book), true);
      });
    });

    document.querySelectorAll("[data-book-zoom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.bookZoom;
        if (val === "reset") bookState.zoom = 100;
        else bookState.zoom = Math.max(60, Math.min(220, bookState.zoom + parseInt(val, 10)));
        saveBookState();
        goToBookPage(getCurrentBookPage(book), true);
      });
    });

    const fsBtn = document.getElementById("btn-books-fullscreen");
    if (fsBtn) {
      fsBtn.addEventListener("click", () => {
        const reader = document.getElementById("books-reader");
        if (!reader) return;
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else if (reader.requestFullscreen) {
          reader.requestFullscreen().catch(() => {});
        }
      });
    }

    document.querySelectorAll("[data-page-click]").forEach((img) => {
      img.addEventListener("click", (e) => {
        if (bookState.mode === "scroll") return;
        const rect = img.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        goToBookPage(relX < 0.38 ? -1 : 1, false);
      });
    });

    preloadBookPages(book, getCurrentBookPage(book));
  }

  function bindLivrosViewEvents() {
    document.querySelectorAll("[data-book]").forEach((b) => {
      b.addEventListener("click", () => {
        bookState.bookId = b.dataset.book;
        bookState.tocFilter = "";
        saveBookState();
        renderMain();
      });
    });

    const tocFilter = document.getElementById("books-toc-filter");
    if (tocFilter) {
      tocFilter.addEventListener("input", () => {
        bookState.tocFilter = tocFilter.value;
        const book = getSelectedBook();
        const tocList = document.getElementById("books-toc-list");
        if (tocList) {
          tocList.innerHTML = renderBookTocItems(book, getCurrentBookPage(book));
          bindBookTocEvents();
        }
      });
    }

    bindBookTocEvents();
    bindBookReaderEvents();

    if (bookState.mode === "scroll") {
      const book = getSelectedBook();
      const target = document.querySelector(`[data-scroll-page="${getCurrentBookPage(book)}"]`);
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }

  // ==================== MAIN RENDER & EVENT BINDING ====================
  function renderMain() {
    const main = document.getElementById("main-content");
    const viewChanged = ui.lastRenderedView !== ui.view;
    ui.lastRenderedView = ui.view;
    if (ui.view !== "fichas") ui.lastRenderedNpcId = null;

    if (ui.view === "eventos") main.innerHTML = renderEventosView();
    else if (ui.view === "grupos") main.innerHTML = renderGruposView();
    else if (ui.view === "fichas") main.innerHTML = renderFichasView();
    else if (ui.view === "lugares") main.innerHTML = renderLugaresView();
    else if (ui.view === "combate") main.innerHTML = renderCombateView();
    else if (ui.view === "grimorio") main.innerHTML = renderGrimorioView();
    else if (ui.view === "livros") main.innerHTML = renderLivrosView();

    if (viewChanged) {
      main.classList.remove("hex-view-enter");
      void main.offsetWidth;
      main.classList.add("hex-view-enter");
    }
    bindViewEvents();
  }

  function renderAll() {
    document.querySelectorAll(".nav-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === ui.view);
    });
    renderTopbar();
    renderLastRoll();
    renderMain();
  }

  function bindViewEvents() {
    if (ui.view === "livros") bindLivrosViewEvents();
    // Generic roll buttons across views (including SVG attribute nodes)
    document.querySelectorAll("[data-roll-op]").forEach((btn) => {
      const triggerRoll = () => {
        const [dice, bonus, label, critMin] = btn.dataset.rollOp.split(":");
        const npc = ui.view === "fichas" ? getNpc(ui.selectedNpcId) : null;
        const eff = npc ? getEffectiveSheet(npc) : null;
        rollOP(
          parseInt(dice, 10),
          parseInt(bonus, 10),
          label,
          parseInt(critMin || "21", 10),
          eff ? eff.desertorMalus : 0,
          eff ? eff.isDesertor : false
        );
      };
      btn.addEventListener("click", triggerRoll);
      if (btn.tagName.toLowerCase() === "g") {
        btn.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            triggerRoll();
          }
        });
      }
    });

    document.querySelectorAll("[data-open-npc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.selectedNpcId = btn.dataset.openNpc;
        ui.view = "fichas";
        renderAll();
      });
    });

    // View: Eventos
    if (ui.view === "eventos") {
      document.getElementById("sel-day-jump")?.addEventListener("change", (e) => {
        state.day = parseInt(e.target.value, 10);
        addEvent("dia", `Ajuste manual para Dia ${state.day}`, "O mestre alterou o dia atual.");
        saveState();
        renderAll();
      });

      document.querySelectorAll("[data-set-phase]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.phaseIndex = parseInt(btn.dataset.setPhase, 10);
          saveState();
          renderAll();
        });
      });

      document.getElementById("sel-scavenge-dt")?.addEventListener("change", (e) => {
        ui.scavengeDT = e.target.value;
      });

      document.querySelectorAll("[data-gen]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const kind = btn.dataset.gen;
          let title = "";
          let text = "";
          let rollVal = 0;

          if (kind === "enc_base_dia") {
            rollVal = rollDie(8);
            const item = D.tabelas.encontrosDiurnosBase.find((r) => rollVal >= r.min && rollVal <= r.max);
            title = `Encontro Diurno de Base (1d8 = ${rollVal}): ${item.nome}`;
            text = item.efeito;
          } else if (kind === "enc_base_noite") {
            rollVal = rollDie(6);
            const item = D.tabelas.encontrosNoturnosBase.find((r) => rollVal >= r.min && rollVal <= r.max);
            title = `Encontro Noturno de Base (1d6 = ${rollVal}): ${item.nome}`;
            text = item.efeito;
          } else if (kind === "enc_exp_dia") {
            rollVal = rollDie(10);
            const item = D.tabelas.encontrosDiurnosExploracao.find((r) => rollVal >= r.min && rollVal <= r.max);
            title = `Encontro Diurno de Exploração (1d10 = ${rollVal}): ${item.nome}`;
            text = item.efeito;
          } else if (kind === "enc_exp_noite") {
            rollVal = rollDie(8);
            const item = D.tabelas.encontrosNoturnosExploracao.find((r) => rollVal >= r.min && rollVal <= r.max);
            title = `Encontro Noturno de Exploração (1d8 = ${rollVal}): ${item.nome}`;
            text = item.efeito;
          } else if (kind === "jornada") {
            if (state.day === 6) {
              title = "Dia Final — Falha de Jornada";
              text = "No 6º dia, qualquer falha em teste de jornada provoca automaticamente um encontro com uma Criatura Infernal (ex: Arara-infernal ou Felino-infernal)!";
            } else {
              rollVal = rollDie(6);
              const item = D.tabelas.jornadaRuim[rollVal - 1];
              title = `Consequência de Jornada (1d6 = ${rollVal}): ${item.nome}`;
              text = item.efeito;
            }
          } else if (kind === "aliado_perigo") {
            rollVal = rollDie(6);
            const ok = rollVal % 2 === 0;
            title = `Aliado em Perigo (1d6 = ${rollVal}): ${ok ? "Intacto (Par)" : "Ferido (Ímpar)"}`;
            text = ok ? "O aliado segue ileso." : "O aliado se feriu! Se se ferir duas vezes na mesma cena, ele morre.";
          } else if (kind === "recursos") {
            rollVal = rollDie(12);
            const item = D.tabelas.recursos[rollVal - 1];
            const found = ui.scavengeDT === "25" ? item.dt25 : ui.scavengeDT === "20" ? item.dt20 : item.dt15;
            title = `Recurso Encontrado (1d12 = ${rollVal}, Teste ${ui.scavengeDT}+): ${found}`;
            text = `Item obtido ao vasculhar a área.`;
          }

          document.getElementById("gen-result-box").innerHTML = `<strong>${esc(title)}</strong><p class="small muted" style="margin-top:4px;">${esc(text)}</p>`;
          recordRoll(title, rollVal || 6, text);
          addEvent("encontro", title, text);
          renderMain();
          document.getElementById("gen-result-box").innerHTML = `<strong>${esc(title)}</strong><p class="small muted" style="margin-top:4px;">${esc(text)}</p>`;
        });
      });

      document.querySelectorAll("[data-toggle-stigma]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sid = btn.dataset.toggleStigma;
          if (state.intencoesDesbloqueadas.includes(sid)) {
            state.intencoesDesbloqueadas = state.intencoesDesbloqueadas.filter((x) => x !== sid);
          } else {
            state.intencoesDesbloqueadas.push(sid);
          }
          saveState();
          renderMain();
        });
      });

      document.getElementById("btn-add-event")?.addEventListener("click", () => {
        const inp = document.getElementById("input-custom-event");
        const val = inp.value.trim();
        if (!val) return;
        addEvent("nota", "Registro do Mestre", val);
        renderMain();
      });

      document.querySelectorAll("[data-veh-pv]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const delta = parseInt(btn.dataset.vehPv, 10);
          state.veiculo.pv = Math.max(0, Math.min(state.veiculo.pvMax, state.veiculo.pv + delta));
          saveState();
          renderMain();
        });
      });

      document.getElementById("btn-roll-fuel")?.addEventListener("click", () => {
        if (state.veiculo.combustivel <= 0) {
          recordRoll("Combustível", 0, "Tanque vazio!");
          return;
        }
        const rolls = Array.from({ length: state.veiculo.combustivel }, () => rollDie(6));
        const ones = rolls.filter((x) => x === 1).length;
        state.veiculo.combustivel = Math.max(0, state.veiculo.combustivel - ones);
        recordRoll("Gasto de Combustível", state.veiculo.combustivel, `Rolou [${rolls.join(", ")}] -> removeu ${ones} dado(s). Restam ${state.veiculo.combustivel}d6.`);
        addEvent("veiculo", "Viagem com Veículo", `Combustível restante: ${state.veiculo.combustivel}d6.`);
        renderMain();
      });

      document.getElementById("btn-refuel")?.addEventListener("click", () => {
        state.veiculo.combustivel = 5;
        saveState();
        renderMain();
      });

      document.getElementById("btn-veh-massive")?.addEventListener("click", () => {
        const r = rollDie(8);
        const eff = D.tabelas.danoMassivoVeiculos[r - 1];
        recordRoll(`Dano Massivo Veículo (1d8 = ${r}): ${eff.nome}`, r, eff.efeito);
        addEvent("veiculo", `Dano Massivo: ${eff.nome}`, eff.efeito);
        renderMain();
      });

      document.getElementById("btn-circo-soco")?.addEventListener("click", () => {
        const r = parseAndRollDiceExpr("1d8+4");
        const pts = r.total * 100;
        recordRoll("Máquina de Soco (base 1d8+4)", pts, `Dano ${r.total} (${r.breakdown}) = ${pts} pontos.${r.total >= 18 ? " QUEBROU A MÁQUINA!" : ""}`);
      });

      document.getElementById("btn-circo-dardos")?.addEventListener("click", () => {
        const r1 = rollDie(20) + 5;
        const r2 = rollDie(20) + 5;
        const r3 = rollDie(20) + 5;
        const pts = (t) => (t >= 30 ? 50 : t >= 25 ? 25 : t >= 20 ? 15 : t >= 15 ? 10 : t >= 10 ? 5 : 0);
        const total = pts(r1) + pts(r2) + pts(r3);
        recordRoll("Acerte os Dardos (3 tentativas +5)", total, `Testes: [${r1}, ${r2}, ${r3}] -> Pontos: ${pts(r1)}+${pts(r2)}+${pts(r3)} = ${total}`);
      });
    }

    // View: Grupos
    if (ui.view === "grupos") {
      const team = getTeam(ui.selectedTeamId) || state.equipes[0];
      document.querySelectorAll("[data-select-team]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.selectedTeamId = btn.dataset.selectTeam;
          renderMain();
        });
      });

      document.getElementById("sel-team-status")?.addEventListener("change", (e) => {
        team.status = e.target.value;
        saveState();
        renderAll();
      });

      document.getElementById("sel-team-stigma")?.addEventListener("change", (e) => {
        team.estigmaId = e.target.value || null;
        saveState();
        renderMain();
      });

      document.getElementById("sel-team-base")?.addEventListener("change", (e) => {
        team.baseId = e.target.value;
        saveState();
        renderMain();
      });

      document.querySelectorAll("[data-res-adj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [key, delta] = btn.dataset.resAdj.split(":");
          team.recursos[key] = Math.max(0, (team.recursos[key] || 0) + parseInt(delta, 10));
          saveState();
          renderMain();
        });
      });

      document.getElementById("txt-team-notes")?.addEventListener("change", (e) => {
        team.notas = e.target.value;
        saveState();
      });

      document.querySelectorAll("[data-toggle-upgrade]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const upId = btn.dataset.toggleUpgrade;
          if (team.melhorias.includes(upId)) {
            team.melhorias = team.melhorias.filter((x) => x !== upId);
          } else {
            team.melhorias.push(upId);
            const up = D.melhoriasBase.find((u) => u.id === upId);
            addEvent("base", `${team.nome}: ${up?.nome || upId}`, up?.beneficio || "Melhoria concluída.");
          }
          saveState();
          renderMain();
        });
      });

      document.querySelectorAll("[data-toggle-song]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pid = btn.dataset.toggleSong;
          if (state.psikoleraMusica.includes(pid)) {
            state.psikoleraMusica = state.psikoleraMusica.filter((x) => x !== pid);
          } else {
            state.psikoleraMusica.push(pid);
          }
          saveState();
          renderMain();
        });
      });

      document.getElementById("btn-consume-team-ration")?.addEventListener("click", () => {
        const vivos = state.npcs.filter((n) => n.equipeId === team.id && n.vivo && n.papel !== "Agente");
        let usedWater = 0;
        let usedFood = 0;
        vivos.forEach((p) => {
          if (!p.aguaHoje && team.recursos.agua > 0) {
            team.recursos.agua -= 1;
            p.aguaHoje = true;
            usedWater += 1;
          }
          if (!p.comidaHoje && team.recursos.comida > 0) {
            team.recursos.comida -= 1;
            p.comidaHoje = true;
            usedFood += 1;
          }
        });
        addEvent("recursos", `${team.nome}: Ração Diária`, `Consumidos ${usedWater} água(s) e ${usedFood} comida(s).`);
        saveState();
        renderAll();
      });

      document.getElementById("btn-new-team")?.addEventListener("click", () => {
        openModal(`
          <div class="card-header">
            <h2 class="serif" style="font-size:22px;">Nova Equipe</h2>
            <button class="btn btn-secondary btn-sm" onclick="window.closeHexModal()">Fechar</button>
          </div>
          <div class="stack">
            <div class="field">
              <label class="field-label">Nome da Equipe</label>
              <input class="input" id="new-team-name" placeholder="Ex: Os Degoladores" />
            </div>
            <div class="field">
              <label class="field-label">Descrição</label>
              <input class="input" id="new-team-sub" placeholder="Resumo do grupo" />
            </div>
            <div class="field">
              <label class="field-label">Estigma</label>
              <select class="select" id="new-team-stigma">
                <option value="">Sem estigma definido</option>
                ${D.estigmas.map((s) => `<option value="${s.id}">${esc(s.nome)}</option>`).join("")}
              </select>
            </div>
            <div class="row" style="justify-content:flex-end;">
              <button class="btn btn-primary" id="btn-save-new-team">Criar Equipe</button>
            </div>
          </div>
        `);
        document.getElementById("btn-save-new-team").addEventListener("click", () => {
          const nome = document.getElementById("new-team-name").value.trim();
          if (!nome) return;
          const id = "team_" + uid();
          state.equipes.push({
            id,
            nome,
            subtitulo: document.getElementById("new-team-sub").value.trim(),
            cor: "#4A4945",
            bgPastel: "#ECEBE8",
            sacrificioId: null,
            estigmaId: document.getElementById("new-team-stigma").value || null,
            baseId: state.lugares[0]?.id || "povoado",
            status: "ativa",
            recursos: { agua: 4, comida: 4, sucata: 2, especiais: [] },
            melhorias: ["limpeza"],
            notas: "",
            desertorPenalidade: 0
          });
          ui.selectedTeamId = id;
          saveState();
          closeModal();
          renderAll();
        });
      });
    }

    // View: Fichas
    if (ui.view === "fichas") {
      const npc = getNpc(ui.selectedNpcId) || getFilteredNpcs()[0] || state.npcs[0];
      const eff = getEffectiveSheet(npc);

      document.getElementById("btn-open-new-npc")?.addEventListener("click", openNewNpcModal);
      document.getElementById("btn-open-showcase")?.addEventListener("click", () => openHexShowcaseModal(npc));
      document.getElementById("npc-search")?.addEventListener("input", (e) => {
        ui.npcFilterSearch = e.target.value;
        renderMain();
        const el = document.getElementById("npc-search");
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      });
      document.getElementById("npc-filter-team")?.addEventListener("change", (e) => {
        ui.npcFilterTeam = e.target.value;
        renderMain();
      });
      document.getElementById("npc-filter-status")?.addEventListener("change", (e) => {
        ui.npcFilterStatus = e.target.value;
        renderMain();
      });

      document.querySelectorAll("[data-select-npc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.selectedNpcId = btn.dataset.selectNpc;
          renderMain();
        });
      });

      document.getElementById("btn-toggle-alt-form")?.addEventListener("click", () => {
        npc.formaAlternativaAtiva = !npc.formaAlternativaAtiva;
        const newEff = getEffectiveSheet(npc);
        if (npc.formaAlternativaAtiva) {
          const diff = npc.formaAlternativa.pvMax - npc.pvMax;
          npc.pv = Math.min(newEff.pvMax, npc.pv + Math.max(0, diff));
        } else {
          npc.pv = Math.min(npc.pv, newEff.pvMax);
        }
        addEvent("forma", `${npc.nome}`, npc.formaAlternativaAtiva ? `Despertou ${npc.formaAlternativa.nome}!` : "Retornou à forma normal.");
        saveState();
        renderAll();
      });

      document.getElementById("btn-toggle-mask")?.addEventListener("click", () => {
        npc.horaDoShowAtiva = !npc.horaDoShowAtiva;
        if (npc.horaDoShowAtiva) {
          npc.pv += 20;
        } else {
          npc.pv = Math.max(0, npc.pv - 20);
          state.psikoleraMusica = state.psikoleraMusica.filter((x) => x !== npc.id);
        }
        saveState();
        renderAll();
      });

      document.getElementById("btn-toggle-alive")?.addEventListener("click", () => {
        npc.vivo = !npc.vivo;
        if (!npc.vivo) {
          npc.pv = 0;
          addEvent("morte", `${npc.nome} morreu`, `Registrado na ficha (${getPlace(npc.lugarId)?.nome || ""}).`);
        } else {
          npc.pv = Math.max(1, npc.pv);
        }
        saveState();
        renderAll();
      });

      document.getElementById("btn-add-to-combat")?.addEventListener("click", () => {
        if (!state.combate.participantes.some((p) => p.npcId === npc.id)) {
          const ini = eff.sentidos[1] || { dice: 1, bonus: 0 };
          const res = rollOP(ini.dice, ini.bonus, `${npc.nome} · Iniciativa`);
          state.combate.participantes.push({ npcId: npc.id, iniciativa: res.total });
          state.combate.participantes.sort((a, b) => b.iniciativa - a.iniciativa);
        }
        ui.view = "combate";
        saveState();
        renderAll();
      });

      document.getElementById("sel-npc-team")?.addEventListener("change", (e) => {
        npc.equipeId = e.target.value;
        saveState();
        renderAll();
      });

      document.getElementById("sel-npc-place")?.addEventListener("change", (e) => {
        npc.lugarId = e.target.value;
        saveState();
        renderMain();
      });

      document.getElementById("btn-npc-agua")?.addEventListener("click", () => {
        npc.aguaHoje = !npc.aguaHoje;
        saveState();
        renderMain();
      });

      document.getElementById("btn-npc-comida")?.addEventListener("click", () => {
        npc.comidaHoje = !npc.comidaHoje;
        saveState();
        renderMain();
      });

      document.querySelectorAll("[data-pv-adj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          let delta = parseInt(btn.dataset.pvAdj, 10);
          if (delta < 0 && npc.pvTemp > 0) {
            const abs = Math.abs(delta);
            const absorb = Math.min(npc.pvTemp, abs);
            npc.pvTemp -= absorb;
            delta += absorb;
          }
          npc.pv = Math.max(0, Math.min(eff.pvMax, npc.pv + delta));
          if (npc.pv === 0 && !npc.condicoes.includes("Morrendo")) npc.condicoes.push("Morrendo");
          saveState();
          renderMain();
        });
      });

      document.querySelectorAll("[data-pe-adj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          npc.pe = Math.max(0, Math.min(npc.peMax, npc.pe + parseInt(btn.dataset.peAdj, 10)));
          saveState();
          renderMain();
        });
      });

      document.querySelectorAll("[data-pvtemp-adj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          npc.pvTemp = Math.max(0, (npc.pvTemp || 0) + parseInt(btn.dataset.pvtempAdj, 10));
          saveState();
          renderMain();
        });
      });

      document.getElementById("inp-batalha-int")?.addEventListener("change", (e) => {
        npc.batalhaIntencoesCom = e.target.value;
        saveState();
      });

      document.querySelectorAll("[data-roll-dmg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [idx, isCrit] = btn.dataset.rollDmg.split(":");
          const atk = eff.ataques[parseInt(idx, 10)];
          if (atk) rollDamage(atk, npc, isCrit === "1");
        });
      });

      document.querySelectorAll("[data-roll-ally]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const r = rollDie(6);
          const ok = r % 2 === 0;
          recordRoll(`Aliado em Perigo · ${btn.dataset.rollAlly}`, r, ok ? "Par: segue intacto!" : "Ímpar: aliado se feriu! (2x na cena = morre)");
        });
      });

      document.querySelectorAll("[data-toggle-cond]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const c = btn.dataset.toggleCond;
          if (npc.condicoes.includes(c)) {
            npc.condicoes = npc.condicoes.filter((x) => x !== c);
          } else {
            npc.condicoes.push(c);
          }
          saveState();
          renderMain();
        });
      });

      document.getElementById("txt-npc-notes")?.addEventListener("change", (e) => {
        npc.notas = e.target.value;
        saveState();
      });
    }

    // View: Lugares
    if (ui.view === "lugares") {
      const place = getPlace(ui.selectedPlaceId) || state.lugares[0];
      document.querySelectorAll("[data-select-place]").forEach((el) => {
        el.addEventListener("click", () => {
          ui.selectedPlaceId = el.dataset.selectPlace;
          renderMain();
        });
      });

      document.getElementById("sel-place-state")?.addEventListener("change", (e) => {
        place.estado = e.target.value;
        saveState();
        renderMain();
      });

      document.getElementById("btn-toggle-discovered")?.addEventListener("click", () => {
        place.descoberto = !place.descoberto;
        saveState();
        renderMain();
      });

      document.getElementById("txt-place-desc")?.addEventListener("change", (e) => {
        place.descricao = e.target.value;
        saveState();
      });

      document.getElementById("btn-move-npc-here")?.addEventListener("click", () => {
        const nid = document.getElementById("sel-move-npc-here").value;
        const n = getNpc(nid);
        if (!n) return;
        n.lugarId = place.id;
        addEvent("movimento", `${n.nome} moveu-se`, `Chegou em ${place.nome}.`);
        saveState();
        renderMain();
      });

      document.getElementById("btn-roll-journey")?.addEventListener("click", () => {
        if (state.day === 6) {
          recordRoll(`Jornada para ${place.nome} (Dia 6)`, 1, "Falha no Dia Final gera encontro automático com Criatura Infernal!");
          return;
        }
        const r = rollDie(6);
        const item = D.tabelas.jornadaRuim[r - 1];
        recordRoll(`Consequência Jornada -> ${place.nome}`, r, `${item.nome}: ${item.efeito}`);
      });

      document.getElementById("btn-new-place")?.addEventListener("click", () => {
        openModal(`
          <div class="card-header">
            <h2 class="serif" style="font-size:22px;">Novo Lugar na Arena</h2>
            <button class="btn btn-secondary btn-sm" onclick="window.closeHexModal()">Fechar</button>
          </div>
          <div class="stack">
            <div class="field">
              <label class="field-label">Nome do Local</label>
              <input class="input" id="new-place-name" placeholder="Ex: Rancho Queimado" />
            </div>
            <div class="grid-2">
              <div class="field">
                <label class="field-label">Tipo</label>
                <select class="select" id="new-place-type">
                  <option value="Exploração">Exploração</option>
                  <option value="Base">Base</option>
                  <option value="Ermo">Ermo</option>
                </select>
              </div>
              <div class="field">
                <label class="field-label">Conectar a</label>
                <select class="select" id="new-place-conn">
                  ${state.lugares.map((l) => `<option value="${l.id}">${esc(l.nome)}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="field">
              <label class="field-label">Descrição</label>
              <textarea class="textarea" id="new-place-desc" rows="2"></textarea>
            </div>
            <div class="row" style="justify-content:flex-end;">
              <button class="btn btn-primary" id="btn-save-place">Criar Lugar</button>
            </div>
          </div>
        `);
        document.getElementById("btn-save-place").addEventListener("click", () => {
          const nome = document.getElementById("new-place-name").value.trim();
          if (!nome) return;
          const connId = document.getElementById("new-place-conn").value;
          const id = "place_" + uid();
          const conn = getPlace(connId);
          state.lugares.push({
            id,
            nome,
            tipo: document.getElementById("new-place-type").value,
            x: 30 + Math.floor(Math.random() * 40),
            y: 25 + Math.floor(Math.random() * 50),
            conexoes: connId ? [connId] : [],
            descoberto: true,
            estado: "neutro",
            descricao: document.getElementById("new-place-desc").value.trim()
          });
          if (conn && !conn.conexoes.includes(id)) conn.conexoes.push(id);
          ui.selectedPlaceId = id;
          saveState();
          closeModal();
          renderMain();
        });
      });
    }

    // View: Combate
    if (ui.view === "combate") {
      document.getElementById("btn-add-combatant")?.addEventListener("click", () => {
        const nid = document.getElementById("sel-add-combatant").value;
        const npc = getNpc(nid);
        if (!npc) return;
        const eff = getEffectiveSheet(npc);
        const ini = eff.sentidos[1] || { dice: 1, bonus: 0 };
        const res = rollOP(ini.dice, ini.bonus, `${npc.nome} · Iniciativa`);
        state.combate.participantes.push({ npcId: npc.id, iniciativa: res.total });
        state.combate.participantes.sort((a, b) => b.iniciativa - a.iniciativa);
        saveState();
        renderMain();
      });

      document.getElementById("btn-sort-init")?.addEventListener("click", () => {
        state.combate.participantes.sort((a, b) => b.iniciativa - a.iniciativa);
        saveState();
        renderMain();
      });

      document.getElementById("btn-next-turn")?.addEventListener("click", () => {
        const c = state.combate;
        if (!c.participantes.length) return;
        c.turnoIndex += 1;
        if (c.turnoIndex >= c.participantes.length) {
          c.turnoIndex = 0;
          c.rodada += 1;
        }
        saveState();
        renderMain();
      });

      document.getElementById("btn-clear-combat")?.addEventListener("click", () => {
        state.combate = { rodada: 1, turnoIndex: 0, participantes: [] };
        saveState();
        renderMain();
      });

      document.querySelectorAll("[data-combat-pv]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [nid, d] = btn.dataset.combatPv.split(":");
          const npc = getNpc(nid);
          if (!npc) return;
          const eff = getEffectiveSheet(npc);
          npc.pv = Math.max(0, Math.min(eff.pvMax, npc.pv + parseInt(d, 10)));
          saveState();
          renderMain();
        });
      });

      document.querySelectorAll("[data-remove-combat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nid = btn.dataset.removeCombat;
          state.combate.participantes = state.combate.participantes.filter((p) => p.npcId !== nid);
          if (state.combate.turnoIndex >= state.combate.participantes.length) state.combate.turnoIndex = 0;
          saveState();
          renderMain();
        });
      });

      document.getElementById("btn-free-roll")?.addEventListener("click", () => {
        const expr = document.getElementById("free-dice-expr").value.trim() || "1d20";
        const res = parseAndRollDiceExpr(expr);
        recordRoll(`Rolagem Livre (${expr})`, res.total, res.breakdown);
      });

      document.getElementById("btn-clear-rolls")?.addEventListener("click", () => {
        state.rollHistory = [];
        saveState();
        renderAll();
      });
    }

    // View: Grimório
    if (ui.view === "grimorio") {
      document.querySelectorAll("[data-grim-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.grimorioTab = btn.dataset.grimTab;
          renderMain();
        });
      });
    }
  }

  // ==================== GLOBAL CONTROLS ====================
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.view = btn.dataset.view;
      renderAll();
    });
  });

  const THEME_KEY = "hexatombe_theme_v1";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("btn-toggle-theme");
    if (btn) btn.textContent = theme === "dark" ? "Tema: Escuro" : "Tema: Claro";
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(savedTheme);

  document.getElementById("btn-toggle-theme")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  document.getElementById("btn-advance-phase").addEventListener("click", advancePhaseOrDay);
  document.getElementById("btn-ring-bell").addEventListener("click", openBellModal);
  document.getElementById("btn-quick-dice").addEventListener("click", openQuickDiceModal);

  document.getElementById("btn-export-json").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hexatombe-dia-${state.day}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("input-import-json").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && Array.isArray(parsed.npcs)) {
          state = parsed;
          saveState();
          renderAll();
        }
      } catch (err) {
        alert("Arquivo JSON inválido.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-reset-state").addEventListener("click", () => {
    if (confirm("Resetar toda a campanha para o estado inicial dos PDFs?")) {
      state = createDefaultState();
      saveState();
      renderAll();
    }
  });

  window.closeHexModal = closeModal;
  window.quickRollExpr = (expr, label) => {
    const res = parseAndRollDiceExpr(expr);
    recordRoll(label || expr, res.total, res.breakdown);
  };

  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (e.key === "Escape") closeModal();
    if (ui.view === "livros") {
      if (e.key === "ArrowLeft") { e.preventDefault(); goToBookPage(-1, false); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); goToBookPage(1, false); return; }
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        bookState.zoom = Math.min(220, bookState.zoom + 15);
        saveBookState();
        goToBookPage(getCurrentBookPage(getSelectedBook()), true);
        return;
      }
      if (e.key === "-") {
        e.preventDefault();
        bookState.zoom = Math.max(60, bookState.zoom - 15);
        saveBookState();
        goToBookPage(getCurrentBookPage(getSelectedBook()), true);
        return;
      }
      if (e.key === "0") {
        e.preventDefault();
        bookState.zoom = 100;
        saveBookState();
        goToBookPage(getCurrentBookPage(getSelectedBook()), true);
        return;
      }
    }
    if (e.key.toLowerCase() === "r") {
      e.preventDefault();
      openQuickDiceModal();
    }
  });

  renderAll();
})();
