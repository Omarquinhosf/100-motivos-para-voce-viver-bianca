// PERFIL DA BIA: troque os textos e fotos aqui.
const perfil = {
  nome: "Bianca",
  usuario: "secrets.bibia17",
  foto: "assets/fotos/bianca.png",
  banner: "assets/perfil/banner.jpg", // vazio = céu e colinas
  nascimento: "2010-07-07",
  destaques: ["Hello Kitty", "Ivy", "Bia", "Bibia", "Diniz", "Cachinhos", "Yas"], // apelidos dela
  // A história aparece nesta ordem. Tipos: texto, foto, galeria, lista, pessoas.
  blocos: [
  {
    "tipo": "texto",
    "titulo": "Essa é a Bia",
    "texto": "Espontânea, sorridente e comunicativa. Tem personalidade própria, gosta de compartilhar momentos e valoriza quem realmente importa. Prefere a noite, não sai de casa sem celular e gloss, e o emoji dela é o 🤡."
  },
  {
    "tipo": "texto",
    "titulo": "Cores 💜💛",
    "texto": "Roxo é a favorita. O amarelo também combina com ela: alegria, espontaneidade, energia e sinceridade."
  },
  {
    "tipo": "galeria",
    "itens": [
      {
        "src": "assets/perfil/roxo.jpg",
        "legenda": "roxo"
      },
      {
        "src": "assets/perfil/girassol.jpg",
        "legenda": "amarelo"
      }
    ]
  },
  {
    "tipo": "texto",
    "titulo": "Comidas e bebidas 🍓",
    "texto": "Strogonoff de frango é a comida favorita e suco de maracujá, a bebida. Também entram morango, chocolate com amendoim, sushi, açaí, copo da felicidade e receitas."
  },
  {
    "tipo": "galeria",
    "itens": [
      {
        "src": "assets/perfil/strogonoff.jpg",
        "legenda": "strogonoff"
      },
      {
        "src": "assets/perfil/maracuja.jpg",
        "legenda": "suco de maracujá"
      },
      {
        "src": "assets/perfil/morango.jpg",
        "legenda": "morango"
      },
      {
        "src": "assets/perfil/chocolate.jpg",
        "legenda": "chocolate com amendoim"
      }
    ]
  },
  {
    "tipo": "texto",
    "titulo": "BTS 🎧",
    "texto": "Gosta muito do grupo e quer ver os meninos de perto algum dia."
  },
  {
    "tipo": "galeria",
    "itens": [
      {
        "src": "assets/perfil/jk1.jpg",
        "legenda": "Jungkook"
      },
      {
        "src": "assets/perfil/jk2.jpg",
        "legenda": "Jungkook"
      }
    ]
  },
  {
    "tipo": "lista",
    "titulo": "Na playlist (MPB é um dos estilos principais)",
    "itens": [
      "BTS",
      "Frank Ocean: Ivy e Pink + White",
      "Djavan",
      "Jorge Vercillo",
      "Jorge Ben Jor",
      "Marisa Monte",
      "Kid Abelha",
      "Charlie Brown Jr.",
      "Leandro e Leonardo",
      "Daniel Caesar",
      "Miguel",
      "Link do Zap"
    ]
  },
  {
    "tipo": "galeria",
    "itens": [
      {
        "src": "assets/perfil/frank.jpg",
        "legenda": "Frank Ocean"
      },
      {
        "src": "assets/perfil/vercillo.jpg",
        "legenda": "Jorge Vercillo"
      },
      {
        "src": "assets/perfil/benjor.jpg",
        "legenda": "Jorge Ben Jor"
      }
    ]
  },
  {
    "tipo": "texto",
    "titulo": "Filmes e livros 🎬",
    "texto": "“Para Todos os Garotos que Já Amei” está entre os favoritos, o filme e o livro."
  },
  {
    "tipo": "galeria",
    "itens": [
      {
        "src": "assets/perfil/garotos.jpg",
        "legenda": "Para Todos os Garotos"
      },
      {
        "src": "assets/perfil/barbie.jpg",
        "legenda": "Barbie"
      },
      {
        "src": "assets/perfil/tiana.jpg",
        "legenda": "Princesa Tiana"
      },
      {
        "src": "assets/perfil/elena.jpg",
        "legenda": "Princesa Elena"
      }
    ]
  },
  {
    "tipo": "lista",
    "titulo": "Doramas que ela indica ou já citou",
    "itens": [
      "Pretendente Surpresa",
      "O Amor Mora ao Lado",
      "Beleza Verdadeira",
      "Alquimia das Almas",
      "Meu Demônio Favorito",
      "Tudo Bem Não Ser Normal",
      "Rainha das Lágrimas",
      "Amor Pode Ser Traduzido",
      "Um Guru de Amor",
      "Pousada no Amor",
      "Um Choque de Amor",
      "Os Pretontos",
      "Uma Odisseia Coreana",
      "Sozinho Real",
      "Aprendendo uma Lição",
      "Batalha das Solteiras"
    ]
  },
  {
    "tipo": "texto",
    "titulo": "Beleza 💅",
    "texto": "Ama gloss, maquiagem e cuidar das unhas. Queria uma coleção enorme de maquiagens e glosses. Franciny Ehlke e Hello Kitty combinam muito com ela."
  },
  {
    "tipo": "galeria",
    "itens": [
      {
        "src": "assets/perfil/gloss.jpg",
        "legenda": "gloss"
      },
      {
        "src": "assets/perfil/unhas.jpg",
        "legenda": "unhas"
      },
      {
        "src": "assets/perfil/kitty.jpg",
        "legenda": "Hello Kitty"
      }
    ]
  },
  {
    "tipo": "texto",
    "titulo": "Lugares ✈️",
    "texto": "Quer conhecer outros países e até moraria fora. A Itália é um sonho, e Atibaia, a terra do morango, seria um ótimo passeio."
  },
  {
    "tipo": "galeria",
    "itens": [
      {
        "src": "assets/perfil/italia.jpg",
        "legenda": "Itália"
      }
    ]
  },
  {
    "tipo": "lista",
    "titulo": "Pra se divertir",
    "itens": [
      "Roblox",
      "Jogos aleatórios",
      "Calls de horas",
      "Mandar vídeos",
      "Gravar stories",
      "Falar de músicas, doramas, fofocas e da vida"
    ]
  },
  {
    "tipo": "texto",
    "titulo": "Coração e sonhos ✨",
    "texto": "Corinthiana, e com o sonho de um dia vestir o uniforme da PRF."
  },
  {
    "tipo": "galeria",
    "itens": [
      {
        "src": "assets/perfil/corinthians.jpg",
        "legenda": "Corinthians"
      },
      {
        "src": "assets/perfil/prf.jpg",
        "legenda": "PRF"
      }
    ]
  },
  {
    "tipo": "lista",
    "titulo": "O que irrita",
    "itens": [
      "Gente mastigando de boca aberta",
      "Gente cuspindo no chão",
      "Cabelo que não fica do jeito que ela quer"
    ]
  },
  {
    "tipo": "lista",
    "coluna": true,
    "titulo": "Pra comprar em 2027 🛍️",
    "itens": [
      "Livros",
      "Estante de livros",
      "Penteadeira",
      "LED",
      "Laços de cabelo",
      "Produtos de skincare",
      "Maquiagem",
      "Tapete rosa",
      "Perfumes",
      "Porta-joias",
      "Acessórios",
      "Pelúcia"
    ]
  },
  {
    "tipo": "lista",
    "coluna": true,
    "titulo": "Pra fazer em 2027 ✨",
    "itens": [
      "Estudar ou fazer um curso de algo que eu gosto, como confeitaria",
      "Estudar para o ENEM",
      "Entrar na academia antes do meu aniversário",
      "Começar a trabalhar",
      "Participar de corridas",
      "Comprar mais livros"
    ]
  }
],
};
