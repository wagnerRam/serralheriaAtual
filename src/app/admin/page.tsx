"use client";

import { useMemo, useState } from "react";

type Status = "novo" | "em_atendimento" | "concluido" | "arquivado";

type Orcamento = {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  mensagem: string;
  interesse: string;
  status: Status;
  created_at: string;
};

// Dados fictícios: o painel público do portfólio nunca consulta os orçamentos reais.
const DEMO_ORCAMENTOS: Orcamento[] = [
  {
    id: "demo-001",
    nome: "Carlos Mendes",
    telefone: "(11) 99999-1234",
    email: "carlos.exemplo@email.com",
    mensagem: "Gostaria de solicitar um orçamento para um portão basculante de aproximadamente 3 metros de largura.",
    interesse: "Portão basculante",
    status: "novo",
    created_at: "2026-12-03T14:30:00-03:00",
  },
  {
    id: "demo-002",
    nome: "Mariana Oliveira",
    telefone: "(11) 98888-5678",
    email: "mariana.exemplo@email.com",
    mensagem: "Preciso de uma estrutura metálica para cobertura da área externa. Podemos agendar uma visita técnica?",
    interesse: "Estrutura metálica",
    status: "em_atendimento",
    created_at: "2026-12-02T10:15:00-03:00",
  },
  {
    id: "demo-003",
    nome: "Roberto Lima",
    telefone: "(11) 97777-4321",
    email: "roberto.exemplo@email.com",
    mensagem: "Tenho interesse em um guarda-corpo metálico sob medida para uma escada residencial.",
    interesse: "Guarda-corpo",
    status: "concluido",
    created_at: "2026-12-01T09:00:00-03:00",
  },
];

const STATUS_LABEL: Record<Status, string> = {
  novo: "Novo",
  em_atendimento: "Em atendimento",
  concluido: "Concluído",
  arquivado: "Arquivado",
};

const STATUS_STYLE: Record<Status, string> = {
  novo: "bg-blue-100 text-blue-800",
  em_atendimento: "bg-amber-100 text-amber-800",
  concluido: "bg-emerald-100 text-emerald-800",
  arquivado: "bg-zinc-100 text-zinc-700",
};

export default function AdminPanel() {
  const [orcamentos, setOrcamentos] = useState<Orcamento[]>(DEMO_ORCAMENTOS);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState<"todos" | Status>("todos");
  const [selecionado, setSelecionado] = useState<string | null>(null);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    return orcamentos.filter((orcamento) => {
      const correspondeBusca =
        !termo ||
        [orcamento.nome, orcamento.email, orcamento.telefone, orcamento.interesse]
          .join(" ")
          .toLocaleLowerCase("pt-BR")
          .includes(termo);
      const correspondeStatus =
        filtroStatus === "todos" || orcamento.status === filtroStatus;
      return correspondeBusca && correspondeStatus;
    });
  }, [orcamentos, busca, filtroStatus]);

  const atual = orcamentos.find((orcamento) => orcamento.id === selecionado);
  const novos = orcamentos.filter((orcamento) => orcamento.status === "novo").length;
  const emAtendimento = orcamentos.filter(
    (orcamento) => orcamento.status === "em_atendimento"
  ).length;
  const concluidos = orcamentos.filter(
    (orcamento) => orcamento.status === "concluido"
  ).length;

  function atualizarStatus(id: string, status: Status) {
    setOrcamentos((anteriores) =>
      anteriores.map((orcamento) =>
        orcamento.id === id ? { ...orcamento, status } : orcamento
      )
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-600">
            Serralheria Atual
          </p>
          <h1 className="mt-1 text-2xl font-bold text-zinc-900 sm:text-3xl">
            Painel administrativo
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Acompanhe e organize as solicitações de orçamento.
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
          Modo demonstração · dados fictícios
        </span>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Esta é uma demonstração pública para o portfólio. Nenhum dado real de cliente é exibido ou alterado aqui.
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Novos", value: novos, detail: "Aguardando atendimento" },
          { label: "Em atendimento", value: emAtendimento, detail: "Solicitações em andamento" },
          { label: "Concluídos", value: concluidos, detail: "Solicitações finalizadas" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-zinc-500">{item.label}</p>
            <p className="mt-2 text-3xl font-bold text-zinc-900">{item.value}</p>
            <p className="mt-1 text-xs text-zinc-500">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-zinc-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-zinc-900">Solicitações de orçamento</h2>
            <p className="text-xs text-zinc-500">{filtrados.length} registro(s) de demonstração</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              placeholder="Buscar cliente..."
              className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              aria-label="Buscar orçamento"
            />
            <select
              value={filtroStatus}
              onChange={(event) => setFiltroStatus(event.target.value as "todos" | Status)}
              className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-red-500"
              aria-label="Filtrar por status"
            >
              <option value="todos">Todos os status</option>
              {Object.entries(STATUS_LABEL).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Cliente</th>
                <th className="px-5 py-3 font-semibold">Interesse</th>
                <th className="px-5 py-3 font-semibold">Recebido em</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filtrados.map((orcamento) => (
                <tr key={orcamento.id} className="hover:bg-zinc-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-zinc-900">{orcamento.nome}</p>
                    <p className="mt-0.5 text-xs text-zinc-500">{orcamento.email}</p>
                  </td>
                  <td className="px-5 py-4 text-zinc-600">{orcamento.interesse || "Não informado"}</td>
                  <td className="px-5 py-4 text-zinc-600">
                    {new Date(orcamento.created_at).toLocaleDateString("pt-BR")}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[orcamento.status]}`}>
                      {STATUS_LABEL[orcamento.status]}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelecionado(orcamento.id)}
                      className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                    >
                      Ver detalhes
                    </button>
                  </td>
                </tr>
              ))}
              {filtrados.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-zinc-500">
                    Nenhuma solicitação encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {atual && (
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-red-600">Detalhes da solicitação</p>
              <h2 className="mt-1 text-xl font-bold text-zinc-900">{atual.nome}</h2>
            </div>
            <button
              onClick={() => setSelecionado(null)}
              className="w-fit rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
            >
              Fechar
            </button>
          </div>
          <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
            <div><p className="text-xs text-zinc-500">Telefone</p><p className="mt-1 font-medium text-zinc-900">{atual.telefone}</p></div>
            <div><p className="text-xs text-zinc-500">E-mail</p><p className="mt-1 font-medium text-zinc-900">{atual.email}</p></div>
            <div><p className="text-xs text-zinc-500">Interesse</p><p className="mt-1 font-medium text-zinc-900">{atual.interesse || "Não informado"}</p></div>
            <div>
              <label htmlFor="status-orcamento" className="text-xs text-zinc-500">Atualizar status (apenas demonstração)</label>
              <select
                id="status-orcamento"
                value={atual.status}
                onChange={(event) => atualizarStatus(atual.id, event.target.value as Status)}
                className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 font-medium text-zinc-900"
              >
                {Object.entries(STATUS_LABEL).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-5 rounded-lg bg-zinc-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Mensagem</p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-700">{atual.mensagem}</p>
          </div>
        </div>
      )}
    </section>
  );
}
