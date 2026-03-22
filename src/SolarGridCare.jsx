import React, { useState, useEffect, useCallback } from "react";
import {
  Sun, Wrench, CheckCircle, AlertCircle, Users, Clock, ClipboardList,
  Settings, Eye, Send, Calendar, UserPlus, FileText, BarChart3,
  ChevronDown, X, Zap, Shield, User, LogOut, Home, History,
  PlusCircle, Activity, ArrowUpRight, Search, Bell, Menu
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_CLIENTES = [
  { id: 1, nome: "João Silva", cpf: "123.456.789-00", endereco: "Rua das Flores, 123 - Jardim Solar", telefone: "(11) 99999-0001", email: "joao@email.com" },
  { id: 2, nome: "Maria Santos", cpf: "987.654.321-00", endereco: "Av. B, 456 - Jardim", telefone: "(11) 99999-0002", email: "maria@email.com" },
  { id: 3, nome: "Pedro Costa", cpf: "456.789.123-00", endereco: "Rua C, 789 - Vila", telefone: "(11) 99999-0003", email: "pedro@email.com" },
  { id: 4, nome: "Ana Paula", cpf: "321.654.987-00", endereco: "Av. D, 321 - Parque", telefone: "(11) 99999-0004", email: "ana@email.com" },
  { id: 5, nome: "Ricardo Lima", cpf: "654.321.987-00", endereco: "Rua E, 654 - Centro", telefone: "(11) 99999-0005", email: "ricardo@email.com" },
  { id: 6, nome: "Juliana Mendes", cpf: "789.123.456-00", endereco: "Av. F, 987 - Lago", telefone: "(11) 99999-0006", email: "juliana@email.com" },
];

const MOCK_TECNICOS = [
  { id: 1, nome: "Carlos Santos", especialidade: "Inversores" },
  { id: 2, nome: "Ana Oliveira", especialidade: "Cabeamento" },
  { id: 3, nome: "Roberto Almeida", especialidade: "Módulos" },
];

const MOCK_ORDENS = [
  { id: "#0001", cliente: "João Silva", endereco: "Rua A, 123 - Centro", data: "16/03/2026", prioridade: "Alta", status: "Pendente", tecnico: "Carlos Santos", tipo: "Corretiva", descricao: "Inversor apresentando erro E-04 intermitente.", etapa: 1 },
  { id: "#0002", cliente: "Maria Santos", endereco: "Av. B, 456 - Jardim", data: "16/03/2026", prioridade: "Média", status: "Em andamento", tecnico: "Carlos Santos", tipo: "Preventiva", descricao: "Manutenção preventiva semestral agendada.", etapa: 3 },
  { id: "#0003", cliente: "Pedro Costa", endereco: "Rua C, 789 - Vila", data: "17/03/2026", prioridade: "Baixa", status: "Pendente", tecnico: "Ana Oliveira", tipo: "Preventiva", descricao: "Limpeza técnica dos módulos fotovoltaicos.", etapa: 1 },
  { id: "#0004", cliente: "Ana Paula", endereco: "Av. D, 321 - Parque", data: "17/03/2026", prioridade: "Alta", status: "Agendada", tecnico: "Carlos Santos", tipo: "Corretiva", descricao: "Queda de 40% na geração de energia.", etapa: 2 },
];

const MOCK_HISTORICO = [
  { id: "#1", data: "15/03/2026", cliente: "João Silva", tipo: "Preventiva", tecnico: "Carlos Santos", status: "Concluída" },
  { id: "#2", data: "14/03/2026", cliente: "Maria Santos", tipo: "Corretiva", tecnico: "Ana Oliveira", status: "Concluída" },
  { id: "#3", data: "12/03/2026", cliente: "Pedro Costa", tipo: "Preventiva", tecnico: "Carlos Santos", status: "Em andamento" },
  { id: "#4", data: "10/03/2026", cliente: "Ana Paula", tipo: "Corretiva", tecnico: "Não atribuído", status: "Pendente" },
  { id: "#5", data: "08/03/2026", cliente: "Ricardo Lima", tipo: "Preventiva", tecnico: "Ana Oliveira", status: "Concluída" },
  { id: "#6", data: "05/03/2026", cliente: "Juliana Mendes", tipo: "Corretiva", tecnico: "Carlos Santos", status: "Concluída" },
];

const MOCK_SOLICITACOES = [
  { id: 1, desc: "Limpeza preventiva dos painéis solares", data: "15/03/2026", status: "Concluída", obs: "Serviço realizado com sucesso", etapa: 5 },
  { id: 2, desc: "Painéis não estão gerando energia", data: "18/03/2026", status: "Em andamento", obs: null, etapa: 3 },
  { id: 3, desc: "Inversor apresentando erro E-04", data: "20/03/2026", status: "Pendente", obs: null, etapa: 1 },
  { id: 4, desc: "Queda de produção após chuva forte", data: "12/03/2026", status: "Concluída", obs: "Cabeamento reconectado", etapa: 5 },
  { id: 5, desc: "Agendamento de manutenção semestral", data: "10/03/2026", status: "Concluída", obs: "Todos os módulos OK", etapa: 5 },
];

const MOCK_ATIVIDADES = [
  { nome: "João Silva", acao: "Solicitou manutenção preventiva", tempo: "2 horas atrás" },
  { nome: "Maria Santos", acao: "OS #0002 iniciada pelo técnico", tempo: "4 horas atrás" },
  { nome: "Carlos Santos", acao: "Concluiu OS #0098 - Limpeza", tempo: "6 horas atrás" },
  { nome: "Ana Paula", acao: "Cadastrou novo sistema solar", tempo: "1 dia atrás" },
];

const MOCK_CHART_MENSAL = [
  { mes: "Jan", valor: 18 },
  { mes: "Fev", valor: 24 },
  { mes: "Mar", valor: 31 },
  { mes: "Abr", valor: 22 },
  { mes: "Mai", valor: 28 },
  { mes: "Jun", valor: 35 },
];

const MOCK_CHART_TIPOS = [
  { name: "Preventiva", value: 62 },
  { name: "Corretiva", value: 38 },
];

// ─── Styles ──────────────────────────────────────────────────────────────────

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

:root {
  --solar-primary: #10B981;
  --solar-primary-light: #34D399;
  --solar-primary-glow: rgba(16, 185, 129, 0.3);
  --solar-amber: #F59E0B;
  --solar-amber-glow: rgba(245, 158, 11, 0.3);
  --bg-body: #0B1120;
  --bg-surface: #111827;
  --bg-surface-hover: #1F2937;
  --bg-elevated: #1E293B;
  --bg-input: #0F172A;
  --border-default: rgba(255,255,255,0.08);
  --border-hover: rgba(255,255,255,0.15);
  --text-primary: #F1F5F9;
  --text-secondary: #94A3B8;
  --text-muted: #64748B;
  --role-admin: #A78BFA;
  --role-tecnico: #60A5FA;
  --role-cliente: #34D399;
}

* { font-family: 'Plus Jakarta Sans', sans-serif !important; }

body {
  background: var(--bg-body) !important;
  color: var(--text-primary) !important;
  margin: 0; padding: 0;
}

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-body); }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }

.btn-solar {
  background: linear-gradient(135deg, #10B981, #059669);
  color: #fff !important; border: none; font-weight: 700; border-radius: 12px;
  padding: 12px 28px; letter-spacing: 0.02em;
  transition: all 0.2s ease; cursor: pointer;
}
.btn-solar:hover {
  background: linear-gradient(135deg, #34D399, #10B981);
  color: #fff !important; transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.35);
}
.btn-solar:disabled {
  opacity: 0.5; cursor: not-allowed; transform: none !important;
  box-shadow: none !important;
}
.btn-solar-sm {
  padding: 8px 18px; font-size: 13px; border-radius: 10px;
}

.btn-solar-outline {
  background: transparent; color: var(--solar-primary) !important;
  border: 2px solid var(--solar-primary); font-weight: 700; border-radius: 12px;
  padding: 12px 28px; transition: all 0.2s ease; cursor: pointer;
}
.btn-solar-outline:hover {
  background: rgba(16, 185, 129, 0.1); color: var(--solar-primary-light) !important;
  border-color: var(--solar-primary-light);
}

.card-solar {
  background: var(--bg-surface); border: 1px solid var(--border-default);
  border-radius: 16px; transition: all 0.25s ease;
}
.card-solar:hover {
  border-color: var(--border-hover);
}

.card-solar-interactive:hover {
  border-color: var(--border-hover);
  transform: translateY(-3px);
  box-shadow: 0 12px 40px rgba(0,0,0,0.3);
}

.form-control, .form-select {
  background: var(--bg-input) !important; color: var(--text-primary) !important;
  border: 1px solid var(--border-default) !important; border-radius: 10px !important;
  font-size: 14px;
}
.form-control:focus, .form-select:focus {
  border-color: var(--solar-primary) !important;
  box-shadow: 0 0 0 3px var(--solar-primary-glow) !important;
  outline: none;
}
.form-control::placeholder { color: var(--text-muted) !important; }
.form-select option { background: var(--bg-elevated); color: var(--text-primary); }

.table { color: var(--text-secondary) !important; margin-bottom: 0; background: transparent !important; }
.table thead th {
  background: var(--bg-input) !important; color: var(--text-muted) !important;
  font-size: 11px; font-weight: 700; text-transform: uppercase;
  letter-spacing: 0.08em; border-bottom: 2px solid var(--border-default) !important;
  padding: 14px 16px; white-space: nowrap;
}
.table tbody td {
  padding: 14px 16px; vertical-align: middle;
  border-bottom: 1px solid var(--border-default) !important;
  color: var(--text-secondary) !important; background: transparent !important;
}
.table tbody tr { transition: background 0.15s; background: transparent !important; }
.table tbody tr:hover { background: var(--bg-surface-hover) !important; }
.table tbody tr:hover td { background: var(--bg-surface-hover) !important; }
.table-hover > tbody > tr:hover > * { --bs-table-bg-state: var(--bg-surface-hover); color: var(--text-secondary); }

.kpi-glow-green { box-shadow: 0 0 30px rgba(16, 185, 129, 0.08); }
.kpi-glow-amber { box-shadow: 0 0 30px rgba(245, 158, 11, 0.08); }
.kpi-glow-red { box-shadow: 0 0 30px rgba(239, 68, 68, 0.08); }
.kpi-glow-orange { box-shadow: 0 0 30px rgba(251, 146, 60, 0.08); }
.kpi-glow-purple { box-shadow: 0 0 30px rgba(167, 139, 250, 0.08); }
.kpi-glow-blue { box-shadow: 0 0 30px rgba(96, 165, 250, 0.08); }
.kpi-glow-gray { box-shadow: 0 0 30px rgba(148, 163, 184, 0.08); }

.sidebar-item {
  display: flex; align-items: center; gap: 12px;
  padding: 11px 18px; margin: 2px 12px;
  border-radius: 10px; cursor: pointer;
  color: var(--text-secondary); font-weight: 600; font-size: 14px;
  transition: all 0.2s ease; border-left: 3px solid transparent;
  text-decoration: none;
}
.sidebar-item:hover {
  background: rgba(255,255,255,0.03); color: var(--text-secondary);
}
.sidebar-item.active {
  background: rgba(16, 185, 129, 0.1);
  border-left-color: var(--solar-primary);
  color: var(--solar-primary);
}

.modal-overlay {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.7); backdrop-filter: blur(4px);
  z-index: 1050; display: flex; align-items: center; justify-content: center;
  animation: fadeIn 0.2s ease;
}
.modal-solar {
  background: var(--bg-elevated); border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px; width: 90%; max-width: 700px; max-height: 85vh;
  overflow-y: auto; animation: scaleIn 0.25s ease;
}
.modal-solar-lg { max-width: 900px; }

@keyframes fadeIn {
  from { opacity: 0; } to { opacity: 1; }
}
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes slideInRight {
  from { opacity: 0; transform: translateX(100px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5); }
  50% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
}

/* ─── Landing Page ─── */
.landing-page {
  min-height: 100vh; background: #0B1120;
  position: relative; overflow: hidden;
}
.landing-page::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(16,185,129,0.08), transparent),
    radial-gradient(ellipse 60% 40% at 80% 60%, rgba(96,165,250,0.04), transparent),
    radial-gradient(ellipse 50% 50% at 20% 80%, rgba(167,139,250,0.04), transparent);
  pointer-events: none;
}
.landing-grid {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
}
.landing-content {
  position: relative; z-index: 1;
  display: flex; flex-direction: column; align-items: center;
  justify-content: center; min-height: 100vh; padding: 40px 20px;
}
.landing-logo-glow {
  width: 80px; height: 80px; border-radius: 24px;
  background: linear-gradient(135deg, #10B981, #059669);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 32px; position: relative;
  box-shadow: 0 0 60px rgba(16,185,129,0.25), 0 0 120px rgba(16,185,129,0.1);
  animation: floatLogo 3s ease-in-out infinite;
}
@keyframes floatLogo {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
.landing-title {
  font-size: 56px; font-weight: 900; letter-spacing: -0.04em;
  text-align: center; line-height: 1.1; margin-bottom: 16px;
  color: #F1F5F9;
}
.landing-title span { color: #10B981; }
@media (max-width: 768px) { .landing-title { font-size: 36px; } }
.landing-subtitle {
  font-size: 18px; color: #94A3B8; text-align: center;
  max-width: 580px; line-height: 1.7; margin-bottom: 56px; font-weight: 500;
}
.landing-cards {
  display: flex; gap: 24px; flex-wrap: wrap; justify-content: center;
  margin-bottom: 48px; max-width: 900px;
}
.landing-card {
  background: rgba(17,24,39,0.8); border: 1px solid rgba(255,255,255,0.06);
  border-radius: 20px; padding: 36px 32px; width: 270px;
  cursor: pointer; transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: center; position: relative; overflow: hidden;
  backdrop-filter: blur(10px);
}
.landing-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, transparent, var(--card-accent), transparent);
  opacity: 0; transition: opacity 0.35s;
}
.landing-card:hover::before { opacity: 1; }
.landing-card:hover {
  transform: translateY(-8px);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 40px var(--card-glow);
}
.landing-card-icon {
  width: 64px; height: 64px; border-radius: 18px;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 20px; transition: transform 0.3s;
}
.landing-card:hover .landing-card-icon { transform: scale(1.1); }
.landing-card-title {
  font-size: 18px; font-weight: 800; color: #F1F5F9;
  margin-bottom: 6px; letter-spacing: -0.02em;
}
.landing-card-user {
  font-size: 13px; font-weight: 600; margin-bottom: 14px;
}
.landing-card-desc {
  font-size: 13px; color: #64748B; line-height: 1.6;
}
.landing-card-enter {
  display: inline-flex; align-items: center; gap: 8px;
  margin-top: 20px; font-size: 13px; font-weight: 700;
  color: #64748B; transition: all 0.25s;
}
.landing-card:hover .landing-card-enter { color: #F1F5F9; gap: 12px; }
.landing-features {
  display: flex; gap: 40px; flex-wrap: wrap; justify-content: center;
  margin-bottom: 32px;
}
.landing-feature {
  display: flex; align-items: center; gap: 10px;
  color: #64748B; font-size: 13px; font-weight: 600;
}
.landing-feature-dot {
  width: 6px; height: 6px; border-radius: 50%; background: #10B981;
}
.landing-footer {
  color: #374151; font-size: 12px; font-weight: 500; text-align: center;
}
.landing-footer span { color: #10B981; font-weight: 700; }

.toast-solar {
  position: fixed; top: 20px; right: 20px; z-index: 1100;
  background: var(--bg-elevated); border: 1px solid rgba(255,255,255,0.1);
  border-left: 4px solid var(--solar-primary); border-radius: 12px;
  padding: 16px 24px; min-width: 300px;
  animation: slideInRight 0.3s ease;
  box-shadow: 0 12px 40px rgba(0,0,0,0.4);
}

.role-dropdown {
  position: relative; display: inline-block;
}
.role-dropdown-menu {
  position: absolute; top: calc(100% + 8px); right: 0;
  background: var(--bg-elevated); border: 1px solid var(--border-default);
  border-radius: 12px; padding: 6px; min-width: 200px; z-index: 1060;
  box-shadow: 0 12px 40px rgba(0,0,0,0.4);
  animation: scaleIn 0.15s ease;
}
.role-dropdown-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 14px; border-radius: 8px; cursor: pointer;
  color: var(--text-secondary); font-weight: 600; font-size: 14px;
  transition: all 0.15s ease; border: none; background: none; width: 100%;
}
.role-dropdown-item:hover { background: rgba(255,255,255,0.05); color: var(--text-primary); }

.timeline-step-circle {
  width: 32px; height: 32px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; flex-shrink: 0;
  transition: all 0.3s ease;
}
.timeline-line {
  flex: 1; height: 3px; border-radius: 2px; min-width: 20px;
}
`;

// ─── Color Helpers ───────────────────────────────────────────────────────────

const BADGE_COLORS = {
  "Alta": { bg: "rgba(239,68,68,0.15)", text: "#F87171", border: "rgba(239,68,68,0.3)" },
  "Média": { bg: "rgba(245,158,11,0.15)", text: "#FBBF24", border: "rgba(245,158,11,0.3)" },
  "Baixa": { bg: "rgba(96,165,250,0.15)", text: "#60A5FA", border: "rgba(96,165,250,0.3)" },
  "Normal": { bg: "rgba(96,165,250,0.15)", text: "#60A5FA", border: "rgba(96,165,250,0.3)" },
  "Urgente": { bg: "rgba(239,68,68,0.15)", text: "#F87171", border: "rgba(239,68,68,0.3)" },
  "Pendente": { bg: "rgba(251,146,60,0.15)", text: "#FB923C", border: "rgba(251,146,60,0.3)" },
  "Em andamento": { bg: "rgba(96,165,250,0.15)", text: "#60A5FA", border: "rgba(96,165,250,0.3)" },
  "Agendada": { bg: "rgba(52,211,153,0.15)", text: "#34D399", border: "rgba(52,211,153,0.3)" },
  "Concluída": { bg: "rgba(16,185,129,0.15)", text: "#10B981", border: "rgba(16,185,129,0.3)" },
  "Preventiva": { bg: "rgba(167,139,250,0.15)", text: "#A78BFA", border: "rgba(167,139,250,0.3)" },
  "Corretiva": { bg: "rgba(251,113,133,0.15)", text: "#FB7185", border: "rgba(251,113,133,0.3)" },
};

const GLOW_MAP = {
  green: "kpi-glow-green", amber: "kpi-glow-amber", red: "kpi-glow-red",
  orange: "kpi-glow-orange", purple: "kpi-glow-purple", blue: "kpi-glow-blue",
  gray: "kpi-glow-gray",
};

const COLOR_MAP = {
  green: { bg: "rgba(16,185,129,0.12)", text: "#10B981" },
  amber: { bg: "rgba(245,158,11,0.12)", text: "#F59E0B" },
  red: { bg: "rgba(239,68,68,0.12)", text: "#EF4444" },
  orange: { bg: "rgba(251,146,60,0.12)", text: "#FB923C" },
  purple: { bg: "rgba(167,139,250,0.12)", text: "#A78BFA" },
  blue: { bg: "rgba(96,165,250,0.12)", text: "#60A5FA" },
  gray: { bg: "rgba(148,163,184,0.12)", text: "#94A3B8" },
};

// ─── Reusable Components ─────────────────────────────────────────────────────

function Badge({ text }) {
  const colors = BADGE_COLORS[text] || { bg: "rgba(148,163,184,0.15)", text: "#94A3B8", border: "rgba(148,163,184,0.3)" };
  return (
    <span className="badge rounded-pill" style={{
      background: colors.bg, color: colors.text,
      border: `1px solid ${colors.border}`,
      fontWeight: 600, fontSize: "12px", padding: "5px 12px",
    }}>{text}</span>
  );
}

function StatCard({ icon: Icon, label, value, color, trend }) {
  const c = COLOR_MAP[color] || COLOR_MAP.green;
  return (
    <div className={`card-solar card-solar-interactive p-4 h-100 ${GLOW_MAP[color] || ""}`}>
      <div className="d-flex align-items-start justify-content-between">
        <div>
          <div style={{ fontSize: "32px", fontWeight: 800, color: "#F1F5F9", lineHeight: 1.1 }}>{value}</div>
          <div style={{ color: "#94A3B8", fontSize: "14px", fontWeight: 600, marginTop: "6px" }}>{label}</div>
        </div>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: c.bg, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon size={22} color={c.text} />
        </div>
      </div>
      {trend && (
        <div className="mt-3 d-flex align-items-center gap-1" style={{ fontSize: "13px", fontWeight: 600, color: "#10B981" }}>
          <ArrowUpRight size={14} /> {trend}
        </div>
      )}
    </div>
  );
}

function PageHeader({ title, subtitle, highlight }) {
  return (
    <div className="mb-4">
      <h1 style={{
        fontSize: "28px", fontWeight: 800, color: "#F1F5F9",
        letterSpacing: "-0.03em", lineHeight: 1.2, margin: 0,
      }}>
        {title} {highlight && <span style={{ color: "#10B981" }}>{highlight}</span>}
      </h1>
      {subtitle && <p style={{ color: "#94A3B8", fontSize: "14px", marginTop: "6px", marginBottom: 0 }}>{subtitle}</p>}
    </div>
  );
}

function StatusTimeline({ etapa }) {
  const steps = ["Aberta", "Técnico Atribuído", "Em Manutenção", "Teste de Geração", "Concluída"];
  return (
    <div className="d-flex align-items-center w-100" style={{ gap: 0 }}>
      {steps.map((step, i) => {
        const stepNum = i + 1;
        const done = stepNum < etapa;
        const current = stepNum === etapa;
        const future = stepNum > etapa;
        return (
          <React.Fragment key={i}>
            <div className="d-flex flex-column align-items-center" style={{ minWidth: 60 }}>
              <div className="timeline-step-circle" style={{
                background: done ? "#10B981" : current ? "transparent" : "#1E293B",
                border: done ? "2px solid #10B981" : current ? "2px solid #10B981" : "2px solid rgba(255,255,255,0.15)",
                color: done || current ? "#fff" : "#64748B",
                animation: current ? "pulse 2s infinite" : "none",
                boxShadow: current ? "0 0 0 0 rgba(16,185,129,0.5)" : "none",
              }}>
                {done ? <CheckCircle size={16} /> : stepNum}
              </div>
              <div style={{
                fontSize: "10px", fontWeight: 600, marginTop: "6px", textAlign: "center",
                color: current ? "#F1F5F9" : done ? "#10B981" : "#64748B",
                maxWidth: 80, lineHeight: 1.2,
              }}>{step}</div>
            </div>
            {i < steps.length - 1 && (
              <div className="timeline-line" style={{
                background: done ? "#10B981" : "rgba(255,255,255,0.1)",
                borderTop: future && !done ? "2px dashed rgba(255,255,255,0.15)" : "none",
                height: future && !done ? 0 : 3,
                marginTop: -20,
              }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function ModalWrapper({ show, onClose, title, badge, large, children }) {
  if (!show) return null;
  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal-solar ${large ? "modal-solar-lg" : ""}`} onClick={(e) => e.stopPropagation()}>
        <div className="d-flex align-items-center justify-content-between p-4" style={{
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}>
          <div className="d-flex align-items-center gap-3">
            <h5 style={{ margin: 0, fontWeight: 800, color: "#F1F5F9", fontSize: "18px" }}>{title}</h5>
            {badge && <Badge text={badge} />}
          </div>
          <button onClick={onClose} style={{
            background: "rgba(255,255,255,0.05)", border: "none", borderRadius: 8,
            width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "#94A3B8", transition: "all 0.15s",
          }}
          onMouseEnter={(e) => { e.target.style.background = "rgba(255,255,255,0.1)"; }}
          onMouseLeave={(e) => { e.target.style.background = "rgba(255,255,255,0.05)"; }}>
            <X size={18} />
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

function ToastNotification({ show, message, onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);
  if (!show) return null;
  return (
    <div className="toast-solar d-flex align-items-center gap-3">
      <CheckCircle size={20} color="#10B981" />
      <span style={{ fontWeight: 600, color: "#F1F5F9", fontSize: "14px" }}>{message}</span>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function SolarGridCare() {
  const [showLanding, setShowLanding] = useState(true);
  const [role, setRole] = useState("admin");
  const [activeScreen, setActiveScreen] = useState("dashboard");
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Modals
  const [modalOS, setModalOS] = useState(null);
  const [modalCadCliente, setModalCadCliente] = useState(false);
  const [modalCadSistema, setModalCadSistema] = useState(false);
  const [modalRelatorios, setModalRelatorios] = useState(false);

  // Toast
  const [toast, setToast] = useState({ show: false, message: "" });
  const showToast = useCallback((msg) => setToast({ show: true, message: msg }), []);

  // Filters (Histórico)
  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroData, setFiltroData] = useState("");

  // Client form
  const [clienteForm, setClienteForm] = useState({ nome: "", cpf: "", endereco: "", telefone: "", email: "", telhado: "", paineis: "" });

  // Sistema form
  const [sistemaForm, setSistemaForm] = useState({ cliente: "", endereco: "", potencia: "", modulos: "", inversor: "", dataInstalacao: "" });

  // Solicitação form
  const [solicitacaoForm, setSolicitacaoForm] = useState({ descricao: "", tipo: "", urgencia: "" });
  const [solicitacaoEnviada, setSolicitacaoEnviada] = useState(false);

  // Ordens (mutable for tech updates)
  const [ordens, setOrdens] = useState(MOCK_ORDENS);

  // Reset screen on role change
  useEffect(() => {
    if (role === "admin") setActiveScreen("dashboard");
    else if (role === "tecnico") setActiveScreen("minhas-ordens");
    else setActiveScreen("solicitar");
  }, [role]);

  // ─── Role Config ─────────────────────────────────────────────────────────

  const roleConfig = {
    admin: {
      label: "Administrador", color: "#A78BFA", user: "Admin Master",
      screens: [
        { key: "dashboard", label: "Dashboard", icon: Home },
        { key: "tecnico-area", label: "Área do Técnico", icon: ClipboardList },
        { key: "historico", label: "Histórico", icon: History },
        { key: "admin-panel", label: "Administração", icon: Settings },
      ],
    },
    tecnico: {
      label: "Técnico", color: "#60A5FA", user: "Carlos Santos",
      screens: [
        { key: "minhas-ordens", label: "Minhas Ordens", icon: ClipboardList },
        { key: "historico-tec", label: "Histórico", icon: History },
      ],
    },
    cliente: {
      label: "Cliente", color: "#34D399", user: "João Silva",
      screens: [
        { key: "solicitar", label: "Solicitar Manutenção", icon: PlusCircle },
        { key: "minhas-solicitacoes", label: "Minhas Solicitações", icon: FileText },
      ],
    },
  };

  const cfg = roleConfig[role];

  // ─── Filtered Histórico ──────────────────────────────────────────────────

  const filteredHistorico = MOCK_HISTORICO.filter((item) => {
    if (filtroStatus && item.status !== filtroStatus) return false;
    if (filtroTipo && item.tipo !== filtroTipo) return false;
    if (filtroData) {
      const [y, m, d] = filtroData.split("-");
      const formatted = `${d}/${m}/${y}`;
      if (item.data !== formatted) return false;
    }
    return true;
  });

  // ─── Sidebar ─────────────────────────────────────────────────────────────

  function renderSidebar() {
    return (
      <div style={{
        width: 260, minHeight: "100vh", background: "#0B0F1A",
        borderRight: "1px solid rgba(255,255,255,0.05)",
        display: "flex", flexDirection: "column", flexShrink: 0,
      }}>
        {/* Logo */}
        <div className="d-flex align-items-center gap-3 px-4 py-4">
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: "linear-gradient(135deg, #10B981, #34D399)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Sun size={22} color="#fff" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: "16px", color: "#F1F5F9", letterSpacing: "-0.02em" }}>
              SolarGrid <span style={{ color: "#10B981" }}>Care</span>
            </div>
            <div style={{ fontSize: "11px", color: "#64748B", fontWeight: 600 }}>
              {role === "tecnico" ? "Painel do Técnico" : role === "cliente" ? "Manutenção Simplificada" : "Gestão de Manutenção"}
            </div>
          </div>
        </div>

        <div style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", margin: "0 20px" }} />

        {/* Nav Items */}
        <div className="py-3" style={{ flex: 1 }}>
          <div style={{ padding: "0 20px", marginBottom: 8 }}>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Menu
            </span>
          </div>
          {cfg.screens.map((s) => (
            <div
              key={s.key}
              className={`sidebar-item ${activeScreen === s.key ? "active" : ""}`}
              onClick={() => setActiveScreen(s.key)}
            >
              <s.icon size={18} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Cliente special card */}
        {role === "cliente" && (
          <div className="mx-3 mb-3 p-3" style={{
            background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: 12,
          }}>
            <div className="d-flex align-items-center gap-2 mb-1">
              <Sun size={14} color="#10B981" />
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#10B981" }}>Sistema Cadastrado</span>
            </div>
            <div style={{ fontSize: "12px", color: "#94A3B8" }}>Rua das Flores, 123 — Jardim Solar</div>
          </div>
        )}

        {/* User */}
        <div className="px-4 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="d-flex align-items-center gap-3 mb-3">
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "rgba(255,255,255,0.05)",
              border: `2px solid ${cfg.color}`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <User size={16} color={cfg.color} />
            </div>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#F1F5F9" }}>{cfg.user}</div>
              <div style={{ fontSize: "11px", color: cfg.color, fontWeight: 600 }}>{cfg.label}</div>
            </div>
          </div>
          <button onClick={() => setShowLanding(true)} style={{
            width: "100%", background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)", borderRadius: 10,
            padding: "9px 14px", cursor: "pointer", display: "flex",
            alignItems: "center", gap: 8, color: "#64748B",
            fontSize: "12px", fontWeight: 600, transition: "all 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "#94A3B8"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.color = "#64748B"; }}>
            <LogOut size={14} /> Voltar ao Início
          </button>
        </div>
      </div>
    );
  }

  // ─── Top Bar ─────────────────────────────────────────────────────────────

  function renderTopBar() {
    return (
      <div style={{
        height: 64, background: "#111827",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 24px", position: "sticky", top: 0, zIndex: 1000,
      }}>
        <div className="d-flex align-items-center gap-3">
          <div style={{ color: "#64748B", fontSize: "14px" }}>
            {cfg.screens.find((s) => s.key === activeScreen)?.label || ""}
          </div>
        </div>
        <div className="d-flex align-items-center gap-3">
          {/* Notifications placeholder */}
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "rgba(255,255,255,0.05)", display: "flex",
            alignItems: "center", justifyContent: "center", cursor: "pointer",
          }}>
            <Bell size={18} color="#64748B" />
          </div>

          {/* Role Switcher */}
          <div className="role-dropdown">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12, padding: "8px 16px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 10,
                color: "#F1F5F9", fontWeight: 600, fontSize: "13px",
              }}
            >
              <div style={{
                width: 8, height: 8, borderRadius: "50%",
                background: cfg.color,
              }} />
              {cfg.label}
              <ChevronDown size={14} color="#64748B" />
            </button>
            {roleDropdownOpen && (
              <div className="role-dropdown-menu">
                {Object.entries(roleConfig).map(([key, val]) => (
                  <button key={key} className="role-dropdown-item" onClick={() => {
                    setRole(key);
                    setRoleDropdownOpen(false);
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: val.color }} />
                    {val.label}
                    {role === key && <CheckCircle size={14} color="#10B981" style={{ marginLeft: "auto" }} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── ADMIN: Dashboard ────────────────────────────────────────────────────

  function renderDashboard() {
    const kpis = [
      { icon: Wrench, label: "Manutenções Ativas", value: "24", color: "amber", trend: "+12% ↑" },
      { icon: CheckCircle, label: "Concluídas (mês)", value: "156", color: "green", trend: "+8% ↑" },
      { icon: AlertCircle, label: "Pendentes", value: "8", color: "orange", trend: "-3% ↓" },
      { icon: Users, label: "Clientes Ativos", value: "342", color: "purple", trend: "+5% ↑" },
    ];

    const acoes = [
      { icon: Wrench, title: "Solicitar Manutenção", desc: "Abrir nova solicitação de serviço", color: "amber" },
      { icon: Clock, title: "Ver Histórico", desc: "Consultar manutenções realizadas", color: "blue", screen: "historico" },
      { icon: ClipboardList, title: "Área do Técnico", desc: "Gerenciar ordens de serviço", color: "orange", screen: "tecnico-area" },
      { icon: Settings, title: "Administração", desc: "Painel administrativo", color: "purple", screen: "admin-panel" },
    ];

    return (
      <>
        <PageHeader title="Bem-vindo ao" highlight="SolarGrid Care" subtitle="Painel de controle da gestão de manutenção fotovoltaica" />

        {/* KPIs */}
        <div className="row g-3 mb-4">
          {kpis.map((kpi, i) => (
            <div key={i} className="col-sm-6 col-lg-3">
              <StatCard {...kpi} />
            </div>
          ))}
        </div>

        {/* Ações Rápidas */}
        <h6 style={{ fontWeight: 700, color: "#94A3B8", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 16 }}>
          Ações Rápidas
        </h6>
        <div className="row g-3 mb-4">
          {acoes.map((a, i) => {
            const c = COLOR_MAP[a.color];
            return (
              <div key={i} className="col-sm-6">
                <div
                  className="card-solar card-solar-interactive p-4"
                  style={{ cursor: "pointer" }}
                  onClick={() => { if (a.screen) setActiveScreen(a.screen); }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div style={{
                      width: 48, height: 48, borderRadius: 14,
                      background: c.bg, display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <a.icon size={22} color={c.text} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "15px" }}>{a.title}</div>
                      <div style={{ color: "#94A3B8", fontSize: "13px" }}>{a.desc}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Atividades Recentes */}
        <div className="card-solar p-0">
          <div className="p-4 pb-2">
            <h6 style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "16px", margin: 0 }}>
              <Activity size={16} style={{ marginRight: 8, color: "#10B981" }} />
              Atividades Recentes
            </h6>
          </div>
          <div>
            {MOCK_ATIVIDADES.map((a, i) => (
              <div key={i} className="d-flex align-items-center justify-content-between px-4 py-3"
                style={{ borderBottom: i < MOCK_ATIVIDADES.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                <div className="d-flex align-items-center gap-3">
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: "#1E293B", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "14px", fontWeight: 700, color: "#94A3B8",
                  }}>
                    {a.nome.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <span style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "14px" }}>{a.nome}</span>
                    <span style={{ color: "#94A3B8", fontSize: "14px", marginLeft: 8 }}>{a.acao}</span>
                  </div>
                </div>
                <span style={{ color: "#64748B", fontSize: "12px", fontWeight: 600, whiteSpace: "nowrap" }}>{a.tempo}</span>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  // ─── Ordens Table (shared between Admin and Tech) ────────────────────────

  function renderOrdensTable(title, subtitle, showUpdateBtn) {
    const ordensKpis = [
      { icon: AlertCircle, label: "Ordens Pendentes", value: String(ordens.filter(o => o.status === "Pendente").length), color: "orange" },
      { icon: Clock, label: "Em Andamento", value: String(ordens.filter(o => o.status === "Em andamento").length), color: "blue" },
      { icon: CheckCircle, label: "Concluídas (mês)", value: "12", color: "green" },
    ];

    return (
      <>
        <PageHeader title={title} subtitle={subtitle} />

        <div className="row g-3 mb-4">
          {ordensKpis.map((kpi, i) => (
            <div key={i} className="col-sm-6 col-lg-4">
              <StatCard {...kpi} />
            </div>
          ))}
        </div>

        <div className="card-solar p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>OS</th><th>Cliente</th><th>Endereço</th><th>Data</th><th>Prioridade</th><th>Status</th><th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {ordens.map((o, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>{o.id}</td>
                    <td>{o.cliente}</td>
                    <td style={{ color: "#94A3B8", fontSize: "13px" }}>{o.endereco}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{o.data}</td>
                    <td><Badge text={o.prioridade} /></td>
                    <td><Badge text={o.status} /></td>
                    <td>
                      <button className="btn btn-solar btn-solar-sm d-flex align-items-center gap-2"
                        onClick={() => setModalOS({ ...o, showUpdate: showUpdateBtn })}>
                        <Eye size={14} /> Ver Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  }

  // ─── Modal: OS Details ───────────────────────────────────────────────────

  function renderModalOS() {
    if (!modalOS) return null;
    const o = modalOS;

    const handleStatusUpdate = (newStatus) => {
      setOrdens(prev => prev.map(ord =>
        ord.id === o.id ? { ...ord, status: newStatus } : ord
      ));
      setModalOS({ ...o, status: newStatus });
      showToast(`Status da ${o.id} atualizado para "${newStatus}"`);
    };

    return (
      <ModalWrapper show={true} onClose={() => setModalOS(null)} title={`Ordem de Serviço ${o.id}`} badge={o.status} large>
        {/* Info Grid */}
        <div className="row g-3 mb-4">
          {[
            { label: "Cliente", value: o.cliente },
            { label: "Endereço", value: o.endereco },
            { label: "Data", value: o.data },
            { label: "Prioridade", value: o.prioridade, badge: true },
            { label: "Técnico", value: o.tecnico },
            { label: "Tipo", value: o.tipo, badge: true },
          ].map((field, i) => (
            <div key={i} className="col-md-6">
              <div style={{ fontSize: "11px", color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                {field.label}
              </div>
              {field.badge ? <Badge text={field.value} /> : (
                <div style={{ color: "#F1F5F9", fontWeight: 600, fontSize: "14px" }}>{field.value}</div>
              )}
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mb-4 p-3" style={{ background: "rgba(255,255,255,0.03)", borderRadius: 12 }}>
          <div style={{ fontSize: "11px", color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>
            Descrição
          </div>
          <div style={{ color: "#CBD5E1", fontSize: "14px" }}>{o.descricao}</div>
        </div>

        {/* Timeline */}
        <div className="mb-4">
          <div style={{ fontSize: "11px", color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 16 }}>
            Progresso da Ordem
          </div>
          <StatusTimeline etapa={o.etapa} />
        </div>

        {/* Observações */}
        <div className="p-3 mb-4" style={{
          background: "rgba(16,185,129,0.05)", borderRadius: 12,
          borderLeft: "3px solid #10B981",
        }}>
          <div style={{ fontSize: "12px", color: "#64748B", fontWeight: 700, marginBottom: 4 }}>Observações do Técnico</div>
          <div style={{ color: "#94A3B8", fontSize: "13px" }}>
            {o.status === "Concluída" ? "Serviço concluído com sucesso. Todos os testes de geração aprovados."
              : o.status === "Em andamento" ? "Manutenção em andamento. Equipamento em análise."
              : "Aguardando início da manutenção."}
          </div>
        </div>

        {/* Tech Update Button */}
        {o.showUpdate && (
          <div className="d-flex align-items-center gap-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "#94A3B8", whiteSpace: "nowrap" }}>
              Atualizar Status:
            </label>
            <select className="form-select" style={{ maxWidth: 220 }}
              value={o.status}
              onChange={(e) => handleStatusUpdate(e.target.value)}>
              <option value="Pendente">Pendente</option>
              <option value="Em andamento">Em andamento</option>
              <option value="Agendada">Agendada</option>
              <option value="Concluída">Concluída</option>
            </select>
          </div>
        )}
      </ModalWrapper>
    );
  }

  // ─── ADMIN: Histórico ────────────────────────────────────────────────────

  function renderHistorico() {
    return (
      <>
        <PageHeader title="Histórico de" highlight="Manutenções" subtitle="Consulte todas as manutenções realizadas e em andamento" />

        {/* Filters */}
        <div className="card-solar p-3 mb-4">
          <div className="d-flex gap-3 align-items-center flex-wrap">
            <select className="form-select form-select-sm" style={{ width: "auto", minWidth: 160 }}
              value={filtroStatus} onChange={(e) => setFiltroStatus(e.target.value)}>
              <option value="">Todos os Status</option>
              <option value="Concluída">Concluída</option>
              <option value="Em andamento">Em andamento</option>
              <option value="Pendente">Pendente</option>
            </select>
            <select className="form-select form-select-sm" style={{ width: "auto", minWidth: 160 }}
              value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
              <option value="">Todos os Tipos</option>
              <option value="Preventiva">Preventiva</option>
              <option value="Corretiva">Corretiva</option>
            </select>
            <input type="date" className="form-control form-control-sm" style={{ width: "auto" }}
              value={filtroData} onChange={(e) => setFiltroData(e.target.value)} />
            {(filtroStatus || filtroTipo || filtroData) && (
              <button className="btn btn-solar-outline" style={{ padding: "6px 14px", fontSize: "13px" }}
                onClick={() => { setFiltroStatus(""); setFiltroTipo(""); setFiltroData(""); }}>
                Limpar Filtros
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="card-solar p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr><th>ID</th><th>Data</th><th>Cliente</th><th>Tipo</th><th>Técnico</th><th>Status</th></tr>
              </thead>
              <tbody>
                {filteredHistorico.length === 0 ? (
                  <tr><td colSpan={6} style={{ textAlign: "center", padding: 40, color: "#64748B" }}>
                    Nenhum registro encontrado com os filtros selecionados.
                  </td></tr>
                ) : filteredHistorico.map((h, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>{h.id}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{h.data}</td>
                    <td>{h.cliente}</td>
                    <td><Badge text={h.tipo} /></td>
                    <td style={{ color: h.tecnico === "Não atribuído" ? "#64748B" : "#F1F5F9" }}>{h.tecnico}</td>
                    <td><Badge text={h.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  }

  // ─── ADMIN: Painel Administrativo ────────────────────────────────────────

  function renderAdminPanel() {
    const adminKpis = [
      { icon: Users, label: "Clientes Ativos", value: "342", color: "purple", trend: "+5% ↑" },
      { icon: Sun, label: "Sistemas Ativos", value: "428", color: "amber", trend: "+3% ↑" },
      { icon: Wrench, label: "Técnicos", value: "12", color: "orange" },
      { icon: FileText, label: "OS Concluídas", value: "1.245", color: "green", trend: "+15% ↑" },
    ];

    const cards = [
      { icon: UserPlus, title: "Cadastrar Cliente", desc: "Adicionar novo cliente ao sistema", color: "green", action: () => setModalCadCliente(true) },
      { icon: Sun, title: "Cadastrar Sistema Solar", desc: "Registrar nova instalação fotovoltaica", color: "blue", action: () => setModalCadSistema(true) },
      { icon: Users, title: "Gerenciar Técnicos", desc: "Adicionar e editar técnicos", color: "orange", action: () => showToast("Módulo em desenvolvimento") },
      { icon: FileText, title: "Gerar Ordem de Serviço", desc: "Criar nova OS manualmente", color: "purple", action: () => showToast("Módulo em desenvolvimento") },
      { icon: BarChart3, title: "Gerar Relatórios", desc: "Visualizar métricas e análises", color: "amber", action: () => setModalRelatorios(true) },
      { icon: Settings, title: "Configurações", desc: "Ajustes gerais do sistema", color: "gray", action: () => showToast("Módulo em desenvolvimento") },
    ];

    return (
      <>
        <PageHeader title="Painel" highlight="Administrativo" subtitle="Gerencie clientes, sistemas e ordens de serviço" />

        <div className="row g-3 mb-4">
          {adminKpis.map((kpi, i) => (
            <div key={i} className="col-sm-6 col-lg-3">
              <StatCard {...kpi} />
            </div>
          ))}
        </div>

        <h6 style={{ fontWeight: 700, color: "#94A3B8", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 16 }}>
          Gerenciamento
        </h6>
        <div className="row g-3">
          {cards.map((card, i) => {
            const c = COLOR_MAP[card.color];
            return (
              <div key={i} className="col-sm-6 col-lg-4">
                <div className="card-solar card-solar-interactive p-4 h-100"
                  style={{ cursor: "pointer" }} onClick={card.action}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 14, marginBottom: 16,
                    background: c.bg, display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <card.icon size={22} color={c.text} />
                  </div>
                  <div style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "15px", marginBottom: 4 }}>{card.title}</div>
                  <div style={{ color: "#94A3B8", fontSize: "13px" }}>{card.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  // ─── Modal: Cadastrar Cliente ────────────────────────────────────────────

  function renderModalCadCliente() {
    return (
      <ModalWrapper show={modalCadCliente} onClose={() => setModalCadCliente(false)} title="Cadastrar Novo Cliente" large>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Nome Completo</label>
            <input className="form-control" placeholder="Nome completo do cliente"
              value={clienteForm.nome} onChange={(e) => setClienteForm({ ...clienteForm, nome: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>CPF/CNPJ</label>
            <input className="form-control" placeholder="000.000.000-00"
              value={clienteForm.cpf} onChange={(e) => setClienteForm({ ...clienteForm, cpf: e.target.value })} />
          </div>
          <div className="col-12">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Endereço</label>
            <input className="form-control" placeholder="Endereço completo"
              value={clienteForm.endereco} onChange={(e) => setClienteForm({ ...clienteForm, endereco: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Telefone</label>
            <input className="form-control" placeholder="(00) 00000-0000"
              value={clienteForm.telefone} onChange={(e) => setClienteForm({ ...clienteForm, telefone: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>E-mail</label>
            <input className="form-control" type="email" placeholder="email@exemplo.com"
              value={clienteForm.email} onChange={(e) => setClienteForm({ ...clienteForm, email: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Tipo de Telhado</label>
            <select className="form-select" value={clienteForm.telhado}
              onChange={(e) => setClienteForm({ ...clienteForm, telhado: e.target.value })}>
              <option value="">Selecione...</option>
              <option value="Cerâmico">Cerâmico</option>
              <option value="Metálico">Metálico</option>
              <option value="Fibrocimento">Fibrocimento</option>
              <option value="Laje">Laje</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Quantidade de Painéis</label>
            <input className="form-control" type="number" placeholder="0"
              value={clienteForm.paineis} onChange={(e) => setClienteForm({ ...clienteForm, paineis: e.target.value })} />
          </div>
        </div>
        <div className="d-flex gap-3 mt-4 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <button className="btn btn-solar" onClick={() => {
            setModalCadCliente(false);
            setClienteForm({ nome: "", cpf: "", endereco: "", telefone: "", email: "", telhado: "", paineis: "" });
            showToast("Cliente cadastrado com sucesso!");
          }}>Salvar</button>
          <button className="btn btn-solar-outline" onClick={() => setModalCadCliente(false)}>Cancelar</button>
        </div>
      </ModalWrapper>
    );
  }

  // ─── Modal: Cadastrar Sistema Solar ──────────────────────────────────────

  function renderModalCadSistema() {
    return (
      <ModalWrapper show={modalCadSistema} onClose={() => setModalCadSistema(false)} title="Cadastrar Sistema Solar" large>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Cliente Vinculado</label>
            <select className="form-select" value={sistemaForm.cliente}
              onChange={(e) => setSistemaForm({ ...sistemaForm, cliente: e.target.value })}>
              <option value="">Selecione o cliente...</option>
              {MOCK_CLIENTES.map((c) => (
                <option key={c.id} value={c.nome}>{c.nome}</option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Endereço da Instalação</label>
            <input className="form-control" placeholder="Endereço completo"
              value={sistemaForm.endereco} onChange={(e) => setSistemaForm({ ...sistemaForm, endereco: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Potência Instalada (kWp)</label>
            <input className="form-control" type="number" placeholder="0.00"
              value={sistemaForm.potencia} onChange={(e) => setSistemaForm({ ...sistemaForm, potencia: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Quantidade de Módulos</label>
            <input className="form-control" type="number" placeholder="0"
              value={sistemaForm.modulos} onChange={(e) => setSistemaForm({ ...sistemaForm, modulos: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Modelo do Inversor</label>
            <input className="form-control" placeholder="Ex: Fronius Primo 5.0"
              value={sistemaForm.inversor} onChange={(e) => setSistemaForm({ ...sistemaForm, inversor: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "13px" }}>Data de Instalação</label>
            <input className="form-control" type="date"
              value={sistemaForm.dataInstalacao} onChange={(e) => setSistemaForm({ ...sistemaForm, dataInstalacao: e.target.value })} />
          </div>
        </div>
        <div className="d-flex gap-3 mt-4 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <button className="btn btn-solar" onClick={() => {
            setModalCadSistema(false);
            setSistemaForm({ cliente: "", endereco: "", potencia: "", modulos: "", inversor: "", dataInstalacao: "" });
            showToast("Sistema solar cadastrado com sucesso!");
          }}>Salvar</button>
          <button className="btn btn-solar-outline" onClick={() => setModalCadSistema(false)}>Cancelar</button>
        </div>
      </ModalWrapper>
    );
  }

  // ─── Modal: Relatórios ───────────────────────────────────────────────────

  function renderModalRelatorios() {
    const PIE_COLORS = ["#10B981", "#F59E0B"];
    return (
      <ModalWrapper show={modalRelatorios} onClose={() => setModalRelatorios(false)} title="Relatórios e Métricas" large>
        <div className="mb-4">
          <h6 style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "15px", marginBottom: 16 }}>
            Manutenções por Mês
          </h6>
          <div style={{ width: "100%", height: 280 }}>
            <ResponsiveContainer>
              <BarChart data={MOCK_CHART_MENSAL} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="mes" tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={{ stroke: "rgba(255,255,255,0.08)" }} />
                <YAxis tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={{ stroke: "rgba(255,255,255,0.08)" }} />
                <Tooltip
                  contentStyle={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#F1F5F9" }}
                  labelStyle={{ color: "#94A3B8" }}
                />
                <Bar dataKey="valor" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24 }}>
          <h6 style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "15px", marginBottom: 16 }}>
            Tipos de Manutenção
          </h6>
          <div style={{ width: "100%", height: 280 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={MOCK_CHART_TIPOS}
                  cx="50%" cy="50%"
                  innerRadius={70} outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, value }) => `${name} ${value}%`}
                >
                  {MOCK_CHART_TIPOS.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#F1F5F9" }}
                />
                <Legend
                  wrapperStyle={{ color: "#94A3B8", fontSize: "13px" }}
                  formatter={(value) => <span style={{ color: "#94A3B8" }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </ModalWrapper>
    );
  }

  // ─── TÉCNICO: Histórico ──────────────────────────────────────────────────

  function renderHistoricoTecnico() {
    const techHistory = MOCK_HISTORICO.filter(h => h.tecnico === "Carlos Santos");
    return (
      <>
        <PageHeader title="Meu" highlight="Histórico" subtitle="Manutenções realizadas por você" />

        <div className="card-solar p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr><th>ID</th><th>Data</th><th>Cliente</th><th>Tipo</th><th>Status</th></tr>
              </thead>
              <tbody>
                {techHistory.map((h, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>{h.id}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{h.data}</td>
                    <td>{h.cliente}</td>
                    <td><Badge text={h.tipo} /></td>
                    <td><Badge text={h.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  }

  // ─── CLIENTE: Solicitar Manutenção ───────────────────────────────────────

  function renderSolicitar() {
    return (
      <>
        <PageHeader title="Solicitar" highlight="Manutenção" subtitle="Abra uma nova solicitação de serviço para o seu sistema solar" />

        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card-solar p-4">
              {solicitacaoEnviada ? (
                <div className="text-center py-5">
                  <div style={{
                    width: 80, height: 80, borderRadius: "50%", margin: "0 auto 24px",
                    background: "rgba(16,185,129,0.12)", display: "flex",
                    alignItems: "center", justifyContent: "center",
                    boxShadow: "0 0 40px rgba(16,185,129,0.2)",
                  }}>
                    <CheckCircle size={40} color="#10B981" />
                  </div>
                  <h4 style={{ fontWeight: 800, color: "#F1F5F9", marginBottom: 8 }}>Solicitação Enviada!</h4>
                  <p style={{ color: "#94A3B8", marginBottom: 24 }}>
                    Nossa equipe técnica entrará em contato em até 24 horas úteis.
                  </p>
                  <button className="btn btn-solar" onClick={() => {
                    setSolicitacaoEnviada(false);
                    setSolicitacaoForm({ descricao: "", tipo: "", urgencia: "" });
                  }}>Nova Solicitação</button>
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "14px" }}>
                      Descreva o Problema
                    </label>
                    <textarea className="form-control" rows={6}
                      style={{ minHeight: 180, resize: "vertical" }}
                      placeholder="Descreva o problema com o seu sistema solar. Por exemplo: painéis não estão gerando energia, inversor apresentando erro, queda na produção, etc."
                      value={solicitacaoForm.descricao}
                      onChange={(e) => setSolicitacaoForm({ ...solicitacaoForm, descricao: e.target.value })}
                    />
                    <div className="form-text" style={{ color: "#64748B", fontSize: "12px", marginTop: 6 }}>
                      Seja o mais detalhado possível para que possamos entender melhor a situação.
                    </div>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "14px" }}>
                        Tipo de Serviço
                      </label>
                      <select className="form-select" value={solicitacaoForm.tipo}
                        onChange={(e) => setSolicitacaoForm({ ...solicitacaoForm, tipo: e.target.value })}>
                        <option value="">Selecione...</option>
                        <option value="Limpeza Técnica">Limpeza Técnica</option>
                        <option value="Troca de Inversor">Troca de Inversor</option>
                        <option value="Reparo de Cabeamento">Reparo de Cabeamento</option>
                        <option value="Manutenção Preventiva">Manutenção Preventiva</option>
                        <option value="Outro">Outro</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "14px" }}>
                        Urgência
                      </label>
                      <select className="form-select" value={solicitacaoForm.urgencia}
                        onChange={(e) => setSolicitacaoForm({ ...solicitacaoForm, urgencia: e.target.value })}>
                        <option value="">Selecione...</option>
                        <option value="Baixa">Baixa</option>
                        <option value="Normal">Normal</option>
                        <option value="Urgente">Urgente</option>
                      </select>
                    </div>
                  </div>

                  <div className="d-flex gap-3">
                    <button className="btn btn-solar btn-lg d-flex align-items-center gap-2"
                      style={{ flex: 1, justifyContent: "center" }}
                      disabled={!solicitacaoForm.descricao.trim()}
                      onClick={() => setSolicitacaoEnviada(true)}>
                      <Send size={18} /> Enviar Solicitação
                    </button>
                    <button className="btn btn-solar-outline btn-lg"
                      onClick={() => setSolicitacaoForm({ descricao: "", tipo: "", urgencia: "" })}>
                      Cancelar
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card-solar p-4 mb-3">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: "rgba(16,185,129,0.12)", display: "flex",
                  alignItems: "center", justifyContent: "center",
                }}>
                  <Sun size={20} color="#10B981" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "14px" }}>Sistema Cadastrado</div>
                  <div style={{ color: "#94A3B8", fontSize: "13px" }}>Rua das Flores, 123 — Jardim Solar</div>
                </div>
              </div>

              <div className="p-3" style={{
                background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)",
                borderRadius: 12,
              }}>
                <div style={{ color: "#FBBF24", fontSize: "13px", fontWeight: 600, lineHeight: 1.5 }}>
                  <strong>Importante:</strong> Após enviar a solicitação, nossa equipe técnica entrará em contato em até 24 horas úteis para agendar a visita.
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ─── CLIENTE: Minhas Solicitações ────────────────────────────────────────

  function renderMinhasSolicitacoes() {
    const total = MOCK_SOLICITACOES.length;
    const andamento = MOCK_SOLICITACOES.filter(s => s.status === "Em andamento").length;
    const concluidas = MOCK_SOLICITACOES.filter(s => s.status === "Concluída").length;

    return (
      <>
        <PageHeader title="Minhas" highlight="Solicitações" subtitle="Acompanhe o status de todas as suas solicitações" />

        <div className="row g-3 mb-4">
          <div className="col-sm-4">
            <StatCard icon={FileText} label="Total" value={String(total)} color="gray" />
          </div>
          <div className="col-sm-4">
            <StatCard icon={Clock} label="Em Andamento" value={String(andamento)} color="blue" />
          </div>
          <div className="col-sm-4">
            <StatCard icon={CheckCircle} label="Concluídas" value={String(concluidas)} color="green" />
          </div>
        </div>

        <div className="d-flex flex-column gap-3">
          {MOCK_SOLICITACOES.map((s) => (
            <div key={s.id} className="card-solar p-4">
              <div className="d-flex align-items-start justify-content-between mb-3">
                <h6 style={{ fontWeight: 700, color: "#F1F5F9", fontSize: "16px", margin: 0 }}>
                  Solicitação #{s.id}
                </h6>
                <Badge text={s.status} />
              </div>

              <p style={{ color: "#CBD5E1", fontSize: "14px", marginBottom: 12 }}>{s.desc}</p>

              <div className="d-flex align-items-center gap-2 mb-3" style={{ color: "#64748B", fontSize: "13px" }}>
                <Calendar size={14} />
                {s.data}
              </div>

              {s.obs && (
                <div className="mb-3 p-3" style={{
                  background: "rgba(16,185,129,0.08)",
                  borderLeft: "3px solid #10B981",
                  borderRadius: "0 8px 8px 0",
                }}>
                  <span style={{ color: "#94A3B8", fontSize: "13px" }}>
                    <strong style={{ color: "#10B981" }}>Observação:</strong> {s.obs}
                  </span>
                </div>
              )}

              <StatusTimeline etapa={s.etapa} />
            </div>
          ))}
        </div>
      </>
    );
  }

  // ─── Screen Router ───────────────────────────────────────────────────────

  function renderContent() {
    switch (activeScreen) {
      case "dashboard": return renderDashboard();
      case "tecnico-area": return renderOrdensTable("Área do Técnico", "Gerencie as ordens de serviço dos técnicos", false);
      case "historico": return renderHistorico();
      case "admin-panel": return renderAdminPanel();
      case "minhas-ordens": return renderOrdensTable("Minhas Ordens de Serviço", "Acompanhe e atualize suas manutenções", true);
      case "historico-tec": return renderHistoricoTecnico();
      case "solicitar": return renderSolicitar();
      case "minhas-solicitacoes": return renderMinhasSolicitacoes();
      default: return renderDashboard();
    }
  }

  // ─── Landing Page ────────────────────────────────────────────────────────

  function handleEnterSystem(selectedRole) {
    setRole(selectedRole);
    setShowLanding(false);
  }

  function renderLanding() {
    const profiles = [
      {
        role: "admin", title: "Administrador",
        desc: "Gerencie clientes, técnicos, ordens de serviço e relatórios do sistema.",
        icon: Shield, color: "#A78BFA",
        bg: "rgba(167,139,250,0.12)", glow: "rgba(167,139,250,0.08)",
      },
      {
        role: "tecnico", title: "Técnico",
        desc: "Acompanhe e atualize suas ordens de serviço e manutenções atribuídas.",
        icon: Wrench, color: "#60A5FA",
        bg: "rgba(96,165,250,0.12)", glow: "rgba(96,165,250,0.08)",
      },
      {
        role: "cliente", title: "Cliente",
        desc: "Solicite manutenções e acompanhe o status das suas solicitações em tempo real.",
        icon: User, color: "#34D399",
        bg: "rgba(52,211,153,0.12)", glow: "rgba(52,211,153,0.08)",
      },
    ];

    return (
      <div className="landing-page">
        <div className="landing-grid" />
        <div className="landing-content">
          {/* Logo */}
          <div className="landing-logo-glow">
            <Sun size={40} color="#fff" />
          </div>

          {/* Title */}
          <h1 className="landing-title">
            Gestão solar com<br /><span>engenharia de verdade.</span>
          </h1>

          {/* Subtitle */}
          <p className="landing-subtitle">
            Plataforma completa de gestão de manutenção técnica de painéis solares.
            Controle de ponta a ponta — da abertura do chamado à conclusão do serviço.
          </p>

          {/* Profile Cards */}
          <div className="landing-cards">
            {profiles.map((p) => (
              <div
                key={p.role}
                className="landing-card"
                style={{ "--card-accent": p.color, "--card-glow": p.glow }}
                onClick={() => handleEnterSystem(p.role)}
              >
                <div className="landing-card-icon" style={{ background: p.bg }}>
                  <p.icon size={28} color={p.color} />
                </div>
                <div className="landing-card-title">{p.title}</div>
                <div className="landing-card-desc">{p.desc}</div>
                <div className="landing-card-enter">
                  Acessar painel <ArrowUpRight size={14} />
                </div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="landing-features">
            {["Multi-perfil de acesso", "Ordens de serviço em tempo real", "Relatórios e métricas", "Timeline de progresso"].map((f, i) => (
              <div key={i} className="landing-feature">
                <div className="landing-feature-dot" />
                {f}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="landing-footer">
            <span>SolarGrid Care</span> — Sistema de Gestão de Manutenção Fotovoltaica — 2026
          </div>
        </div>
      </div>
    );
  }

  // ─── Render ──────────────────────────────────────────────────────────────

  if (showLanding) {
    return (
      <>
        <style>{STYLES}</style>
        {renderLanding()}
      </>
    );
  }

  return (
    <>
      <style>{STYLES}</style>
      <div className="d-flex" style={{ minHeight: "100vh", background: "#0B1120" }}>
        {renderSidebar()}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          {renderTopBar()}
          <div className="p-4 p-lg-5" style={{ flex: 1, background: "#0B1120" }}>
            {renderContent()}
          </div>
        </div>
      </div>

      {/* Modals */}
      {renderModalOS()}
      {renderModalCadCliente()}
      {renderModalCadSistema()}
      {renderModalRelatorios()}

      {/* Toast */}
      <ToastNotification show={toast.show} message={toast.message} onClose={() => setToast({ show: false, message: "" })} />
    </>
  );
}
