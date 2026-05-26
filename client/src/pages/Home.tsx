/**
 * Home Page - RubiCafes
 * Design: Brutalismo Digital com Elegância Artesanal
 * - Hero com split diagonal 60/40
 * - Blocos assimétricos que se sobrepõem
 * - Grid quebrado de produtos
 * - Seções com clip-path diagonal
 */

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Coffee, Leaf, Award, Heart, Package, Truck, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useState, useEffect, useCallback, useMemo } from "react";

export default function Home() {
  // Imagens do hero que alternam a cada 5 segundos
  const heroImages = [
    "https://private-us-east-1.manuscdn.com/sessionFile/aDbu9CDYhHFEKEFFwa33nz/sandbox/R5KtSFKGIB6lI31kGU2ww4-img-1_1771164426000_na1fn_aGVyby1jb2ZmZWUtYmFn.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvYURidTlDRFloSEZFS0VGRndhMzNuei9zYW5kYm94L1I1S3RTRktHSUI2bEkzMWtHVTJ3dzQtaW1nLTFfMTc3MTE2NDQyNjAwMF9uYTFmbl9hR1Z5YnkxamIyWm1aV1V0WW1Gbi5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=qI5JyW8XNUw5C4XpekMlZhSe94G7G0dfvUXJh6DLMMVS5Yi8imNPttAogM4WIxcsxUt5btemH0pF6xRBg1zvN7I-rt0LRFMf9A2QlFhivW9tDZsJtLush2BrlamKwlK2kLd6b6bVehmhe~oij6PLg8l1DNg157fQMXmnOAupxLZ7z3r48E0g2mcx39Gv77GAv0HZun1VoXBZ5huSJ2PyRmdkMGVvckNca2E5ZUzWpIdGnZ7egskp9tt4Q1i6fsOSknV6AxccjcROlY3USP3oWYAi1CsIxL~mGBmCbQJzj4fbSxRVe4a7VqpkahLc-wyTTmV6wpphWhX9wPfFqXdp6Q__)",
    "https://private-us-east-1.manuscdn.com/sessionFile/aDbu9CDYhHFEKEFFwa33nz/sandbox/R5KtSFKGIB6lI31kGU2ww4-img-2_1771164432000_na1fn_Y29mZmVlLWZhcm0tY2VycmFkbw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvYURidTlDRFloSEZFS0VGRndhMzNuei9zYW5kYm94L1I1S3RTRktHSUI2bEkzMWtHVTJ3dzQtaW1nLTJfMTc3MTE2NDQzMjAwMF9uYTFmbl9ZMjltWm1WbExXWmhjbTB0WTJWeWNtRmtidy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=OYzMbLU1Ek39mUocb~oE6EcvXBN7fG~2d3DcVyXRSBypvdoFRqlhHiRsYTm~9D34mJ~1UBy67~NpFflUOdSxAziYPCO~n6C7mzoEkCH-85h6OprmjTAweqfIq6zOY03I2YC9bg4uKV6GIW8QohWm3nt0g-QJuQMK916PRhiZkuB4pRKAVrzkssEZYlX0i94vKQKN7zlKzLL~wmkFy4sIhYIPmGUwnpzj3RrKdSn99fB5SrYA9ePlKhD~q6-YgSBf2t3ueyA~EEx6hoY7WlXFyjfd-6Zx64GpX2dwrNe1k7UMeHepVKwdGn1fybKLgIzS0c-82YRqp2jBXsmIzJ~hpg__)",
    "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=1920&h=1920&fit=crop",
    "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&h=1920&fit=crop",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920&h=1920&fit=crop"
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Memoizar o array de imagens para evitar recriação
  const memoizedHeroImages = useMemo(() => heroImages, []);

  // Callback memoizado para mudar imagem
  const goToImage = useCallback((index: number) => {
    setCurrentImageIndex(index);
  }, []);

  const goToNextImage = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % memoizedHeroImages.length);
  }, [memoizedHeroImages.length]);

  const goToPrevImage = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + memoizedHeroImages.length) % memoizedHeroImages.length);
  }, [memoizedHeroImages.length]);

  // Efeito para alternar imagens a cada 5 segundos
  useEffect(() => {
    const interval = setInterval(goToNextImage, 5000);
    return () => clearInterval(interval);
  }, [goToNextImage]);

  // Pré-carregar imagens para melhor performance
  useEffect(() => {
    memoizedHeroImages.forEach((imageUrl) => {
      const img = new Image();
      img.src = imageUrl;
    });
  }, [memoizedHeroImages]);
  const products = [
    {
      id: 1,
      name: "Café Especial - Frutas Amarelas",
      description: "250g ou 500g | Torra média | Em grão ou moído",
      price: "R$ 50,00",
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=600&fit=crop"
    },
    {
      id: 2,
      name: "Café Especial - Chocolate",
      description: "250g ou 500g | Torra média | Em grão ou moído",
      price: "R$ 50,00",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&h=600&fit=crop"
    },
    {
      id: 3,
      name: "Café Gourmet",
      description: "500g | Torra escura | Em grão ou moído",
      price: "R$ 50,00",
      image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=600&fit=crop"
    },
    {
      id: 4,
      name: "Café Especial - Doce de Leite",
      description: "250g ou 500g | Torra média | Em grão ou moído",
      price: "R$ 50,00",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=600&fit=crop"
    },
    {
      id: 5,
      name: "Café Especial - Caramelo",
      description: "250g ou 500g | Torra média | Em grão ou moído",
      price: "R$ 50,00",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=600&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main>
        {/* Hero Section - Split Diagonal */}
        <section className="relative h-[90vh] overflow-hidden grain-texture">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-500"
            style={{
              backgroundImage: `url(${memoizedHeroImages[currentImageIndex]})`,
              clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40" style={{clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)'}}></div>
          </div>
          
          {/* Setas de navegação */}
          <button
            onClick={goToPrevImage}
            className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-background/40 hover:bg-background/60 text-primary-foreground p-3 rounded-full transition-all duration-300 hover-shake"
            aria-label="Imagem anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={goToNextImage}
            className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-background/40 hover:bg-background/60 text-primary-foreground p-3 rounded-full transition-all duration-300 hover-shake"
            aria-label="Próxima imagem"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          
          {/* Indicadores de imagem */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
            {memoizedHeroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? 'bg-accent w-8'
                    : 'bg-background/60 hover:bg-background/80'
                }`}
                aria-label={`Ir para imagem ${index + 1}`}
              />
            ))}
          </div>
          
          <div className="container relative h-full flex items-center">
            <div className="max-w-2xl slide-diagonal">
              <h1 className="font-display text-7xl md:text-8xl font-black text-background leading-none mb-6">
                Redescobrindo<br />os sabores<br />do café
              </h1>
              <p className="font-body text-xl text-background/90 mb-8 max-w-lg">
                Cafés especiais do Cerrado Mineiro. Produção artesanal, torra personalizada, sabor único.
              </p>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-accent text-lg px-12 py-6 hover-shake">
                EXPLORAR CAFÉS
              </Button>
            </div>
          </div>
        </section>

        {/* Diferenciais - Ícones circulares */}
        <section className="py-20 bg-secondary/30">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Coffee, text: "Grãos Selecionados" },
                { icon: Leaf, text: "Produção Artesanal" },
                { icon: Award, text: "Cafés Especiais" },
                { icon: Heart, text: "Torra Personalizada" }
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center text-center slide-diagonal" style={{animationDelay: `${index * 100}ms`}}>
                  <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mb-4 torn-edge">
                    <item.icon className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <p className="font-accent text-sm text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Produtos Mais Vendidos */}
        <section className="py-24 bg-background">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="font-display text-6xl font-black text-primary mb-4">
                Mais Vendidos
              </h2>
              <div className="w-32 h-1 bg-accent mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  description={product.description}
                  price={product.price}
                  image={product.image}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Banner Promocional - Diagonal */}
        <section 
          className="relative py-32 overflow-hidden"
          style={{
            clipPath: 'polygon(0 8%, 100% 0, 100% 92%, 0 100%)',
            marginTop: '-5rem',
            paddingTop: '8rem',
            marginBottom: '-5rem',
            paddingBottom: '8rem'
          }}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://private-us-east-1.manuscdn.com/sessionFile/aDbu9CDYhHFEKEFFwa33nz/sandbox/R5KtSFKGIB6lI31kGU2ww4-img-2_1771164432000_na1fn_Y29mZmVlLWZhcm0tY2VycmFkbw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvYURidTlDRFloSEZFS0VGRndhMzNuei9zYW5kYm94L1I1S3RTRktHSUI2bEkzMWtHVTJ3dzQtaW1nLTJfMTc3MTE2NDQzMjAwMF9uYTFmbl9ZMjltWm1WbExXWmhjbTB0WTJWeWNtRmtidy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=OYzMbLU1Ek39mUocb~oE6EcvXBN7fG~2d3DcVyXRSBypvdoFRqlhHiRsYTm~9D34mJ~1UBy67~NpFflUOdSxAziYPCO~n6C7mzoEkCH-85h6OprmjTAweqfIq6zOY03I2YC9bg4uKV6GIW8QohWm3nt0g-QJuQMK916PRhiZkuB4pRKAVrzkssEZYlX0i94vKQKN7zlKzLL~wmkFy4sIhYIPmGUwnpzj3RrKdSn99fB5SrYA9ePlKhD~q6-YgSBf2t3ueyA~EEx6hoY7WlXFyjfd-6Zx64GpX2dwrNe1k7UMeHepVKwdGn1fybKLgIzS0c-82YRqp2jBXsmIzJ~hpg__)`
            }}
          >
            <div className="absolute inset-0 bg-primary/70"></div>
          </div>
          
          <div className="container relative">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-6xl md:text-7xl font-black text-background mb-6">
                Do Cerrado Mineiro<br />para sua xícara
              </h2>
              <p className="font-body text-xl text-background/90 mb-8">
                Mais de 20 anos cultivando café com dedicação. Conheça nossa história e nossa fazenda.
              </p>
              <Button size="lg" className="bg-background text-primary hover:bg-background/90 font-accent text-lg px-12 py-6 hover-shake">
                NOSSA HISTÓRIA
              </Button>
            </div>
          </div>
        </section>

        {/* Banners Promocionais - Inspirado no KoaCafes */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Banner 1 - Parcelamento */}
              <div className="relative overflow-hidden bg-primary text-primary-foreground p-12 grain-texture" style={{clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0 100%)'}}>
                <div className="relative z-10">
                  <Package className="w-16 h-16 mb-4" />
                  <h3 className="font-display text-4xl font-black mb-2">
                    5X SEM JUROS
                  </h3>
                  <p className="font-accent text-lg">
                    EM TODOS OS CARTÕES
                  </p>
                </div>
              </div>
              
              {/* Banner 2 - Kits */}
              <div className="relative overflow-hidden bg-accent text-accent-foreground p-12 grain-texture" style={{clipPath: 'polygon(5% 0, 100% 0, 100% 100%, 0 100%)'}}>
                <div className="relative z-10">
                  <Truck className="w-16 h-16 mb-4" />
                  <h3 className="font-display text-4xl font-black mb-2">
                    KITS CAFÉS
                  </h3>
                  <p className="font-accent text-lg">
                    COMPRE 3 E LEVE 4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="py-24 bg-secondary/20">
          <div className="container">
            <h2 className="font-display text-5xl font-black text-center text-primary mb-16">
              Quem provou, recomenda
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  text: "Café excepcional! O perfil de frutas amarelas é incrível, muito aromático e equilibrado.",
                  author: "Maria Silva"
                },
                {
                  text: "A torra média realça perfeitamente as notas de chocolate. Melhor café que já tomei!",
                  author: "João Santos"
                },
                {
                  text: "Qualidade impecável. Dá para sentir o cuidado artesanal em cada xícara.",
                  author: "Ana Costa"
                }
              ].map((testimonial, index) => (
                <Card key={index} className="border-2 border-primary torn-edge slide-diagonal" style={{animationDelay: `${index * 150}ms`}}>
                  <CardContent className="p-8">
                    <p className="font-body text-foreground mb-6 italic">
                      "{testimonial.text}"
                    </p>
                    <p className="font-accent text-sm text-primary">
                      {testimonial.author.toUpperCase()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
