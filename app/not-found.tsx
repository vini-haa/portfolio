import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="pt">
      <body
        style={{
          backgroundColor: "#0c0c0e",
          color: "#e8e8ed",
          fontFamily: "system-ui, -apple-system, sans-serif",
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "520px",
            textAlign: "center",
            border: "2px solid #dc2626",
            padding: "48px 32px",
            position: "relative",
          }}
        >
          <div
            style={{
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "#dc2626",
              fontWeight: 700,
              marginBottom: "20px",
            }}
          >
            ⚠ ACESSO RESTRITO — EDIÇÃO CONFIDENCIAL
          </div>
          <h2
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "28px",
              fontWeight: 700,
              marginBottom: "16px",
              lineHeight: 1.3,
            }}
          >
            Pare! Esta seção contém notícias confidenciais.
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#9ca3af",
              lineHeight: 1.7,
              marginBottom: "8px",
            }}
          >
            Pelo seu IP e pelo rosto que estamos vendo na sua câmera, você{" "}
            <strong style={{ color: "#e8e8ed" }}>não faz parte</strong> do grupo
            VIP de leitores.
          </p>
          <p
            style={{
              fontSize: "13px",
              color: "#6b7280",
              lineHeight: 1.6,
              marginBottom: "28px",
            }}
          >
            (Relaxa, é brincadeira. Essa página não existe mesmo.
            <br />
            Mas a parte da câmera... quem sabe.)
          </p>
          <Link
            href="/pt"
            style={{
              display: "inline-block",
              padding: "10px 24px",
              backgroundColor: "#e8e8ed",
              color: "#0c0c0e",
              fontSize: "13px",
              fontWeight: 600,
              borderRadius: "4px",
              textDecoration: "none",
            }}
          >
            Voltar para território seguro
          </Link>
          <p
            style={{
              fontSize: "11px",
              color: "#374151",
              marginTop: "24px",
              letterSpacing: "0.5px",
            }}
          >
            Erro 404 · Departamento de Investigação · Vinicius Andrade News
          </p>
        </div>
      </body>
    </html>
  );
}
