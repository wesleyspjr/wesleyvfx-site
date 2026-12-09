import { NextResponse, type NextRequest } from "next/server";

/*
 * Escolha de idioma na página inicial (/):
 * 1. Se o visitante já escolheu um idioma antes (cookie "lang"), respeita a escolha.
 * 2. Se não escolheu, usa o idioma do navegador: português → /pt.
 * Quem acessa /pt diretamente sempre fica em /pt.
 */
export function proxy(request: NextRequest) {
  const saved = request.cookies.get("lang")?.value;
  if (saved === "pt") return NextResponse.redirect(new URL("/pt", request.url));
  if (saved === "en") return NextResponse.next();

  const preferred = request.headers.get("accept-language")?.split(",")[0]?.trim().toLowerCase() ?? "";
  if (preferred.startsWith("pt")) {
    return NextResponse.redirect(new URL("/pt", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
