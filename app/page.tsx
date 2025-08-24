"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Star, Phone, MessageCircle, Music } from "lucide-react"

export default function JukiCreacionesHome() {
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  const ramos = [
    {
      id: 1,
      name: "Ramo de Girasoles Eternos",
      price: "Bs 45.00",
      image: "/images/sunflower-bouquet.png",
      description: "Hermoso ramo de girasoles decorativos hechos a mano",
      inStock: true,
      rating: 5,
    },
    {
      id: 2,
      name: "Girasol Individual Decorativo",
      price: "Bs 15.00",
      image: "/images/sunflower-mascot.png",
      description: "Girasol decorativo con cara sonriente, perfecto para regalar",
      inStock: true,
      rating: 5,
    },
    {
      id: 3,
      name: "Ramo Mixto de Flores",
      price: "Bs 38.00",
      image: "/placeholder-9b3v6.png",
      description: "Ramo con variedad de flores eternas en diferentes colores",
      inStock: true,
      rating: 4,
    },
  ]

  const tarjetas = [
    {
      id: 4,
      name: "Tarjeta Personalizada Premium",
      price: "Bs 12.00",
      image: "/placeholder-8aw9v.png",
      description: "Tarjeta hecha a mano con detalles únicos y personalizables",
      inStock: true,
      rating: 5,
    },
    {
      id: 5,
      name: "Tarjeta con Girasol 3D",
      price: "Bs 18.00",
      image: "/placeholder-bix77.png",
      description: "Tarjeta especial con girasol tridimensional incluido",
      inStock: true,
      rating: 5,
    },
    {
      id: 6,
      name: "Set de Tarjetas Temáticas",
      price: "Bs 25.00",
      image: "/placeholder-7r9tf.png",
      description: "Pack de 3 tarjetas con diferentes diseños temáticos",
      inStock: false,
      rating: 4,
    },
  ]

  const ProductCard = ({ product }: { product: any }) => (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-white/80 hover:bg-white"
            onClick={() => toggleFavorite(product.id)}
          >
            <Heart
              className={`h-4 w-4 ${favorites.includes(product.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
            />
          </Button>
          {!product.inStock && (
            <Badge variant="secondary" className="absolute top-2 left-2">
              Agotado
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-4 w-4 ${i < product.rating ? "fill-primary text-primary" : "text-gray-300"}`} />
          ))}
          <span className="text-sm text-muted-foreground ml-1">({product.rating})</span>
        </div>
        <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
        <CardDescription className="mb-3">{product.description}</CardDescription>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">{product.price}</span>
          <Button size="sm" disabled={!product.inStock} className="gap-2">
            <ShoppingCart className="h-4 w-4" />
            {product.inStock ? "Agregar" : "Agotado"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/images/juki-logo.png"
                alt="Juki Creaciones Logo"
                width={60}
                height={60}
                className="rounded-full"
              />
              <div>
                <h1 className="text-2xl font-serif font-black text-primary">Juki</h1>
                <p className="text-sm text-muted-foreground">Creaciones</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="#ramos" className="text-foreground hover:text-primary transition-colors">
                Ramos
              </Link>
              <Link href="#tarjetas" className="text-foreground hover:text-primary transition-colors">
                Tarjetas
              </Link>
              <Link href="#contacto" className="text-foreground hover:text-primary transition-colors">
                Contacto
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Heart className="h-4 w-4" />
                <span className="hidden sm:inline">Favoritos</span>
                {favorites.length > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {favorites.length}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-secondary/20 to-primary/10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-serif font-black text-foreground leading-tight">
                Regalos Manuales
                <span className="text-primary block">Personalizados</span>
              </h1>
              <p className="text-xl text-muted-foreground font-serif font-bold">Porque cada detalle importa</p>
              <p className="text-lg text-foreground leading-relaxed">
                Desde La Paz, Bolivia, creamos ramos de flores eternas, tarjetas únicas y manualidades especiales hechas
                con amor y dedicación. Realizamos envíos a los 9 departamentos de Bolivia y artículos a pedido.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Ver Catálogo
                </Button>
                <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                  <MessageCircle className="h-5 w-5" />
                  Pedido Personalizado
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/products-collage.png"
                alt="Productos Juki Creaciones"
                width={600}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ramos Section */}
      <section id="ramos" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-black text-foreground mb-4">Ramos de Flores Eternas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nuestros ramos están hechos con flores decorativas que duran para siempre, perfectos para conservar
              momentos especiales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ramos.map((producto) => (
              <ProductCard key={producto.id} product={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* Tarjetas Section */}
      <section id="tarjetas" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-black text-foreground mb-4">Tarjetas Artesanales</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tarjetas únicas hechas a mano con materiales de calidad, perfectas para acompañar tus regalos más
              especiales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tarjetas.map((producto) => (
              <ProductCard key={producto.id} product={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-black text-foreground mb-4">Contáctanos</h2>
            <p className="text-lg text-muted-foreground">
              Ubicados en La Paz, Bolivia. Realizamos envíos a los 9 departamentos y artículos personalizados a pedido.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  WhatsApp
                </CardTitle>
                <CardDescription>Chatea con nosotros directamente</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full gap-2">
                  <Link href="https://wa.link/k5shnw" target="_blank" rel="noopener noreferrer">
                    <Phone className="h-4 w-4" />
                    Enviar Mensaje
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Music className="h-5 w-5 text-primary" />
                  TikTok
                </CardTitle>
                <CardDescription>Síguenos para ver nuestras creaciones</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full gap-2 bg-transparent">
                  <Link
                    href="https://www.tiktok.com/@juki_creaciones?is_from_webapp=1&sender_device=pc"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Music className="h-4 w-4" />
                    @juki_creaciones
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12 border-t">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/images/juki-logo.png"
                  alt="Juki Creaciones"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <h3 className="font-serif font-black text-primary">Juki Creaciones</h3>
                  <p className="text-sm text-muted-foreground">Porque cada detalle importa</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                Regalos manuales personalizados desde La Paz, Bolivia. Envíos a los 9 departamentos y artículos a
                pedido.
              </p>
            </div>

            <div>
              <h4 className="font-serif font-bold mb-4">Productos</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#ramos" className="hover:text-primary transition-colors">
                    Ramos de Flores
                  </Link>
                </li>
                <li>
                  <Link href="#tarjetas" className="hover:text-primary transition-colors">
                    Tarjetas Artesanales
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Pedidos Personalizados
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <Button variant="outline" size="icon" asChild>
                  <Link
                    href="https://www.tiktok.com/@juki_creaciones?is_from_webapp=1&sender_device=pc"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Music className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <Link href="https://wa.link/k5shnw" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Juki Creaciones. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
