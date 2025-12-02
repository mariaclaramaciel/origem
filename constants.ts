
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, JournalArticle } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'c1',
    name: 'Bourbon Amarelo - Lote 42',
    tagline: 'Notas de caramelo e avelã.',
    description: 'Um clássico do sul de Minas. Corpo aveludado, doçura natural intensa e baixa acidez.',
    longDescription: 'Cultivado a 1.200m de altitude, o Bourbon Amarelo é a nossa torra mais popular. O processo de secagem natural ao sol concentra os açúcares no grão, resultando em uma bebida que dispensa adoçantes. Perfeito para Espresso ou Moka Italiana. Torra Média.',
    price: 65,
    category: 'Cafés',
    imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=1000', 
    gallery: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1611854779393-1b2207bb1993?auto=format&fit=crop&q=80&w=1000',
    ],
    features: ['100% Arábica', 'Torra Média', 'Produtor: Fazenda Santa Inês']
  },
  {
    id: 'cer1',
    name: 'Copo Wabi - Argila Escura',
    tagline: 'Textura crua e natural.',
    description: 'Copo sem alça, moldado manualmente. Perfeito para sentir o calor do café nas mãos.',
    longDescription: 'Nossa linha Wabi celebra a imperfeição. Cada copo é único, com marcas dos dedos do artesão. O interior é esmaltado em branco para não interferir na cor da bebida, enquanto o exterior mantém a porosidade da argila tabaco.',
    price: 72,
    category: 'Cerâmica',
    imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=1000',
    ],
    features: ['Feito à Mão', '200ml', 'Térmico']
  },
  {
    id: 'c2',
    name: 'Etiópia Yirgacheffe',
    tagline: 'Floral e cítrico.',
    description: 'Uma explosão de aromas. Notas de jasmim, limão siciliano e chá preto. Delicado e complexo.',
    longDescription: 'Originário do berço do café, este lote lavado da região de Yirgacheffe é para quem aprecia acidez brilhante e complexidade. Uma torra clara preserva as características florais únicas deste terroir. Recomendado para V60 ou Chemex.',
    price: 98,
    category: 'Cafés',
    imageUrl: 'https://images.unsplash.com/photo-1610632380989-680fe40816c6?auto=format&fit=crop&q=80&w=1000', 
    gallery: [
        'https://images.unsplash.com/photo-1610632380989-680fe40816c6?auto=format&fit=crop&q=80&w=1000',
    ],
    features: ['Torra Clara', 'Notas Florais', 'Importado']
  },
  {
    id: 'cer2',
    name: 'Jarra de Servir - Grés',
    tagline: 'Para compartilhar.',
    description: 'Jarra em cerâmica de alta temperatura. Bico projetado para não pingar.',
    longDescription: 'Com capacidade para 600ml, esta jarra é ideal para preparar seu V60 ou Kalita diretamente nela. O acabamento em esmalte reativo cria padrões únicos em cada peça, lembrando a espuma do café.',
    price: 140,
    category: 'Cerâmica',
    imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=1000',
    ],
    features: ['600ml', 'Cerâmica Grés', 'Bico de Precisão']
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "Guia de Moagem",
        date: "10 de Maio, 2025",
        excerpt: "Como o tamanho da partícula afeta o sabor da sua xícara.",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53]" },
                "A variável mais subestimada no café é a moagem. Muitas vezes culpamos o grão ou a água, quando na verdade, estamos apenas extraindo rápido demais ou devagar demais."
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "Imagine a água passando por pedras versus areia. O café grosso (pedras) deixa a água passar rápido, resultando em uma bebida ácida e aguada. O café fino (areia) segura a água, criando amargor."
            ),
            React.createElement("blockquote", { className: "border-l-2 border-[#3E2723] pl-6 italic text-xl text-[#3E2723] my-10 font-serif" },
                "\"A uniformidade é a chave. Uma boa moagem é o respeito que o grão merece.\""
            ),
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "Para French Press, busque sal grosso. Para V60, areia do mar. Para Espresso, sal fino. Ajuste sempre, prove sempre."
            )
        )
    },
    {
        id: 2,
        title: "Visita à Fazenda",
        date: "02 de Abril, 2025",
        excerpt: "Um dia na colheita com a família Oliveira em Minas Gerais.",
        image: "https://images.unsplash.com/photo-1580933073521-dc49ac0d4e6a?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "O sol ainda não nasceu quando chegamos ao cafezal. O cheiro de orvalho e terra molhada é intenso. Aqui, a 1.200 metros, o ar é rarefeito e frio."
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "\"Café especial se faz na lavoura, não na torra\", diz Sr. João Oliveira. Ele aponta para as cerejas vermelhas-sangue, prontas para a colheita seletiva manual."
            ),
            React.createElement("div", { className: "my-12 p-8 bg-[#EBE7DE] font-serif text-[#3E2723] italic text-center" },
                React.createElement("p", null, "Mãos calejadas,"),
                React.createElement("p", null, "Fruto doce,"),
                React.createElement("p", null, "O ciclo recomeça.")
            )
        )
    },
    {
        id: 3,
        title: "Cerâmica e Calor",
        date: "15 de Março, 2025",
        excerpt: "Por que o recipiente importa tanto quanto o conteúdo.",
        image: "https://images.unsplash.com/photo-1514066558159-fc8c737ef259?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "A experiência de beber café é multissensorial. O peso da caneca, a textura da borda nos lábios, a retenção de calor. Tudo altera a percepção de sabor."
            ),
             React.createElement("div", { className: "my-12 p-8 bg-[#3E2723] text-[#F5F2EB] font-serif italic text-center" },
                React.createElement("p", null, "A argila guarda a memória"),
                React.createElement("p", null, "Do fogo que a endureceu"),
                React.createElement("p", null, "E do café que a aquece.")
            )
        )
    }
];

export const BRAND_NAME = 'Origem';
export const PRIMARY_COLOR = 'stone-900'; 
export const ACCENT_COLOR = 'stone-500';
