import { Card } from '../models/card.model';
import { SIDEBAR_DATA } from './side-bar/sidebar.data';
import { generateSizes } from './size.data';

const IMAGES: Record<string, string[]> = {
  'Tênis': ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format', 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format', 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format'],
  'Treino': ['https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&auto=format', 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format', 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format'],
  'Aventura': ['https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&auto=format', 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=600&auto=format', 'https://images.unsplash.com/photo-1508217628-4a66bb4f9f95?w=600&auto=format'],
  'Chinelos': ['https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&auto=format', 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format'],
  'Sapatos': ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format', 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&auto=format', 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format'],
  'Jaquetas': ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format', 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&auto=format', 'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&auto=format'],
  'Moleton': ['https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&auto=format', 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&auto=format', 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&auto=format'],
  'Calças': ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format', 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&auto=format', 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format'],
  'Camisetas': ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format', 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&auto=format', 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&auto=format'],
  'Bermuda': ['https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&auto=format', 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&auto=format', 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=600&auto=format'],
  'Camisa': ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format', 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&auto=format', 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&auto=format'],
  'Polo': ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format', 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&auto=format', 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&auto=format'],
  'Shorts': ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format', 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&auto=format', 'https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&auto=format'],
  'Sueter': ['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&auto=format', 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&auto=format', 'https://images.unsplash.com/photo-1608228088998-57828365d486?w=600&auto=format'],
  'Mochilas': ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format', 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&auto=format', 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format'],
  'Bonés': ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format', 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600&auto=format', 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&auto=format'],
  'Cintos': ['https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&auto=format', 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&auto=format', 'https://images.unsplash.com/photo-1611010344444-5f9e4d86a6e1?w=600&auto=format'],
  'Carteiras': ['https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format', 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=600&auto=format'],
  'Gorros': ['https://images.unsplash.com/photo-1510598155170-c8e80fc5d586?w=600&auto=format', 'https://images.unsplash.com/photo-1584736286279-0d8e2e29a23a?w=600&auto=format', 'https://images.unsplash.com/photo-1511915607036-3b3d5f6c0e5d?w=600&auto=format'],
  'Luvas': ['https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&auto=format', 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&auto=format', 'https://images.unsplash.com/photo-1584771145729-0bd8fb2e2b17?w=600&auto=format'],
  'Óculos': ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format', 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&auto=format', 'https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=600&auto=format'],
  'Relógios': ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format', 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&auto=format', 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&auto=format'],
  'Bolsas': ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format', 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&auto=format'],
  'Bolsas deviagem': ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format', 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format', 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&auto=format'],
};

const BRANDS: Record<string, string[]> = {
  'Tênis': ['Nike', 'Adidas', 'New Balance'],
  'Treino': ['Adidas', 'Under Armour', 'Puma'],
  'Aventura': ['Salomon', 'Merrell', 'Columbia'],
  'Chinelos': ['Nike', 'Adidas', 'Rider'],
  'Sapatos': ['Adidas', 'Vans', 'Converse'],
  'Jaquetas': ['The North Face', 'Columbia', 'Nike'],
  'Moleton': ['Nike', 'Adidas', 'Champion'],
  'Calças': ['Adidas', 'Nike', 'Puma'],
  'Camisetas': ['Nike', 'Adidas', 'Under Armour'],
  'Bermuda': ['Nike', 'Oakley', 'Quiksilver'],
  'Camisa': ['Lacoste', 'Ralph Lauren', 'Tommy'],
  'Polo': ['Lacoste', 'Ralph Lauren', 'Puma'],
  'Shorts': ['Nike', 'Adidas', 'Puma'],
  'Sueter': ['The North Face', 'Adidas', 'Nike'],
  'Mochilas': ['Nike', 'Adidas', 'The North Face'],
  'Bonés': ['New Era', 'Nike', 'Adidas'],
  'Cintos': ['Lacoste', 'Tommy', 'Calvin Klein'],
  'Carteiras': ['Lacoste', 'Tommy', 'Nike'],
  'Gorros': ['The North Face', 'Nike', 'Adidas'],
  'Luvas': ['The North Face', 'Nike', 'Under Armour'],
  'Óculos': ['Oakley', 'Ray-Ban', 'Nike'],
  'Relógios': ['Garmin', 'Casio', 'Suunto'],
  'Bolsas': ['Nike', 'Adidas', 'Puma'],
  'Bolsas deviagem': ['Samsonite', 'Nike', 'The North Face'],
};

const DESCRIPTIONS: Record<string, string[]> = {
  'Tênis': ['Amortecimento responsivo para corrida urbana.', 'Design moderno com tecnologia de conforto.', 'Estilo e performance para o dia a dia.'],
  'Treino': ['Suporte e estabilidade para treinos intensos.', 'Solado antiderrapante para a academia.', 'Leveza e conforto para qualquer treino.'],
  'Aventura': ['Resistência e grip para trilhas desafiadoras.', 'Impermeável e durável para o outdoor.', 'Proteção total para aventuras na natureza.'],
  'Chinelos': ['Palmilha macia para máximo conforto.', 'Design clássico para uso casual.', 'Leve e confortável para o verão.'],
  'Sapatos': ['Visual limpo e minimalista atemporal.', 'Couro premium com acabamento refinado.', 'Versatilidade para looks casuais e urbanos.'],
  'Jaquetas': ['Isolamento térmico para dias frios.', 'Leveza e proteção contra o vento.', 'Design moderno para o inverno urbano.'],
  'Moleton': ['Fleece macio e quente para o inverno.', 'Tecnologia térmica para máximo conforto.', 'Fit relaxado e estilo streetwear.'],
  'Calças': ['Mobilidade total para treino e lazer.', 'Tecido stretch com ajuste perfeito.', 'Estilo jogger com cintura elástica.'],
  'Camisetas': ['Tecido dry-fit que absorve o suor.', 'Fit confortável para treino e casual.', 'Estampa exclusiva coleção inverno.'],
  'Bermuda': ['Tecido leve e de secagem rápida.', 'Bolsos laterais com fechamento.', 'Estilo surf para o dia a dia.'],
  'Camisa': ['Tecido respirável para uso diário.', 'Corte slim com acabamento premium.', 'Versatilidade do escritório à praia.'],
  'Polo': ['Clássico e elegante para qualquer ocasião.', 'Tecido piqué de alta qualidade.', 'Fit moderno com bordado exclusivo.'],
  'Shorts': ['Cintura elástica com ajuste perfeito.', 'Tecido leve para corrida e treino.', 'Design slim para máxima mobilidade.'],
  'Sueter': ['Tricô premium para dias frios.', 'Lã merino de alta qualidade.', 'Estilo casual com toque luxuoso.'],
  'Mochilas': ['Compartimentos organizados para o dia a dia.', 'Resistente à água com reforço no fundo.', 'Ergonômica com suporte lombar.'],
  'Bonés': ['Viseira curva com ajuste traseiro.', 'Bordado premium na frente.', 'Aba reta no estilo snapback.'],
  'Cintos': ['Couro genuíno com fivela metálica.', 'Design reversível preto e marrom.', 'Acabamento premium e durável.'],
  'Carteiras': ['Slim design com porta-cartões.', 'Couro legítimo com costura reforçada.', 'Bloqueio RFID para segurança.'],
  'Gorros': ['Lã grossa para máximo aquecimento.', 'Design unissex para o inverno.', 'Tecido reciclado e sustentável.'],
  'Luvas': ['Impermeável com forro térmico.', 'Touch screen compatível.', 'Grip antiderrapante para esportes.'],
  'Óculos': ['Proteção UV400 polarizada.', 'Armação leve e resistente.', 'Lente espelhada para alta performance.'],
  'Relógios': ['GPS integrado e monitor cardíaco.', 'Resistente à água até 50m.', 'Bateria de longa duração.'],
  'Bolsas': ['Espaçosa para academia e uso diário.', 'Compartimento separado para calçados.', 'Alça ajustável e reforçada.'],
  'Bolsas deviagem': ['Rodinhas giratórias 360 graus.', 'Material rígido anti-impacto.', 'Cadeado TSA integrado.'],
};

const BADGES = ['Novidades', 'Coleções', 'Outlet', 'Sale'];

const COLORS_BY_CATEGORY: Record<string, string[][]> = {
  'Calçados': [['white', 'black', 'red'], ['black', 'gray', 'orange'], ['green', 'black', 'white']],
  'Roupas': [['black', 'navy', 'olive'], ['gray', 'black', 'white'], ['red', 'black', 'navy']],
  'Acessórios': [['black', 'brown', 'gray'], ['navy', 'black', 'white'], ['black', 'olive', 'red']],
};



function generateCards(): Card[] {
  const cards: Card[] = [];
  let id = 1;
  let badgeIndex = 0;

  SIDEBAR_DATA.forEach(section => {
    section.children?.forEach(category => {
      category.children?.forEach(item => {
        const subcategory = item.label;
        const brands = BRANDS[subcategory] ?? ['Nike', 'Adidas', 'Puma'];
        const descriptions = DESCRIPTIONS[subcategory] ?? ['Produto de alta qualidade.', 'Conforto e estilo premium.', 'Design exclusivo coleção inverno.'];
        const colorOptions = COLORS_BY_CATEGORY[category.label] ?? [['black', 'white', 'gray']];
        const images = IMAGES[subcategory] ?? [IMAGES['Tênis'][0], IMAGES['Tênis'][1], IMAGES['Tênis'][2]];

        for (let i = 0; i < 3; i++) {
          const price = Math.floor(Math.random() * 1300 + 199);

          cards.push(new Card({
            id: id++,
            section: section.label,
            category: category.label,
            subcategory,
            title: brands[i],
            description: descriptions[i],
            price,
            image: images[i],
            images: [
              images[i],
              images[(i + 1) % images.length],
              images[(i + 2) % images.length]
            ],
            colors: colorOptions[i % colorOptions.length],
            badge: BADGES[badgeIndex++ % BADGES.length],
            sizes: generateSizes(
              section.label,
              category.label,
              subcategory
            ),
          }));
        }
      });
    });
  });

  return cards;
}

export const CARD_SEED: Card[] = generateCards();