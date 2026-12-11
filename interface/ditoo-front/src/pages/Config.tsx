// Config.tsx — Página de Configurações do Ditoo
import { useEffect, useState } from "react";
import {
  useTheme,
  ACCENT_COLORS,
  type AccentColor,
} from "../context/ThemeContext";
import "../assets/configPage.css";
import { api } from "../services/api";
import { useCurrentUser } from "../hook/userCurrent";

type AppUser = {
  id: number;
  username: string;
  email: string;
  role: "admin" | "user";
};

// ─── Icons ─────────────────────────

const Icons = {
  Memory: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  ),
  User: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round" />
    </svg>
  ),
  Shield: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        d="M12 3l8 4v5c0 5-3.5 9-8 10C7.5 21 4 17 4 12V7l8-4z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Key: () => (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="8" cy="12" r="4" />
      <path d="M12 12h8M18 10v4" strokeLinecap="round" />
    </svg>
  ),
  Folder: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Check: () => (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    >
      <polyline
        points="20 6 9 17 4 12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Trash: () => (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6M9 6V4h6v2" strokeLinecap="round" />
    </svg>
  ),
  Edit: () => (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
        strokeLinecap="round"
      />
      <path
        d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Plus: () => (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Lock: () => (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" />
    </svg>
  ),
  Moon: () => (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
    </svg>
  ),
  Sun: () => (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  ),
};

// ─── Constantes (mockups) ────

const MODELS = [
  { value: "qwen2.5:7b", label: "Qwen 2.5 7B", tag: "Recomendado" },
  { value: "deepseek-r1:8b", label: "DeepSeek R1 8B", tag: "Preciso" },
  { value: "llama3.2:3b", label: "Llama 3.2 3B", tag: "Rápido" },
  { value: "qwen2.5:1.5b", label: "Qwen 2.5 1.5B", tag: "Muito Leve" },
];

// Cabeçalho
function SectionHeader({
  title,
  desc,
  warning,
}: {
  title: string;
  desc?: string;
  warning?: string;
}) {
  return (
    <div className="cfg-section-header">
      <h2 className="cfg-section-title">{title}</h2>
      {desc && <p className="cfg-section-desc">{desc}</p>}
      {warning && <span className="cfg-warning">{warning}</span>}
    </div>
  );
}

// Painel de configuração: labels à esquerda, conteúdo à direita
function SettingRow({
  label,
  hint,
  warning,
  children,
}: {
  label: string;
  hint?: string;
  warning?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="cfg-row">
      <div className="cfg-row-label">
        <span className="cfg-row-name">{label}</span>
        {hint && <span className="cfg-row-hint">{hint}</span>}
        {warning && <span className="cfg-warning">{warning}</span>}
      </div>
      <div className="cfg-row-control">{children}</div>
    </div>
  );
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <div
      className={`toggle ${on ? "on" : ""}`}
      onClick={onToggle}
      style={{ cursor: "pointer" }}
    >
      <div className="toggle-knob" />
    </div>
  );
}

// ─── Aba: Configurações de Usuário ──────────────────────────────────────────

function UserSettings() {
  const { theme, accent, toggleTheme, setAccent } = useTheme();
  const { user, loading } = useCurrentUser();
  const [displayName, setDisplayName] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [editingName, setEditingName] = useState(false);
  useEffect(() => { if (!editingName) setDisplayName(user?.username ?? ""); }, [user?.username, editingName]);
  const [sounds, setSounds] = useState(true);
  const [savedBadge, setSavedBadge] = useState(false);

  async function saveName() {
    if (savingName || loading) return;
    setProfileError("");
    if (!displayName.trim()) { setProfileError("Informe um nome de exibição."); return; }
    setSavingName(true);
    try {
      const updated = await api.updateProfile(displayName.trim());
      setDisplayName(updated.username);
      setEditingName(false);
      setSavedBadge(true);
      setTimeout(() => setSavedBadge(false), 2000);
    } catch (error) {
      setProfileError(error instanceof Error ? error.message : "Erro ao salvar o nome.");
    } finally { setSavingName(false); }
  }

  async function savePassword() {
    if (savingPassword) return;
    setPasswordError("");
    setPasswordSaved(false);
    if (newPassword.length < 8) { setPasswordError("Use pelo menos 8 caracteres."); return; }
    if (newPassword !== confirmPassword) { setPasswordError("As senhas não coincidem."); return; }
    setSavingPassword(true);
    try {
      await api.changePassword(currentPassword, newPassword);
      setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
      setPasswordSaved(true);
    } catch (error) {
      setPasswordError(error instanceof Error ? error.message : "Erro ao alterar a senha.");
    } finally { setSavingPassword(false); }
  }

  return (
    <div className="cfg-content">
      {/* ── Perfil ── */}
      <SectionHeader
        title="Perfil"
        desc="Suas informações pessoais dentro do Ditoo."
      />
      <div className="cfg-card">
        <SettingRow
          label="Nome de exibição"
          hint="Como o Ditoo se refere a você"
        >
          {editingName ? (
            <div className="cfg-input-row">
              <input
                className="cfg-input"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                onBlur={() => void saveName()}
                disabled={savingName}
                maxLength={100}
                onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
                autoFocus
              />
              <button
                className="cfg-btn-ghost"
                onMouseDown={(e) => e.preventDefault()}
                disabled={savingName}
                onClick={() => { setDisplayName(user?.username ?? ""); setEditingName(false); setProfileError(""); }}
              >
                Cancelar
              </button>
            </div>
          ) : (
            <div className="cfg-input-row">
              <span className="cfg-value-text">{loading ? "Carregando..." : displayName}</span>
              <button
                className="cfg-btn-ghost"
                disabled={loading || savingName}
                onClick={() => setEditingName(true)}
              >
                <Icons.Edit /> Editar
              </button>
              {savedBadge && (
                <span className="cfg-saved-badge">
                  <Icons.Check /> Salvo
                </span>
              )}
            </div>
          )}
        </SettingRow>
      </div>

      {profileError && <p className="cfg-warning" role="alert">{profileError}</p>}
      {/* ── Aparência ── */}
      <SectionHeader
        title="Aparência"
        desc="Deixe o visual do Ditoo mais a sua cara."
      />
      <div className="cfg-card">
        <SettingRow label="Tema" hint="Cor principal">
          <div className="cfg-theme-toggle">
            <button
              className={`cfg-theme-opt ${theme === "light" ? "active" : ""}`}
              onClick={() => theme === "dark" && toggleTheme()}
            >
              <Icons.Sun /> Claro
            </button>
            <button
              className={`cfg-theme-opt ${theme === "dark" ? "active" : ""}`}
              onClick={() => theme === "light" && toggleTheme()}
            >
              <Icons.Moon /> Escuro
            </button>
          </div>
        </SettingRow>
        <div className="cfg-divider" />
        <SettingRow
          label="Cor de destaque"
          hint="Botões, links e elementos ativos"
        >
          <div className="cfg-accents">
            {(
              Object.entries(ACCENT_COLORS) as [
                AccentColor,
                { hex: string; label: string },
              ][]
            ).map(([key, { hex, label }]) => (
              <button
                key={key}
                className={`cfg-accent-dot ${accent === key ? "active" : ""}`}
                style={{ background: hex }}
                title={label}
                onClick={() => setAccent(key)}
              >
                {accent === key && <Icons.Check />}
              </button>
            ))}
          </div>
        </SettingRow>
      </div>

      {/* ── Preferências ── */}
      <SectionHeader title="Preferências" />
      <div className="cfg-card">
        <SettingRow
          label="Sons de interface"
          hint="Silencie ou ative os sons da interface"
        >
          <Toggle on={sounds} onToggle={() => setSounds((v) => !v)} />
        </SettingRow>
      </div>

      {/* ── Segurança ── */}
      <SectionHeader title="Segurança" desc="Altere sua senha de acesso." />
      <div className="cfg-card">
        <SettingRow label="Senha atual">
          <input type="password" autoComplete="current-password" className="cfg-input"
            value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} disabled={savingPassword} />
        </SettingRow>
        <div className="cfg-divider" />
        <SettingRow label="Nova senha" hint="Mínimo 8 caracteres">
          <input type="password" autoComplete="new-password" className="cfg-input" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} disabled={savingPassword} />
        </SettingRow>
        <div className="cfg-divider" />
        <SettingRow label="Confirmar nova senha">
          <input type="password" autoComplete="new-password" className="cfg-input" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={savingPassword} />
        </SettingRow>
        {passwordError && <p className="cfg-warning" role="alert">{passwordError}</p>}
        {passwordSaved && <p role="status">Senha alterada.</p>}
        <div className="cfg-row-action">
          <button className="cfg-btn-primary" onClick={() => void savePassword()} disabled={savingPassword || !currentPassword || !newPassword || !confirmPassword}>
            <Icons.Lock /> {savingPassword ? "Salvando..." : "Alterar senha"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Aba: Configurações de Sistema ──────────────────────────────────────────

function SystemSettings() {
  const { user } = useCurrentUser();
  const isAdmin = user?.role === "admin";
  const [model, setModel] = useState("qwen2.5:7b");
  const [parallelReqs, setParallel] = useState(3);
  const [savingModel, setSavingModel] = useState(false);
  async function selectModel(value: string) {
    if (savingModel || value === model) return;
    const previous = model;
    setModel(value); setSavingModel(true); setUserError(null);
    try { await api.changeModel(value); }
    catch (error) {
      setModel(previous);
      setUserError(error instanceof Error ? error.message : "Erro ao alterar modelo.");
    } finally { setSavingModel(false); }
  }
  const [userError, setUserError] = useState<string | null>(null);
  const [creatingUser, setCreatingUser] = useState(false);
  const [dataUsers, setDataUsers] = useState<AppUser[]>();
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  
  async function createUser() {
    if (!newUser.name.trim() || !newUser.email.trim() || !newUser.password || creatingUser) return;
    setCreatingUser(true);
    setUserError(null);
    try {
      await api.register(newUser.name, newUser.email, newUser.password, newUser.role);
      setNewUser({ name: "", email: "", password: "", role: "user" });
      setDataUsers(await api.getUsers());
    } catch (error) {
      setUserError(error instanceof Error ? error.message : "Falha ao criar o usu\u00e1rio.");
    } finally {
      setCreatingUser(false);
    }
  }

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    api.getUsers().then((users) => {
      if (active) setDataUsers(users);
    }).catch((error: unknown) => {
      if (active) setUserError(error instanceof Error ? error.message : "Falha ao buscar usu\u00e1rios.");
    });
    return () => { active = false; };
  }, [isAdmin]);

  return (
    <>
      {isAdmin ? (
        <div className="cfg-content">
          {/* ── Modelo de Linguagem ── */}
          <SectionHeader
            title="Modelo de Linguagem"
            desc="Selecione o LLM que será usado pelo Ditoo. A mudança é aplicada imediatamente para novas conversas."
          />
          <div className="cfg-card">
            <div className="cfg-model-list">
              {MODELS.map((m) => (
                <div
                  key={m.value}
                  className={`cfg-model-option ${model === m.value ? "active" : ""}`}
                  aria-disabled={savingModel}
                  onClick={() => void selectModel(m.value)}
                >
                  <div className="cfg-model-radio">
                    {model === m.value && (
                      <div className="cfg-model-radio-dot" />
                    )}
                  </div>
                  <div className="cfg-model-info">
                    <span className="cfg-model-name">{m.label}</span>
                    <span className="cfg-model-tag">{m.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {userError && <p className="cfg-warning" role="alert">{userError}</p>}
          {/* ── Performance ── */}
          <SectionHeader
            title="Performance"
            desc="Configure o comportamento do servidor de inferência."
          />
          <div className="cfg-card">
            <SettingRow
              label="Paralelismo de requisições"
              hint="Defina o máximo de requisições  (1 - 10) a serem processadas simultaneamente."
              warning="Atenção: Valores altos aumentam a carga no hardware."
            >
              <div className="cfg-number-control">
                <button
                  className="cfg-number-btn"
                  onClick={() => setParallel((v) => Math.max(1, v - 1))}
                  disabled={parallelReqs <= 1}
                >
                  −
                </button>
                <span className="cfg-number-value">{parallelReqs}</span>
                <button
                  className="cfg-number-btn"
                  onClick={() => setParallel((v) => Math.min(10, v + 1))}
                  disabled={parallelReqs >= 10}
                >
                  +
                </button>
              </div>
            </SettingRow>
          </div>

         
          {/* ── Usuários ── */}
          <SectionHeader
            title="Gerenciar Usuários"
            desc="Visualize, edite e remova usuários."
            warning="Apenas administradores acessam esta seção."
          />
          <div className="cfg-card">
            <div className="cfg-user-list">
              {dataUsers?.map((u) => (
                <div key={u.id} className="cfg-user-item">
                  <div className="avatar cfg-user-avatar">
                    {u.username
                      .split(" ")
                      .slice(0, 2)
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                  <div className="cfg-user-info">
                    <span className="cfg-user-name">{u.username}</span>
                    <span className="cfg-user-email font-mono">{u.email}</span>
                  </div>
                  <span
                    className={`cfg-user-badge ${u.role === "admin" ? "admin" : ""}`}
                  >
                    {u.role === "admin" ? "Admin" : "Usuário"}
                  </span>
                  <div className="cfg-user-actions">
                    <button className="cfg-icon-btn" title="Redefinir senha">
                      <Icons.Key />
                    </button>
                    <button className="cfg-icon-btn" title="Editar">
                      <Icons.Edit />
                    </button>
                    <button
                      className="cfg-icon-btn danger"
                      title="Excluir"
                      disabled
                      aria-label={"Exclus\u00e3o de usu\u00e1rios indispon\u00edvel"}
                    >
                      <Icons.Trash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Criar usuário ── */}
          <div className="cfg-card">
            <p className="section-label" style={{ margin: 14 }}>
              Novo usuário
            </p>
            <div className="cfg-create-user-grid">
              <input
                className="cfg-input"
                placeholder="Nome completo"
                value={newUser.name}
                onChange={(e) =>
                  setNewUser((u) => ({ ...u, name: e.target.value }))
                }
              />
              <input
                className="cfg-input"
                placeholder="E-mail"
                type="email"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser((u) => ({ ...u, email: e.target.value }))
                }
              />
              <input
                className="cfg-input"
                placeholder="Senha temporária"
                type="password"
                value={newUser.password}
                onChange={(e) =>
                  setNewUser((u) => ({ ...u, password: e.target.value }))
                }
              />
              <select
                className="cfg-select"
                value={newUser.role}
                onChange={(e) =>
                  setNewUser((u) => ({ ...u, role: e.target.value }))
                }
              >
                <option value="user">Usuário Comum</option>
                <option value="admin">Administrador</option>
              </select>
            </div>
            <div className="cfg-row-action">
              {userError && <p className="cfg-warning" role="alert">{userError}</p>}
              <button className="cfg-btn-primary" onClick={createUser} disabled={creatingUser}>
                <Icons.Plus /> Criar usuário
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="alert-admin-need">
          Este campo é reservado para o Administrador
        </div>
      )}
    </>
  );
}

function MemorySettings() {
  const [maxHistory, setMaxHistory] = useState(6);
  const [configReady, setConfigReady] = useState(false);
  const [savingHistory, setSavingHistory] = useState(false);
  const [configError, setConfigError] = useState("");
  useEffect(() => {
    let active = true;
    api.getConfig().then((config) => {
      if (active) { setMaxHistory(config.maxHistoryMessages); setConfigReady(true); }
    }).catch(() => { if (active) setConfigError("Erro ao carregar as configurações. Reabra esta aba para tentar novamente."); });
    return () => { active = false; };
  }, []);
  const [memories, setMemories] = useState<
    { memory_key: string; memory_value: string; category: string }[]
  >([]);
  const [loadingMemories, setLoadingMemories] = useState(true);
  const [savedBadge, setSavedBadge] = useState(false);

 useEffect(() => {
  async function loadData() {
    try {
      const [mems] = await Promise.all([
        
        api.getUserMemories(),
      ]);
      
      setMemories(mems);
    } catch (err) {
      console.error("Erro ao carregar dados de memória:", err);
    } finally {
      setLoadingMemories(false);
    }
  }
  loadData();
}, []);



  async function saveMaxHistory(value: number) {
    if (!configReady || savingHistory) return;
    const previous = maxHistory;
    setMaxHistory(value); setSavingHistory(true); setConfigError("");
    try {
      const config = await api.updateConfig({ maxHistoryMessages: value });
      setMaxHistory(config.maxHistoryMessages);
      setSavedBadge(true);
      setTimeout(() => setSavedBadge(false), 2000);
    } catch (err) {
      setMaxHistory(previous);
      setConfigError(err instanceof Error ? err.message : "Erro ao salvar configuração.");
    } finally { setSavingHistory(false); }
  }

  async function removeMemory(id: string) {
    setMemories((prev) => prev.filter((m) => m.memory_key !== id));
    try {
      await api.deleteMemory(id);
    } catch (err) {
      console.error("Erro ao remover memória:", err);
    }
  }

  return (
    <div className="cfg-content">
      {/* ── Histórico de conversas ── */}
      <SectionHeader
        title="Histórico de conversas"
        desc="Quantas mensagens recentes o Ditoo considera ao responder dentro de uma conversa."
      />
      <div className="cfg-card">
        <SettingRow
          label="Mensagens de contexto"
          hint="Limite máximo de mensagens recentes. O tamanho dos textos também limita o contexto enviado ao modelo."
        >
          <div className="cfg-number-control">
            <button
              className="cfg-number-btn"
              onClick={() => saveMaxHistory(Math.max(0, maxHistory - 1))}
              disabled={!configReady || savingHistory || maxHistory <= 0}
            >
              −
            </button>
            <span className="cfg-number-value">{maxHistory}</span>
            <button
              className="cfg-number-btn"
              onClick={() => saveMaxHistory(Math.min(100, maxHistory + 1))}
              disabled={!configReady || savingHistory || maxHistory >= 100}
            >
              +
            </button>
          </div>
        </SettingRow>
        {savedBadge && (
          <span className="cfg-saved-badge" style={{ margin: "0 14px 12px" }}>
            <Icons.Check /> Salvo
          </span>
        )}
      </div>

      {configError && <p className="cfg-warning" role="alert">{configError}</p>}
      {/* ── Memórias permanentes ── */}
      <SectionHeader
        title="O que o Ditoo lembra de você"
        desc="Fatos que você pediu para o Ditoo guardar permanentemente. Eles valem em qualquer conversa, mesmo além do limite de mensagens acima."
      />
      <div className="cfg-card">
        {loadingMemories ? (
          <p className="cfg-empty-msg">Carregando memórias...</p>
        ) : memories.length === 0 ? (
          <p className="cfg-empty-msg">
            Nenhuma memória permanente ainda. Peça ao Ditoo para "lembrar de
            algo" durante uma conversa.
          </p>
        ) : (
          <div className="cfg-memory-list">
            {memories.map((m) => (
              <div key={m.memory_key} className="cfg-memory-item">
                <div className="cfg-memory-icon">
                  <Icons.Memory />
                </div>
                <div className="cfg-memory-info">
                  <span className="cfg-memory-content">{m.memory_value}</span>
                  <span className="cfg-memory-category font-mono">
                    {m.category}
                  </span>
                </div>
                <button
                  className="cfg-icon-btn danger"
                  title="Esquecer"
                  onClick={() => removeMemory(m.memory_key)}
                >
                  <Icons.Trash />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

type Folder = {
  id: string;
  name: string;
  parent_id: string | null;
  isPublic: boolean;
  can_write?: boolean;
  can_create_subfolder?: boolean;
  can_delete?: boolean;
  path: string;
};

// ─── Gerenciamento de acesso por pasta (FolderAccess) ───────────────────────

type FolderAccessEntry = {
  userId: string;
  username: string | null;
  accessLevel: string;
};

type AppUserLite = {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user";
};

function FolderAccessPanel({ folder }: { folder: Folder }) {
  const [users, setUsers] = useState<AppUserLite[]>([]);
  const [accessList, setAccessList] = useState<FolderAccessEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("read");
  const [granting, setGranting] = useState(false);
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    setError(null);
    try {
      const [allUsers, accesses] = await Promise.all([
        api.getUsers(),
        api.getFolderAccess(folder.id),
      ]);
      setUsers(allUsers);
      setAccessList(accesses);

    } catch (err) {
      console.error("Erro ao carregar acessos da pasta:", err);
      setError("Não foi possível carregar os acessos desta pasta.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [folder.id]);

  // Usuários que ainda não têm acesso concedido a esta pasta
  const availableUsers = users.filter(
    (u) => !accessList.some((a) => a.userId === u.id)
  );

  async function handleGrant() {
    if (!selectedUserId) return;
    setGranting(true);
    setError(null);
    try {
      await api.grantFolderAccess(folder.id, selectedUserId, selectedLevel);
      setSelectedUserId("");
      setSelectedLevel("read");
      await loadData();
    } catch (err) {
      console.error("Erro ao conceder acesso:", err);
      setError(err instanceof Error ? err.message : "Não foi possível conceder o acesso.");
    } finally {
      setGranting(false);
    }
  }

  async function handleRevoke(userId: string) {
    setRevokingId(userId);
    setError(null);
    try {
      await api.revokeFolderAccess(folder.id, userId);
      setAccessList((prev) => prev.filter((a) => a.userId !== userId));
    } catch (err) {
      console.error("Erro ao revogar acesso:", err);
      setError(err instanceof Error ? err.message : "Não foi possível revogar o acesso.");
    } finally {
      setRevokingId(null);
    }
  }

  if (loading) {
    return <p className="cfg-empty-msg">Carregando permissões...</p>;
  }

  return (
    <div className="cfg-folder-access-panel">
      {error && <span className="cfg-warning">{error}</span>}

      {accessList.length === 0 ? (
        <p className="cfg-empty-msg">
          Nenhum usuário com acesso concedido a esta pasta ainda.
        </p>
      ) : (
        <div className="cfg-user-list">
          {accessList.map((a) => (
            <div key={a.userId} className="cfg-user-item">
              <div className="avatar cfg-user-avatar">
                {(a.username ?? "?").slice(0, 2).toUpperCase()}
              </div>
              <div className="cfg-user-info">
                <span className="cfg-user-name">
                  {a.username ?? "Usuário removido"}
                </span>
                <span className="cfg-user-email font-mono">
                  {a.accessLevel}
                </span>
              </div>
              <div className="cfg-user-actions">
                <button
                  className="cfg-icon-btn danger"
                  title="Revogar acesso"
                  onClick={() => handleRevoke(a.userId)}
                  disabled={revokingId === a.userId}
                >
                  <Icons.Trash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cfg-divider" />

      <div className="cfg-create-user-grid">
        <select
          className="cfg-select"
          value={selectedUserId}
          onChange={(e) => setSelectedUserId(e.target.value)}
        >
          <option value="">Selecione um usuário</option>
          {availableUsers.map((u) => (
            <option key={u.id} value={u.id}>
              {u.username} ({u.email})
            </option>
          ))}
        </select>
        <select
          className="cfg-select"
          value={selectedLevel}
          onChange={(e) => setSelectedLevel(e.target.value)}
        >
          <option value="read">Leitura</option>
          <option value="write">Leitura / Escrita</option>
        </select>
      </div>
      <div className="cfg-row-action">
        <button
          className="cfg-btn-primary"
          onClick={handleGrant}
          disabled={!selectedUserId || granting}
        >
          <Icons.Plus /> {granting ? "Concedendo..." : "Conceder acesso"}
        </button>
      </div>
    </div>
  );
}


function FoldersSettings() {
  const { user } = useCurrentUser();
  const isAdmin = user?.role === "admin";
  const [folderError, setFolderError] = useState<string | null>(null);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loadingFolders, setLoadingFolders] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedFolderId, setExpandedFolderId] = useState<string | null>(
    null
  );
  const [newFolder, setNewFolder] = useState({
    name: "",
    parentId: "",
    isPublic: "false",
  });
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    async function loadFolders() {
      try {
        const data = await api.getFolders();
        setFolders(data);
      } catch (err) {
        setFolderError(err instanceof Error ? err.message : "Erro ao carregar pastas.");
      } finally {
        setLoadingFolders(false);
      }
    }
    loadFolders();
  }, []);

  async function createFolder() {
    if (!newFolder.name.trim()) return;
    setCreating(true);
    setFolderError(null);
    try {
      await api.createFolder(
        newFolder.name,
        newFolder.parentId,
        newFolder.isPublic || ""
      );
      setFolders(await api.getFolders());
      setNewFolder({ name: "", parentId: "", isPublic: "false" });
      setShowAddForm(false);
    } catch (err) {
      setFolderError(err instanceof Error ? err.message : "Erro ao criar pasta.");
    } finally {
      setCreating(false);
    }
  }

  async function removeFolder(id: string) {
    setDeletingId(id);
    setFolderError(null);
    try {
      await api.deleteFolder(id);
      setFolders((prev) => prev.filter((f) => f.id !== id));
      if (expandedFolderId === id) setExpandedFolderId(null);
    } catch (err) {
      setFolderError(err instanceof Error ? err.message : "Erro ao remover pasta.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="cfg-content">
      <SectionHeader
        title="Pastas de Documentos"
        desc="Gerencie onde o Ditoo busca e indexa seus arquivos."
      />

      {folderError && <p className="cfg-warning" role="alert">{folderError}</p>}
      <div className="cfg-card">
        {loadingFolders ? (
          <p className="cfg-empty-msg">Carregando pastas...</p>
        ) : folders.length === 0 ? (
          <p className="cfg-empty-msg">Nenhuma pasta configurada.</p>
        ) : (
          <div className="cfg-folder-list">
            {folders.map((f) => (
              <div key={f.id}>
                <div className="cfg-folder-item">
                  <div className="cfg-folder-icon">
                    <Icons.Folder />
                  </div>
                  <div className="cfg-folder-info">
                    <span className="cfg-folder-name">{f.name}</span>
                    <span className="cfg-folder-path font-mono">
                      {f.path}
                    </span>
                  </div>
                  <span
                    className={`cfg-folder-badge ${f.isPublic === false ? "secret" : ""}`}
                  >
                    {f.isPublic === false ? "Secreta" : "Pública"}
                  </span>
                  <div className="cfg-folder-actions">
                    {isAdmin && f.isPublic === false && (
                      <button
                        className="cfg-icon-btn"
                        title="Gerenciar permissões"
                        onClick={() =>
                          setExpandedFolderId((prev) =>
                            prev === f.id ? null : f.id
                          )
                        }
                      >
                        <Icons.Key />
                      </button>
                    )}
                    <button className="cfg-icon-btn" title="Editar">
                      <Icons.Edit />
                    </button>
                    {(f.can_delete ?? isAdmin) && <button
                      className="cfg-icon-btn danger"
                      title="Remover"
                      onClick={() => removeFolder(f.id)}
                      disabled={deletingId === f.id}
                    >
                      <Icons.Trash />
                    </button>}
                  </div>
                </div>

                {isAdmin && f.isPublic === false && expandedFolderId === f.id && (
                  <FolderAccessPanel folder={f} />
                )}
              </div>
            ))}
          </div>
        )}

        <div className="cfg-divider" />

        {/* ── Formulário de nova pasta ── */}
        {showAddForm ? (
          <>
            <div className="cfg-create-user-grid">
              <input
                className="cfg-input"
                placeholder="Nome da pasta"
                value={newFolder.name}
                onChange={(e) =>
                  setNewFolder((f) => ({ ...f, name: e.target.value }))
                }
              />
              <select
                className="cfg-select"
                value={newFolder.parentId}
                onChange={(e) =>
                  setNewFolder((f) => ({ ...f, parentId: e.target.value }))
                }
              >
                <option value="">Pasta raiz (sem pai)</option>
                {folders.filter((f) => f.can_create_subfolder ?? (isAdmin || f.isPublic || f.can_write)).map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
              <select
                className="cfg-select"
                value={String(newFolder.isPublic)}
                onChange={(e) =>{console.log({ isPublic: e.target.value })
                  setNewFolder((f) => ({ ...f, isPublic: e.target.value }))
                }}
              >
                <option value="true">Pública</option>
                <option value="false">Secreta</option>
              </select>
            </div>
            <div className="cfg-row-action">
              <button
                className="cfg-btn-ghost"
                onClick={() => {
                  setShowAddForm(false);
                  setNewFolder({ name: "", parentId: "", isPublic: "false" });
                }}
              >
                Cancelar
              </button>
              <button
                className="cfg-btn-primary"
                onClick={createFolder}
                disabled={creating}
              >
                <Icons.Plus /> {creating ? "Salvando..." : "Salvar pasta"}
              </button>
            </div>
          </>
        ) : (
          <button
            className="cfg-btn-outline"
            style={{ margin: 14 }}
            onClick={() => setShowAddForm(true)}
          >
            <Icons.Plus /> Adicionar pasta
          </button>
        )}
      </div>
    </div>
  );
}



type Tab = "user" | "system" | "memory" | "folders";

export default function Config() {
  const { user } = useCurrentUser();
  const isAdmin = user?.role === "admin";
  const [tab, setTab] = useState<Tab>("user");

  return (
    <div className="cfg-shell">
      {/* ── Navegação lateral ── */}
      <nav className="cfg-nav" aria-label="Seções das configurações">
        <p className="section-label cfg-nav-title">
          Configurações
        </p>

        <button
          className={`cfg-nav-item ${tab === "user" ? "active" : ""}`}
          type="button"
          aria-pressed={tab === "user"}
          onClick={() => setTab("user")}
        >
          <Icons.User /> Usuário
        </button>

        <button
          className={`cfg-nav-item ${tab === "system" ? "active" : ""} ${!isAdmin ? "disabled" : ""}`}
          type="button"
          aria-pressed={tab === "system"}
          onClick={() => isAdmin && setTab("system")}
          disabled={!isAdmin}
        >
          <Icons.Shield /> Sistema
          {isAdmin && (
            <span className="cfg-nav-lock"></span>
          )}
        </button>
        <button
          className={`cfg-nav-item ${tab === "memory" ? "active" : ""} ${!isAdmin ? "disabled" : ""}`}
          type="button"
          aria-pressed={tab === "memory"}
          onClick={() => isAdmin && setTab("memory")}
          disabled={!isAdmin}
        >
          <Icons.Memory /> Memória
          {isAdmin && (
            <span className="cfg-nav-lock"></span>
          )}
        </button>
        <button
          className={`cfg-nav-item ${tab === "folders" ? "active" : ""}`}
          type="button"
          aria-pressed={tab === "folders"}
          onClick={() => setTab("folders")}
          
        >
          <Icons.Folder /> Pastas
            <span className="cfg-nav-lock"></span>
        </button>
      </nav>

      <div className="cfg-main">
      <div className="cfg-body">
        {tab === "user" && <UserSettings />}
        {tab === "system" && <SystemSettings />}
        {tab === "memory" && <MemorySettings />}
        {tab === "folders" && <FoldersSettings />}
      </div>

      </div>
    </div>
  );
}