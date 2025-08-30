import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const styleSpec = await request.json();

    // Validar dados de entrada
    if (!styleSpec.storeName || !styleSpec.storeUrl) {
      return NextResponse.json(
        { success: false, error: "Nome da loja e URL são obrigatórios" },
        { status: 400 }
      );
    }

    // Validar formato da URL
    if (!styleSpec.storeUrl.match(/^[a-zA-Z0-9-]+\.myshopify\.com$/)) {
      return NextResponse.json(
        {
          success: false,
          error: "URL deve estar no formato: minhaloja.myshopify.com",
        },
        { status: 400 }
      );
    }

    // Disparar GitHub Actions workflow
    const githubToken = process.env.GITHUB_TOKEN;
    const repoOwner = process.env.GITHUB_REPO_OWNER || "your-org";
    const repoName = process.env.GITHUB_REPO_NAME || "theme-horizon-template";

    if (!githubToken) {
      console.error("GITHUB_TOKEN não configurado");
      return NextResponse.json(
        { success: false, error: "Configuração do servidor incompleta" },
        { status: 500 }
      );
    }

    const workflowDispatch = await fetch(
      `https://api.github.com/repos/${repoOwner}/${repoName}/actions/workflows/provision.yml/dispatches`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${githubToken}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ref: "main",
          inputs: {
            styleSpec: JSON.stringify(styleSpec),
            storeUrl: styleSpec.storeUrl,
          },
        }),
      }
    );

    if (!workflowDispatch.ok) {
      const error = await workflowDispatch.text();
      console.error("Erro ao disparar workflow:", error);
      return NextResponse.json(
        { success: false, error: "Erro ao iniciar provisionamento" },
        { status: 500 }
      );
    }

    // Log da operação (em produção, salvar em banco de dados)
    console.log("Provisionamento iniciado:", {
      timestamp: new Date().toISOString(),
      storeName: styleSpec.storeName,
      storeUrl: styleSpec.storeUrl,
      segment: styleSpec.segment,
      style: styleSpec.style,
    });

    return NextResponse.json({
      success: true,
      message: "Provisionamento iniciado com sucesso",
      workflowTriggered: true,
    });
  } catch (error) {
    console.error("Erro na API de provisionamento:", error);
    return NextResponse.json(
      { success: false, error: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}
