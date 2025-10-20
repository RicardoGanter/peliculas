import { Inter, Poppins, Inria_Serif } from 'next/font/google'

export const FontPoppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600'], // elige los que usarás
})

export const FontInter = Inter({
  subsets: ['latin'],
})

export const FontInriaSerif = Inria_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
})