import { Html, Tailwind, Button, Container, Heading, Text } from "@react-email/components"

interface VerifyEmailProps {
  userName: string
  verifyUrl: string
}

export const VerifyEmail = ({ userName, verifyUrl }: VerifyEmailProps) => {
  return (
    <Html>
      <Tailwind>
        <Container className="font-sans max-w-2xl mx-auto">
          <Heading className="text-gray-800 text-2xl">Verifica tu email</Heading>
          <Text className="text-gray-700">Hola {userName || "Usuario"},</Text>
          <Text className="text-gray-700">
            Has solicitado vincular este email a tu cuenta en PelisApp.
          </Text>
          <Text className="text-gray-700">
            Haz clic en el siguiente enlace para verificar tu email:
          </Text>
          <Button 
            href={verifyUrl}
            className="bg-blue-600 text-white px-5 py-3 rounded-md my-5 inline-block no-underline"
          >
            Verificar Email
          </Button>
          <Text className="text-gray-600 text-sm">Este enlace expirará en 10 minutos.</Text>
        </Container>
      </Tailwind>
    </Html>
  )
}