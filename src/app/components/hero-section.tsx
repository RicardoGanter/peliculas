"use client"

import { Sparkles, Users, MessageCircle, Shield, Star, Film, Heart, Zap, Lock, Camera, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RedirectButton } from "./redirectButton"

export const HeroSection = () => {
  return (
    <div className="text-center space-y-20 max-w-6xl mx-auto">
      {/* Header con logo y título */}
      <div className="space-y-8">
        <div className="flex justify-center items-center gap-3">
          <div className="relative">
            <Sparkles className="w-12 h-12 rounded-xl bg-primary text-primary-foreground p-3 hover:rotate-12 transition-transform duration-500" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
          </div>
          <h2 className="text-2xl font-bold text-primary hover:scale-105 transition-transform duration-300">
            MoviePlatform
          </h2>
        </div>

        {/* Título principal mejorado */}
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none">
            <span className="block text-primary hover:scale-105 transition-transform duration-500 inline-block">
              Comparte
            </span>
            <span className="text-foreground/90 block hover:scale-105 transition-transform duration-500">
              tus películas
            </span>
            <span className="block text-primary hover:scale-105 transition-transform duration-500 inline-block">
              favoritas
            </span>
          </h1>

          <div className="flex justify-center gap-2 flex-wrap">
            <Badge variant="secondary" className="text-sm hover:scale-110 transition-transform duration-300">
              <Film className="w-3 h-3 mr-1" />
              Comunidad
            </Badge>
            <Badge variant="outline" className="text-sm hover:scale-110 transition-transform duration-300">
              <Star className="w-3 h-3 mr-1" />
              Reseñas
            </Badge>
            <Badge variant="secondary" className="text-sm hover:scale-110 transition-transform duration-300">
              <Shield className="w-3 h-3 mr-1" />
              Privado
            </Badge>
            <Badge variant="outline" className="text-sm hover:scale-110 transition-transform duration-300">
              <Heart className="w-3 h-3 mr-1" />
              Auténtico
            </Badge>
          </div>
        </div>

        {/* Descripción principal */}
        <div className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed space-y-4">
          <p className="hover:scale-105 transition-transform duration-300">
            Únete a comunidades, descubre nuevas películas y comparte tus reseñas con amigos.
          </p>
          
          <RedirectButton/>
          <p className="text-primary font-semibold hover:scale-105 transition-transform duration-300 inline-block">
            Una experiencia cinematográfica única y personalizada.
          </p>
          <p className="text-lg text-muted-foreground/80 hover:scale-105 transition-transform duration-300">
            Donde cada opinión cuenta y la diversidad de gustos se celebra
          </p>
        </div>
      </div>

      {/* Características principales */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:scale-105 hover:shadow-xl hover:-rotate-1 transition-all duration-500 group cursor-pointer">
          <CardContent className="p-6 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
              <Users className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-lg font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Comunidades Privadas
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Crea tu propio espacio con tus reglas. Invita solo a quien quieras y disfruta de conversaciones auténticas
              sin restricciones externas.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:scale-105 hover:shadow-xl hover:rotate-1 transition-all duration-500 group cursor-pointer">
          <CardContent className="p-6 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-125 group-hover:-rotate-12 transition-all duration-500">
              <MessageCircle className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-lg font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Libertad de Expresión
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Expresa tus opiniones sin filtros. Debate, critica y comparte tus pensamientos más honestos sobre el cine
              que amas u odias.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:scale-105 hover:shadow-xl hover:-rotate-1 transition-all duration-500 group cursor-pointer">
          <CardContent className="p-6 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
              <Star className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-lg font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Reseñas Personalizadas
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Escribe reseñas detalladas, califica películas y descubre nuevas joyas cinematográficas recomendadas por
              personas con gustos similares.
            </p>
          </CardContent>
        </Card>
      </div>
      {/* Sección de valores */}
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground hover:scale-105 transition-transform duration-300">
            ¿Por qué elegir
            <span className="text-primary"> MoviePlatform</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto hover:scale-105 transition-transform duration-300">
            Una plataforma diseñada por cinéfilos, para cinéfilos que valoran la autenticidad por encima de todo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="text-center space-y-3 p-4 rounded-lg hover:bg-muted/50 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <Lock className="w-8 h-8 mx-auto text-primary group-hover:scale-125 group-hover:rotate-12 transition-all duration-300" />
            <h4 className="font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Control Total
            </h4>
            <p className="text-sm text-muted-foreground">Tú decides quién entra a tu comunidad</p>
          </div>

          <div className="text-center space-y-3 p-4 rounded-lg hover:bg-muted/50 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <Zap className="w-8 h-8 mx-auto text-primary group-hover:scale-125 group-hover:-rotate-12 transition-all duration-300" />
            <h4 className="font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Sin Censura
            </h4>
            <p className="text-sm text-muted-foreground">Expresa tus opiniones reales sin miedo</p>
          </div>

          <div className="text-center space-y-3 p-4 rounded-lg hover:bg-muted/50 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <Camera className="w-8 h-8 mx-auto text-primary group-hover:scale-125 group-hover:rotate-12 transition-all duration-300" />
            <h4 className="font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Enfoque Cinematográfico
            </h4>
            <p className="text-sm text-muted-foreground">Diseñado específicamente para amantes del cine</p>
          </div>

          <div className="text-center space-y-3 p-4 rounded-lg hover:bg-muted/50 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer group">
            <Award className="w-8 h-8 mx-auto text-primary group-hover:scale-125 group-hover:-rotate-12 transition-all duration-300" />
            <h4 className="font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Calidad sobre Cantidad
            </h4>
            <p className="text-sm text-muted-foreground">Conversaciones profundas, no ruido</p>
          </div>
        </div>
      </div>

      {/* Sección de cómo funciona */}
      <div className="space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground hover:scale-105 transition-transform duration-300">
          Así de <span className="text-primary">simple</span> funciona
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center space-y-4 group cursor-pointer">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
              1
            </div>
            <h3 className="text-xl font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Crea tu Comunidad
            </h3>
            <p className="text-muted-foreground group-hover:scale-105 transition-transform duration-300">
              Establece tus propias reglas y invita a personas que compartan tu pasión por el cine
            </p>
          </div>

          <div className="text-center space-y-4 group cursor-pointer">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
              2
            </div>
            <h3 className="text-xl font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Comparte y Debate
            </h3>
            <p className="text-muted-foreground group-hover:scale-105 transition-transform duration-300">
              Publica reseñas, califica películas y participa en discusiones apasionadas sobre cine
            </p>
          </div>

          <div className="text-center space-y-4 group cursor-pointer">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
              3
            </div>
            <h3 className="text-xl font-semibold text-foreground group-hover:scale-105 transition-transform duration-300">
              Descubre Nuevas Joyas
            </h3>
            <p className="text-muted-foreground group-hover:scale-105 transition-transform duration-300">
              Encuentra películas increíbles recomendadas por personas con gustos similares a los tuyos
            </p>
          </div>
        </div>
      </div>

      {/* Call to action final */}
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold text-foreground hover:scale-105 transition-transform duration-300">
            ¿Listo para una experiencia cinematográfica diferente?
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto hover:scale-105 transition-transform duration-300">
            Únete a una plataforma donde tu voz importa y tus opiniones sobre cine son valoradas sin restricciones
          </p>
        </div>
      </div>
    </div>
  )
}

