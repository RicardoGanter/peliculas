import Link from "next/link"

interface EmailTemplateProps {
  url: string
  host: string
  isNewUser?: boolean
}

export function EmailTemplate({ url, host, isNewUser = false }: EmailTemplateProps) {
  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>{isNewUser ? `Confirma tu registro en ${host}` : `Inicia sesión en ${host}`}</h1>
      <Link href={url} style={{ /* estilos */ }}>
        {isNewUser ? "Confirmar registro" : "Iniciar sesión"}
      </Link>
      <p style={{ marginTop: 20, fontSize: 12, color: "#666" }}>
        Este enlace expira en 10 minutos.
      </p>
    </div>
  )
}