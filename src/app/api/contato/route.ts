import { NextResponse } from "next/server";

type OrcamentoPayload = {
  nome?: unknown;
  telefone?: unknown;
  email?: unknown;
  mensagem?: unknown;
  interesse?: unknown;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrcamentoPayload;

    const nome = typeof body.nome === "string" ? body.nome.trim() : "";
    const telefone =
      typeof body.telefone === "string" ? body.telefone.replace(/\D/g, "") : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const mensagem =
      typeof body.mensagem === "string" ? body.mensagem.trim() : "";
    const interesse =
      typeof body.interesse === "string" ? body.interesse.trim() : "";

    if (
      nome.length < 3 ||
      nome.length > 120 ||
      telefone.length < 10 ||
      telefone.length > 11 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      mensagem.length < 10 ||
      mensagem.length > 5000
    ) {
      return NextResponse.json(
        { error: "Confira os dados enviados e tente novamente." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("As variáveis do Supabase não estão configuradas.");
      return NextResponse.json(
        { error: "O sistema de orçamento está temporariamente indisponível." },
        { status: 503 }
      );
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/orcamentos`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        nome,
        telefone,
        email,
        mensagem,
        interesse: interesse || null,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const errorDetails = await response.text();
      console.error("Erro ao salvar solicitação no Supabase:", errorDetails);
      return NextResponse.json(
        { error: "Não foi possível registrar sua solicitação." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { message: "Solicitação registrada com sucesso." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro ao processar solicitação de orçamento:", error);
    return NextResponse.json(
      { error: "Não foi possível processar sua solicitação." },
      { status: 500 }
    );
  }
}
