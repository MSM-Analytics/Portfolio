import { Card, CardProps } from '../models/card.model';

export const CARD_SEED: CardProps[] = [

  // ─── MASCULINO / CALÇADOS ───────────────────────────────────────────
  {
    id: 1,
    section: 'Masculino',
    category: 'Calçados',
    subcategory: 'Tênis',
    title: 'Nike Air Max 90',
    description: 'Ícone do streetwear com amortecimento Air visível.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop'],
    colors: ['white', 'black', 'red'],
    badge: 'BEST SELLER'
  },
  {
    id: 2,
    section: 'Masculino',
    category: 'Calçados',
    subcategory: 'Treino',
    title: 'Adidas Ultraboost 23',
    description: 'Máxima energia de retorno para treinos intensos.',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'gray', 'orange'],
    badge: 'NOVA COLEÇÃO'
  },
  {
    id: 3,
    section: 'Masculino',
    category: 'Calçados',
    subcategory: 'Aventura',
    title: 'Salomon X Ultra 4',
    description: 'Trilhas desafiadoras com grip e suporte excepcionais.',
    price: 1349,
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1200&auto=format&fit=crop'],
    colors: ['green', 'black', 'gray'],
    badge: 'LIMITED'
  },

  // ─── MASCULINO / ROUPAS ─────────────────────────────────────────────
  {
    id: 4,
    section: 'Masculino',
    category: 'Roupas',
    subcategory: 'Jaquetas',
    title: 'The North Face Nuptse',
    description: 'Jaqueta puffer leve com isolamento premium.',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'navy', 'olive'],
    badge: 'INVERNO 26'
  },
  {
    id: 5,
    section: 'Masculino',
    category: 'Roupas',
    subcategory: 'Moleton',
    title: 'Nike Tech Fleece',
    description: 'Moletom de tecnologia térmica para o dia a dia.',
    price: 749,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f15732ce?q=80&w=1200&auto=format&fit=crop'],
    colors: ['gray', 'black', 'navy'],
    badge: 'BEST SELLER'
  },
  {
    id: 6,
    section: 'Masculino',
    category: 'Roupas',
    subcategory: 'Calças',
    title: 'Adidas Tiro Pants',
    description: 'Calça jogger com ajuste perfeito e mobilidade total.',
    price: 449,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'navy', 'gray'],
    badge: 'INVERNO 26'
  },

  // ─── MASCULINO / ACESSÓRIOS ─────────────────────────────────────────
  {
    id: 7,
    section: 'Masculino',
    category: 'Acessórios',
    subcategory: 'Mochilas',
    title: 'Nike Hike Backpack',
    description: 'Mochila resistente com compartimentos organizados.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'olive'],
    badge: 'Mochilas'
  },
  {
    id: 8,
    section: 'Masculino',
    category: 'Acessórios',
    subcategory: 'Bonés',
    title: 'New Era 59Fifty',
    description: 'Boné fitted clássico com bordado premium.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'navy', 'gray'],
    badge: 'Bonés'
  },
  {
    id: 9,
    section: 'Masculino',
    category: 'Acessórios',
    subcategory: 'Cintos',
    title: 'Lacoste Leather Belt',
    description: 'Cinto de couro genuíno com fivela metálica.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'brown'],
    badge: 'Cintos'
  },

  // ─── FEMININO / CALÇADOS ────────────────────────────────────────────
  {
    id: 10,
    section: 'Feminino',
    category: 'Calçados',
    subcategory: 'Tênis',
    title: 'Nike Air Force 1 Shadow',
    description: 'Versão feminina do clássico com camadas sobrepostas.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop'],
    colors: ['white', 'pink', 'sage'],
    badge: 'NOVA COLEÇÃO'
  },
  {
    id: 11,
    section: 'Feminino',
    category: 'Calçados',
    subcategory: 'Sapatos',
    title: 'Adidas Stan Smith W',
    description: 'Minimalismo atemporal com couro sustentável.',
    price: 799,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop'],
    colors: ['white', 'green', 'pink'],
    badge: 'Adidas'
  },
  {
    id: 12,
    section: 'Feminino',
    category: 'Calçados',
    subcategory: 'Chinelos',
    title: 'Nike Calm Slide',
    description: 'Chinelo macio com palmilha de espuma densa.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=1200&auto=format&fit=crop'],
    colors: ['white', 'black', 'pink'],
    badge: 'Nike'
  },

  // ─── FEMININO / ROUPAS ──────────────────────────────────────────────
  {
    id: 13,
    section: 'Feminino',
    category: 'Roupas',
    subcategory: 'Jaquetas',
    title: 'Columbia Powder Lite',
    description: 'Jaqueta leve e quente para o inverno urbano.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1200&auto=format&fit=crop'],
    colors: ['dusty-rose', 'navy', 'black'],
    badge: 'INVERNO 26'
  },
  {
    id: 14,
    section: 'Feminino',
    category: 'Roupas',
    subcategory: 'Camisetas',
    title: 'Nike Sportswear Tee',
    description: 'Camiseta oversized com fit relaxado e toque macio.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop'],
    colors: ['white', 'sage', 'lavender'],
    badge: 'Nike'
  },
  {
    id: 15,
    section: 'Feminino',
    category: 'Roupas',
    subcategory: 'Shorts',
    title: 'Adidas Essentials Short',
    description: 'Short de treino com tecido dry-fit e cintura alta.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'pink', 'navy'],
    badge: 'Nike'
  },

  // ─── FEMININO / ACESSÓRIOS ──────────────────────────────────────────
  {
    id: 16,
    section: 'Feminino',
    category: 'Acessórios',
    subcategory: 'Bolsas',
    title: 'Nike Rpm Tote',
    description: 'Bolsa espaçosa para academia e uso diário.',
    price: 499,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'white', 'pink'],
    badge: 'Nike'
  },
  {
    id: 17,
    section: 'Feminino',
    category: 'Acessórios',
    subcategory: 'Óculos',
    title: 'Oakley Holbrook W',
    description: 'Óculos esportivo com proteção UV400 polarizada.',
    price: 699,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop'],
    colors: ['rose-gold', 'black', 'tortoise'],
    badge: 'LIMITED'
  },
  {
    id: 18,
    section: 'Feminino',
    category: 'Acessórios',
    subcategory: 'Gorros',
    title: 'The North Face Recycled Beanie',
    description: 'Gorro quentinho feito com material reciclado.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1510598155170-c8e80fc5d586?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1510598155170-c8e80fc5d586?q=80&w=1200&auto=format&fit=crop'],
    colors: ['cream', 'black', 'dusty-rose'],
    badge: 'Nike'
  },

  // ─── INFANTIL / CALÇADOS ────────────────────────────────────────────
  {
    id: 19,
    section: 'Infantil',
    category: 'Calçados',
    subcategory: 'Tênis',
    title: 'Nike Revolution 7 Kids',
    description: 'Tênis leve e durável para a criançada agitada.',
    price: 449,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=1200&auto=format&fit=crop'],
    colors: ['blue', 'orange', 'pink'],
    badge: 'NOVA COLEÇÃO'
  },
  {
    id: 20,
    section: 'Infantil',
    category: 'Calçados',
    subcategory: 'Chinelos',
    title: 'Adidas Adilette Kids',
    description: 'Chinelo clássico confortável para o dia a dia.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'blue', 'pink'],
    badge: 'Adidas'
  },
  {
    id: 21,
    section: 'Infantil',
    category: 'Calçados',
    subcategory: 'Aventura',
    title: 'Merrell Moab Kids',
    description: 'Bota de trilha resistente à água para aventureiros.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1200&auto=format&fit=crop'],
    colors: ['brown', 'gray', 'orange'],
    badge: 'Merrell'
  },

  // ─── INFANTIL / ROUPAS ──────────────────────────────────────────────
  {
    id: 22,
    section: 'Infantil',
    category: 'Roupas',
    subcategory: 'Jaquetas',
    title: 'Nike Puffer Kids',
    description: 'Jaqueta quentinha e leve para o inverno.',
    price: 699,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1200&auto=format&fit=crop'],
    colors: ['red', 'blue', 'black'],
    badge: 'INVERNO 26'
  },
  {
    id: 23,
    section: 'Infantil',
    category: 'Roupas',
    subcategory: 'Moleton',
    title: 'Adidas Essentials Kids',
    description: 'Moletom macio com capuz para o dia frio.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f15732ce?q=80&w=1200&auto=format&fit=crop'],
    colors: ['gray', 'navy', 'red'],
    badge: 'Moleton'
  },
  {
    id: 24,
    section: 'Infantil',
    category: 'Roupas',
    subcategory: 'Camisetas',
    title: 'Nike Graphic Tee Kids',
    description: 'Camiseta estampada divertida para o dia a dia.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop'],
    colors: ['white', 'blue', 'yellow'],
    badge: 'Nike'
  },

  // ─── INFANTIL / ACESSÓRIOS ──────────────────────────────────────────
  {
    id: 25,
    section: 'Infantil',
    category: 'Acessórios',
    subcategory: 'Mochilas',
    title: 'Nike Brasilia Kids',
    description: 'Mochila escolar resistente com bolso frontal.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop'],
    colors: ['black', 'blue', 'pink'],
    badge: 'Nike'
  },
  {
    id: 26,
    section: 'Infantil',
    category: 'Acessórios',
    subcategory: 'Bonés',
    title: 'Nike Kids Cap',
    description: 'Boné ajustável com proteção solar para crianças.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1200&auto=format&fit=crop'],
    colors: ['red', 'blue', 'black'],
    badge: 'Nike'
  },
  {
    id: 27,
    section: 'Infantil',
    category: 'Acessórios',
    subcategory: 'Luvas',
    title: 'The North Face Kids Gloves',
    description: 'Luvas térmicas impermeáveis para dias frios.',
    price: 179,
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=1200&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=1200&auto=format&fit=crop'],
    colors: ['red', 'navy', 'gray'],
    badge: 'INVERNO 26'
  }

];