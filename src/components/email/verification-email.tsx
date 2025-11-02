interface VerificationEmailProps {
  userName: string
  verificationUrl: string
}

export function VerificationEmail({ userName, verificationUrl }: VerificationEmailProps) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <h2 style={{ color: "#333" }}>Verifica tu email</h2>
      <p>Hola {userName},</p>
      <p>Has solicitado vincular este email a tu cuenta en PelisApp.</p>
      <p>Haz clic en el siguiente enlace para verificar tu email:</p>
      <a
        href={verificationUrl}
        style={{
          backgroundColor: "#007bff",
          color: "white",
          padding: "10px 20px",
          textDecoration: "none",
          borderRadius: "5px",
          display: "inline-block",
          margin: "20px 0"
        }}
      >
        Verificar Email
      </a>
      <p>Este enlace expirará en 10 minutos.</p>
      <p>Si no solicitaste esto, ignora este email.</p>
      <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "20px 0" }} />
      <p style={{ color: "#666", fontSize: "12px" }}>
        PelisApp - Explora, comparte y comenta películas
      </p>
    </div>
  )
}