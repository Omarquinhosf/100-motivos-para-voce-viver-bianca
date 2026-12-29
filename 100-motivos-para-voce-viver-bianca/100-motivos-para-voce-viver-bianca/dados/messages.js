// Mensagens e comentários de cada dia. Para um novo dia, copie um bloco e troque o número.
// Figurinhas: salve a imagem em assets/figurinhas com o nome indicado em "fig".
const messages = {
  "1": {
    "paragraphs": [
      "Porque ainda existem muitas músicas do BTS para ouvir, cantar e se emocionar."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "eu não acredito AKAKAKAKAK POR ISSO EU GOSTO DE VC CARA KAKAJAKAKAKAK"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "2": {
    "paragraphs": [
      "Para experimentar muitos strogonoffs diferentes."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "só como o de frango"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "3": {
    "paragraphs": [
      "Para conhecer novos lugares e talvez morar em outro país."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "eu qro morar em outro país"
      },
      {
        "who": "Bia",
        "text": "se eu tiver viva até lá"
      },
      {
        "who": "Bia",
        "text": "🖼️ figurinha",
        "fig": "assets/figurinhas/dia03.png",
        "link": "https://scontent-gru1-2.cdninstagram.com/v/t51.82787-15/621990184_17860888206585480_4841536363574262688_n.png?_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=MzgxNjgyOTY5MDM1MTkwNDUxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uQ1VTVE9NX1NUSUNLRVIuQzMifQ%3D%3D&_nc_ohc=9U_ZMqVdtoIQ7kNvwGlHLr9&_nc_oc=AdovuKQSyNJ45uvESaGR2N7YKgnCxf3s5ejij4kNMnTgkTpZX-6Cj7zUEJsAxAKXgVC6vJdMGTuY7jJx3ZaR0y66&_nc_zt=23&_nc_ht=scontent-gru1-2.cdninstagram.com&_nc_gid=bcCAwJnIgkZF3PmGCBlb4Q&_nc_ss=7b7a8&_nc_ct=FQQlABUKLDwVChUCAAAA&oh=00_AQaSPtntQgkuBCnXr9hC8qDEoNbnq4aJiKoH4P7cX7lGNA&oe=6B38E7D8"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "4": {
    "paragraphs": [
      "Para passar na prova de inglês, receber seu certificado e sentir orgulho de todo o esforço que fez para chegar até aqui. Você é capaz, Bia! Boa sorte!"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "obgda alguém ainda acredita no meu potencial"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "5": {
    "paragraphs": [
      "Para dar muitas risadas em calls que duram horas e criar lembranças que vão ficar guardadas para sempre."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "o vei"
      },
      {
        "who": "Bia",
        "text": "cada dia vc se supera véi"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "6": {
    "paragraphs": [
      "Para ter um guarda-roupa cheio de roupas, uma coleção enorme de maquiagens e muitos glosses."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "aí vi vantagem"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "7": {
    "paragraphs": [
      "Porque o número 7 é seu número da sorte, seu favorito, seu aniversário é 07/07 e, em 2027, você vai completar 17 anos. Que esse novo ciclo seja cheio de conquistas, viagens, sonhos realizados e momentos inesquecíveis. Que o 7 continue trazendo muita sorte para sua vida!",
      "Dia 7/100 extra",
      "Para viver tudo aquilo que ainda está por vir, conhecer lugares incríveis, realizar seus sonhos e descobrir que o futuro pode ser muito mais bonito do que você imagina. Você ainda tem muitas histórias para contar e muitos momentos felizes para colecionar."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "AMEI"
      },
      {
        "who": "Bia",
        "text": "OH MY GOD"
      },
      {
        "who": "Bia",
        "text": "🖼️ figurinha",
        "fig": "assets/figurinhas/dia07.png",
        "link": "https://scontent-gru1-3.cdninstagram.com/v/t51.82787-15/643561355_17915240451293163_8115507888924216709_n.png?_nc_cat=106&_nc_map=urlgen_bucketless&ig_cache_key=Mzg0MzMyODMwMTU0OTYwODA3Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uQ1VTVE9NX1NUSUNLRVIuQzMifQ%3D%3D&_nc_ohc=KKGUbLNPoGEQ7kNvwEUiESs&_nc_oc=Adr-v5eSZHD2pU1VtSW5Si9oKeymtYaFTxUADVnhs0jQkveEMUj_TKRv-C-iZQND4x-2M-POVqJ0n_ir918yKZTB&_nc_zt=23&_nc_ht=scontent-gru1-3.cdninstagram.com&_nc_gid=XaoDRCzpKTg-VXozCFznxA&_nc_ss=7b7a8&_nc_ct=FQQlABUKLDwVChUCAAAA&oh=00_AQYmn4dWkS5s7NEs9TxssfjwPYkag9KzoHTNl1XxwMA4iA&oe=6B38DDFD"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "8": {
    "paragraphs": [
      "Sabia que Atibaia é conhecida como a Capital Nacional do Morango? Então você ainda precisa conhecer essa cidade, passear por lá e experimentar vários morangos e doces feitos com sua fruta favorita. Afinal, você merece uma viagem todinha dedicada aos morangos!"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "NU QUI DITU"
      },
      {
        "who": "Bia",
        "text": "NU QUI DITU"
      },
      {
        "who": "Bia",
        "text": "EU NH QUI DITU"
      },
      {
        "who": "Marquinhos",
        "text": "Fui longe tá"
      },
      {
        "who": "Bia",
        "text": "DEMAIS"
      },
      {
        "who": "Bia",
        "text": "se eu gostasse de homem até casava contigo agr"
      },
      {
        "who": "Bia",
        "text": "KAKAKAKKAKAKAKAKAKAK"
      },
      {
        "who": "Marquinhos",
        "text": "Oloko bia dog dog"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "9": {
    "paragraphs": [
      "Para perceber que faz diferença na vida de outras pessoas. Sua presença, seu sorriso e seu jeitinho podem tornar o dia de alguém muito melhor, mesmo sem você perceber. Nunca se esqueça do quanto você é especial."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "🖼️ figurinha",
        "fig": "assets/figurinhas/dia09.png",
        "link": "https://scontent-gru2-2.cdninstagram.com/v/t51.82787-15/645835715_18095199230291706_762984302986284527_n.png?_nc_cat=110&_nc_map=urlgen_bucketless&ig_cache_key=Mzg0NTgwOTY5MDM1ODE3MzQ5MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uQ1VTVE9NX1NUSUNLRVIuQzMifQ%3D%3D&_nc_ohc=CtqZJ26t4scQ7kNvwEq5Vtf&_nc_oc=AdrPMit1BfPCWrrsmzATp-TT7T05PCV1CGn6FoRcQH3AZhtGaxBTnBjJi16QuLifp-UkzoDSzQHJGrlQSix-pgFe&_nc_zt=23&_nc_ht=scontent-gru2-2.cdninstagram.com&_nc_gid=lv1aUyf3-NcqVMtoP3Dp_g&_nc_ss=7b7a8&_nc_ct=FQQlABUKLDwVChUCAAAA&oh=00_AQba_aRY2XPv1-FK3vo5sE2pAP8tBA3sGEpGuIqGv8Nn3g&oe=6B38C9FA"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "10": {
    "paragraphs": [
      "Para conhecer alguém que te faça rir até a barriga doer, compartilhar segredos, viver aventuras e criar memórias que você vai guardar com carinho para sempre."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "gosteiii"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "11": {
    "paragraphs": [
      "Para aprender a fazer várias receitas deliciosas, testar combinações diferentes e descobrir novos pratos favoritos.",
      "E também para finalmente tirar do papel todas aquelas receitas que você manda no grupo e a gente nunca faz KKKKK. Ainda temos muitos pratos para preparar e sobremesas para experimentar!"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "KKKKKKKKKKMMMKKK"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "12": {
    "paragraphs": [
      "Para finalmente conseguir aquele brinde de gloss da Franciny Ehlke na Riachuelo que a gente tanto está tentando pegar KKKKK. Para encontrar produtos fofinhos da Hello Kitty e quem sabe um dia ter a oportunidade de comprar tudo aquilo que sempre quis relacionado ao BTS."
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "13": {
    "paragraphs": [
      "Para um dia vestir o uniforme da PRF, sentir orgulho de toda a sua dedicação e perceber que aquela menina que tinha um sonho conseguiu transformá-lo em realidade."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "aí vc foi longe tá"
      },
      {
        "who": "Bia",
        "text": "caraca"
      },
      {
        "who": "Bia",
        "text": "sem palavras.."
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "14": {
    "paragraphs": [
      "Para um dia olhar para trás e perceber quantas coisas incríveis viveu, quantas pessoas conheceu e quantas versões de si mesma descobriu. Ainda existem experiências que você nem imagina que vai amar e momentos que vão se tornar suas lembranças favoritas."
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "15": {
    "paragraphs": [
      "Bom diaaa, Bia! Que seu dia seja lindo e abençoado, que Jesus cuide de você e ilumine cada passo seu. Espero que suas unhas fiquem maravilhosas hoje, já quero ver o resultado!",
      "E lembre-se: você é deslumbrante, criativa, marcante, curiosa, corajosa, independente, charmosa... que mulher linda, maravilhosaaa! Nunca se esqueça disso. ❤️",
      "Extra: Você dormiu na call KKKKKKK. ❤️"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "AKAKKAKAKAKKAKAK"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "16": {
    "paragraphs": [
      "Para ter dias como o de hoje: sair sem pressa, conhecer lugares, tirar várias fotos, fazer poses aleatórias, registrar cada detalhe e aproveitar cada momento. Para ter fotos bonitas, fotos engraçadas e até aquelas que a gente vai olhar depois e pensar: \"Meu Deus, por que a gente tirou isso?\" KKKKKKK.",
      "Que hoje seja um daqueles dias que dão vontade de repetir. E aproveita bem, porque ainda temos algumas coisinhas para acontecer hoje..."
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "17": {
    "paragraphs": [
      "Hoje eu quero te agradecer por ser minha amiga, pelos rolês que já tivemos, pelas conversas e por todas as vezes que você me tirou de casa e me fez viver um pouquinho mais. Sou grato por cada momento que compartilhamos e por ter você na minha vida.",
      "E o motivo para continuar vivendo é você continuar sendo exatamente quem é, sem perder esse seu jeitinho único, e ser feliz todos os dias. Que você consiga ser cada dia mais feliz, realizar seus sonhos e encontrar motivos para sorrir até nos dias mais difisio. Nunca deixe de ser você!"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "ah véi, me emocionei aqui real, eu amo vc marquinhos"
      }
    ],
    "title": "O Mundo é nosso",
    "artist": "Djonga, Coyote Beatz, BK",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "18": {
    "paragraphs": [
      "Algumas curiosidades sobre a Itália que talvez façam você querer conhecer esse lugar ainda mais:",
      "- A Itália tem uma cidade chamada Veneza, onde as pessoas podem passear de gôndola pelos canais em vez de andar pelas ruas.",
      "- Foi em Nápoles que surgiu a famosa pizza napolitana, considerada uma das mais tradicionais do mundo.",
      "- Roma abriga o Coliseu, uma construção com quase 2 mil anos de história!",
      "- A Itália é o país com mais patrimônios mundiais da UNESCO.",
      "- Em Florença, você pode encontrar obras de grandes artistas como Michelangelo e Leonardo da Vinci.",
      "- E claro, não podemos esquecer das massas, dos gelatos e de todas aquelas comidas deliciosas!",
      "Agora imagina você caminhando pelas ruas italianas, tirando fotos de cada cantinho, experimentando comidas diferentes e conhecendo lugares que antes só via pela internet.",
      "Então, mais um motivo para continuar vivendo: um dia realizar esse sonho, colocar os pés na Itália e poder dizer que finalmente conheceu um dos lugares que tanto queria visitar.",
      "E espero que, quando esse dia chegar, você possa olhar para trás e sentir orgulho de não ter desistido dos seus sonhos. Que a Itália seja apenas uma das muitas viagens incríveis que ainda vai fazer!"
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "19": {
    "paragraphs": [
      "Mesmo já sendo de noite, quero começar o dia de hoje com uma mensagem sobre uma coisa que acho muito importante: aproveitar os momentos bobos da vida.",
      "Jogar aqueles jogos aleatórios do Roblox, que na maioria das vezes nem são tão bons assim KKKKKK, ter conversas que não têm nada a ver com nada, ficar rindo, mandando vídeos um para o outro e conversando com o grupo inteiro. Até mesmo reunir todo mundo em call, sair é tomar um açaí ou simplesmente ficar jogando conversa fora.",
      "Acho que são justamente esses momentos que fortalecem nossas amizades e criam lembranças que levamos com a gente. Às vezes, a gente nem percebe o quanto esses pequenos momentos são especiais, mas talvez, lá na frente, sejam justamente eles que vão fazer mais falta.",
      "Por isso, espero que a gente ainda tenha muitos momentos assim: muitas call, jogos aleatórios, vídeos sem sentido, conversas intermináveis e rolês com todo mundo.",
      "E, além de tudo isso, quero dizer que é muito bom ter sua amizade. Espero que o nosso grupo Liga da Justiça, vulgo Littles Monkeys seja para sempre e que a gente continue aproveitando cada momento juntos, por muitos e muitos anos.",
      "Boa noite, Bia! Dorme bem. Até depois!",
      "Aviso: você dormiu jogando ‍️"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "isso aí é fake News"
      },
      {
        "who": "Bia",
        "text": "pq eu n lembro"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "20": {
    "paragraphs": [
      "Deixa eu pensar um pouco Um motivo...",
      "Para conhecer todas as versões de você que ainda estão por vir. Para descobrir novos gostos, mudar de opinião, aprender coisas diferentes, superar desafios e perceber o quanto você ainda pode crescer Talvez hoje você ainda não consiga imaginar onde vai estar daqui a alguns anos, quais sonhos já terá realizado ou quais caminhos terá escolhido. Mas espero que você tenha a oportunidade de viver tudo isso e olhar para trás com orgulho da pessoa que se tornou.",
      "Não tenha pressa para descobrir tudo. Você ainda tem muita vida pela frente, Bia. Aproveite cada fase, até aquelas em que estiver tentando entender o que fazer. O mais importante é não deixar de acreditar em si mesma."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "🖼️ figurinha",
        "fig": "assets/figurinhas/dia20.png",
        "link": "https://media1.giphy.com/media/v1.Y2lkPTI2MmQ0YzRlMHM5Y2o5Z2ZzN3Nybm91d3AweGU3eWwxY3ZsOXgxcGVvMHJuNDh6dSZlcD12MV9naWZzX2dpZklkJmN0PXM/cqLLVhiJc7t4ZZijyS/200.webp"
      },
      {
        "who": "Bia",
        "text": "ounnnnn"
      },
      {
        "who": "Bia",
        "text": "que bonitinho"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "21": {
    "paragraphs": [
      "Lembra que eu falei que ia conseguir aquele gloss para você? Então... FINALMENTE CONSEGUI!.",
      "Tem uma frase que eu sempre digo para mim mesmo: “Se eu quero realmente uma coisa de coração, eu consigo.” E hoje eu deixo essa mensagem para você também: se existe algo que você deseja de verdade, nunca desista. Eu sei que você é capaz de conquistar aquilo que quer, mesmo que o caminho seja difícil ou demore mais do que imaginava.",
      "E lembre-se de que você pode contar comigo para qualquer ajuda. Se eu puder fazer alguma coisa para te ver realizando seus sonhos, pode ter certeza de que vou tentar.",
      "Agora, falando nisso... sai aqui para fora para pegar seu brinde! KKKKKKK.",
      "Eu sei que você já tem esse gloss, mas esse aqui também é seu. Fiz questão de conseguir porque você merece!"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "eu simplesmente AMEI"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "22": {
    "paragraphs": [
      "Quero que você saiba que não precisa estar bem todos os dias.",
      "Por mais que eu goste de ver você sorrindo, quero que saiba que não precisa esconder quando estiver triste, guardar tudo para si ou fingir que está tudo bem só para não preocupar ninguém Você também tem o direito de ficar cansada, de não saber o que fazer e de precisar de um tempo para si mesma.",
      "E quando esses dias chegarem, espero que você se lembre de que não precisa enfrentar tudo sozinha. Você pode conversar comigo, desabafar ou simplesmente ficar em silêncio. Não precisa ter sempre algo para dizer.",
      "Gosto de ver você feliz, mas também quero que saiba que pode contar comigo nos dias em que o sorriso não aparecer."
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "me senti acolhida"
      },
      {
        "who": "Bia",
        "text": "vc e o Victor tão me fazendo chorar hj"
      },
      {
        "who": "Bia",
        "text": "vcs combinaram né"
      },
      {
        "who": "Bia",
        "text": "🖼️ figurinha",
        "fig": "assets/figurinhas/dia22.png",
        "link": "https://scontent-gru1-2.cdninstagram.com/v/t51.82787-15/623740873_17997550886855405_4466020747165732392_n.png?_nc_cat=105&_nc_map=urlgen_bucketless&ig_cache_key=MzgxOTY2OTk2MjUzMzcwMzI0NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uQ1VTVE9NX1NUSUNLRVIuQzMifQ%3D%3D&_nc_ohc=Y0tpDkEyn3QQ7kNvwEWtxGK&_nc_oc=AdoqJIEHR8xMbzP4YmfCvkAKQIAWu6YzvobZsebO9P_TlirLzReugX0U4uvrwnKV6eHKaWSKXLawlKdiE50QZpog&_nc_zt=23&_nc_ht=scontent-gru1-2.cdninstagram.com&_nc_gid=vTbWDk53ZV7zV_EwhVFveg&_nc_ss=7b7a8&_nc_ct=FQQlABUKLDwVChUCAAAA&oh=00_AQaAi3yCQ2oDHJdbBbaFgHn4YoJErbWPnXb1Ja9wC5RDlA&oe=6B38B429"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "23": {
    "paragraphs": [
      "Para conhecer histórias incríveis através dos doramas!",
      "Olha só, Bia, quem diria que suas indicações iam me fazer entrar nesse mundo dos doramas. Você me recomendou alguns para assistir e, até agora, já consegui terminar um e comecei outro.",
      "Inclusive, terminei Pretendente Surpresa e achei muito bom! Agora tenho uma lista enorme de doramas que você me indicou e ainda quero assistir. Pelo visto, vou ter entretenimento para bastante tempo.",
      "Mas, falando sério, obrigado pelas indicações. É muito bom ter essas pequenas coisas para fazer, conhecer histórias diferentes, dar risada, se emocionar e até esquecer um pouquinho dos problemas do dia a dia. Às vezes, tudo o que a gente precisa é encontrar uma boa história para acompanhar.",
      "E agora fica uma pergunta muito importante: já imaginou se existisse um dorama contando a sua história? Mas não qualquer dorama... um dorama seu com o Jungkook como protagonista!",
      "Tenho certeza de que seria o seu favorito!"
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "24": {
    "paragraphs": [
      "Hoje resolvi separar algumas curiosidades sobre coisas que você gosta. Afinal, sempre tem alguma coisa interessante que a gente ainda não sabe sobre aquilo que ama!",
      "Hello Kitty: Sabia que a Hello Kitty tem nome completo? Ela se chama Kitty White e, apesar de muita gente pensar que é uma gatinha, a Sanrio a apresenta como uma menina! Ela também nasceu em Londres, na Inglaterra.",
      "BTS: O nome BTS vem de Bangtan Sonyeondan, uma expressão coreana que pode ser traduzida como \"escoteiros à prova de balas\". O nome representa a ideia de enfrentar preconceitos e dificuldades.",
      "Morangos: Apesar de parecerem frutas comuns, os morangos não são considerados frutos verdadeiros do ponto de vista botânico. E aquelas sementinhas que ficam na parte de fora são, na verdade, os verdadeiros frutos!",
      "Itália: Veneza, uma das cidades que você ainda quer conhecer, foi construída sobre 118 pequenas ilhas. Imagina poder passear por lá, conhecer cada cantinho e tirar várias fotos!",
      "Separei essas informações porque sei que são algumas das coisas que você gosta. Acho muito legal conhecer um pouquinho mais sobre aquilo que faz os olhos de alguém brilharem. E espero que você nunca perca essa vontade de descobrir coisas novas!"
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "25": {
    "paragraphs": [
      "hoje quero falar um pouquinho sobre cores. você sabe que o roxo é sua cor favorita, né? e, falando em roxo, uma das primeiras coisas que me veio à cabeça foi a aurora boreal. imagina só que incrível seria poder ver uma pessoalmente, aquelas luzes no céu, com vários tons de roxo, verde e azul. acho que seria uma experiência muito da hora de viver. quem sabe um dia, né?",
      "mas voltando às cores, dizem que o roxo está relacionado à criatividade, sensibilidade, força e tranquilidade. e, de certa forma, acho que combina com você. mas sabe uma coisa? quando penso em você, também consigo enxergar muito o amarelo. uma cor que representa alegria, espontaneidade, energia e otimismo. talvez porque seja assim que eu te vejo, uma menina sorridente, cheia de personalidade e com um jeitinho muito próprio de enxergar a vida.",
      "mas, se eu pudesse te dar um motivo para viver hoje, seria este: continue sendo você mesma!",
      "aprenda a apreciar sua própria companhia, sua risada, seu jeito de falar, suas manias e até aquelas pequenas coisas que talvez você nem perceba que fazem parte de quem você é aprecie suas próprias conquistas, as cartas que escreve para si mesma, seus glosses, suas maquiagens, seus sonhos e tudo aquilo que faz você se sentir bem. aproveite também os pequenos momentos: assistir a um vídeo aleatório, comer um copo da felicidade, saborear um sushi ou aquele chocolate com amendoim que você tanto gosta.",
      "não espere que outra pessoa precise te lembrar do quanto você é especial. aprenda a enxergar isso em você mesma. aproveite os momentos em que estiver sozinha, dê risada das suas próprias bobagens e tenha orgulho da pessoa que está se tornando.",
      "porque as pessoas que gostam de você gostam justamente de quem você é. e eu espero que você também aprenda a gostar cada vez mais dessa pessoa.",
      "nunca sinta que precisa mudar sua essência para merecer carinho, amizade ou amor. continue sendo essa mistura de roxo e amarelo que só você consegue ser.",
      "e nunca se esqueça de que o mundo é muito mais bonito com você sendo exatamente quem é."
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "26": {
    "paragraphs": [
      "Final de ano é sempre uma maravilha, né? Afinal, é uma época em que a gente acaba ganhando presentes, recebendo surpresas e sendo lembrado pelas pessoas que gostam da gente E eu acho que esse é um ótimo motivo para continuar vivendo: ganhar presentes!.",
      "Desde os mais simples até os mais elaborados, uma lembrancinha, uma surpresa inesperada, um amigo secreto, um amigo chocolate... nunca sabemos o que pode aparecer por aí E olha que, mesmo em praticamente um mês que nos conhecemos, acho que já te dei uns e presentes. Pelo visto, essa tradição já começou!",
      "Mas sabe de uma coisa? Tenho certeza de que seu ano de 2027 vai ser repleto de presentes. E isso eu posso garantir! Presente é o que não vai faltar por aí.",
      "Então, que venham muitas surpresas, lembranças especiais e motivos para abrir aquele sorriso quando receber alguma coisa inesperada.",
      "Afinal, quem não gosta de ganhar um presentinho, né, Bia? Kkkkkkkk"
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "27": {
    "paragraphs": [
      "Por mais que eu não goste, odeie, deteste, queira passar longe e não queira nem pensar sobre isso, hoje eu vou falar do Corinthians. Sim, Bia, infelizmente chegou esse dia.",
      "Afinal, é um time que você gosta, então não poderia deixar de mencionar ele por aqui.",
      "Eu tenho até dó do seu futuro filho, que provavelmente vai nascer corintiano. Espero, de coração, que ele goste do Flamengo e siga o caminho certo!",
      "Mas, brincadeiras à parte, tenho certeza de que essa criança vai ter muito amor na vida. E, por mais que sejamos rivais, quando eu olhar para esse pequeno corintiano, vou dizer \"titio o ama titio cuida\"",
      "Porque, independentemente do time que ele escolher torcer, quero estar presente, acompanhar seu crescimento e ver ele feliz.",
      "Só espero que, pelo menos uma vez na vida, ele vista a camisa do Flamengo para deixar o eu orgulhoso E esse é mais um motivo para viver: ter uma família cheia de amor, histórias e até algumas rivalidades futebolísticas pelo caminho. ❤️"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "HAHHAJAHAJA VANHEI"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "28": {
    "paragraphs": [
      "Primeiramente... DINGO BELL! FELIZ NATAL, BIA!. ❤️ Espero que você possa aproveitar esse dia tão maravilhoso, que celebra o nascimento de Jesus. Aproveite o tempo com sua família, seus amigos e todas as pessoas que você ama e que também amam você. Esteja perto de quem realmente importa e de quem faz bem para sua vida.",
      "Afinal, essa é a magia do Natal: a união, o carinho, a gratidão e a oportunidade de compartilhar momentos especiais com as pessoas que fazem parte da nossa história.",
      "Por hoje, deixe os problemas um pouquinho de lado. Viva bastante, dê risada, aproveite cada momento e faça desse dia uma lembrança bonita para guardar.",
      "E, pensando bem, cheguei a uma conclusão: eu sou seu presente deste ano, então não preciso me preocupar em dar mais nada hoje!",
      "Feliz Natal, Bianca! Que Jesus abençoe você e toda a sua família. Fique com Deus!"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "não quero esse presente"
      },
      {
        "who": "Bia",
        "text": "🖼️ figurinha",
        "fig": "assets/figurinhas/dia28.png",
        "link": "https://scontent-gru1-1.cdninstagram.com/v/t51.82787-15/811616500_18046358849812010_2176528308621269360_n.png?_nc_cat=100&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4NjQxNjMwNTg2OTg3NzA1NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uQ1VTVE9NX1NUSUNLRVIuQzMifQ%3D%3D&_nc_ohc=0Xbr--3hfVMQ7kNvwEmFNqd&_nc_oc=AdrNYa4crdtXOXy6jieu9whfTTiptZCpO7iUapeSwgXrsx5lp_iPG9JK4C1bdTyu1RRL7tkqjBX67sg9nPZFfbO_&_nc_zt=23&_nc_ht=scontent-gru1-1.cdninstagram.com&_nc_gid=Hkjp44VxXwQo65HLqN7HCA&_nc_ss=7b7a8&_nc_ct=FQQlABUKLDwVChUCAAAA&oh=00_AQZcieahP8IeV9zmSh69BVeEybumr3oM3C_rmUO7U9qeCw&oe=6B390649"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "29": {
    "paragraphs": [
      "Para fazer coisas pela primeira vez!",
      "Ainda existem tantas experiências que você nunca viveu, lugares onde nunca esteve, comidas que nunca experimentou e histórias que ainda não teve a oportunidade de contar.",
      "Talvez você ainda não tenha feito aquela viagem que tanto deseja, conhecido aquele lugar que sempre aparece nos seus vídeos ou experimentado alguma coisa que tem curiosidade há muito tempo.",
      "Mas pensa em quantas primeiras vezes ainda estão esperando por você! A primeira viagem para outro país, o primeiro show inesquecível, uma amizade inesperada, uma conquista que parecia distante ou até uma experiência simples que acaba se tornando uma das suas lembranças favoritas.",
      "Não tenha medo de experimentar coisas novas, de mudar os planos ou de descobrir que gosta de algo que nunca imaginou.",
      "Afinal, ainda existem muitas primeiras vezes esperando por você. E eu espero que você tenha a oportunidade de viver cada uma delas!"
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "30": {
    "paragraphs": [
      "Hoje eu estava escutando uma música chamada O Sol e a Lua, do Kamaitachi, e acabei lembrando de você. Tem um trecho que diz: \"que mostre você mesmo, quero ver como tu és. Pecado seria se tu se escondesse para o mundo\".",
      "Fiquei pensando um pouco sobre isso, principalmente porque algumas vezes você já comentou que tinha vontade de sumir e conversar apenas com quem realmente importa.",
      "E sabe uma coisa? Eu gosto muito desse seu jeito espontâneo. Gosto de ver você gravando stories, mostrando as coisas que acontecem no seu dia, compartilhando suas opiniões, suas brincadeiras e simplesmente sendo você mesma. Acho que isso faz parte da sua personalidade e é uma das coisas legais em você.",
      "Mas também entendo que nem sempre as pessoas vão gostar de tudo aquilo que você faz. Às vezes aparecem comentários desnecessários, opiniões que não acrescentam em nada e pessoas que acabam trazendo uma negatividade que você nem precisava receber.",
      "E foi aí que lembrei de outra música, Lugar Distante, do Matuê. Tem uma frase que gosto bastante: \"me desliguei pra ir pra um lugar distante, longe dessa negatividade que expande\".",
      "Acho que é justamente isso que quero te dizer: você não precisa desaparecer do mundo, deixar de compartilhar suas coisas ou esconder sua personalidade. Talvez o que você precise seja apenas aprender a se desligar daquilo que não te faz bem.",
      "Se alguém não gosta do que você publica, tudo bem. Se alguém não quer mais sua amizade, por mais triste que seja, não precisa ficar correndo atrás de quem não faz questão de estar ao seu lado. Existem pessoas que chegam, outras que vão embora, e nem todas precisam permanecer na nossa vida.",
      "Não permita que comentários de pessoas que não conhecem sua história façam você questionar quem é. Bloqueie o que te incomoda, afaste aquilo que te faz mal e continue vivendo sua vida.",
      "Não se esconda para que os outros se sintam confortáveis com você.",
      "Continue mostrando suas conquistas, suas alegrias, suas brincadeiras e até aqueles momentos aleatórios que você gosta de compartilhar.",
      "Afinal, o mundo merece conhecer essa Bianca Yasmin do Santos Diniz espontânea, sorridente e cheia de personalidade. E espero que você nunca perca essa vontade de ser você mesma.",
      "Resumindo: não precisa sumir para encontrar paz, às vezes basta aprender do que se desligar"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "comecei rindo e terminei chorando"
      },
      {
        "who": "Bia",
        "text": "tadinho kkk"
      },
      {
        "who": "Bia",
        "text": "eu achei td vei"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "31": {
    "paragraphs": [
      "31 dias! Um mês inteiro de mensagens, uma por dia. E hoje quero falar um pouquinho sobre seu estilo musical principal: a MPB (Música Popular Brasileira).",
      "Acho muito interessante como a MPB consegue reunir tantos estilos, ritmos e sentimentos diferentes. É um gênero que mistura influências de vários cantos do Brasil e que tem músicas capazes de marcar gerações.",
      "E, falando nisso, separei alguns artistas que você gosta para trazer algumas curiosidades!",
      "Jorge Vercillo: além de cantor e compositor, ele é conhecido por suas letras românticas e poéticas, que falam bastante sobre sentimentos e relacionamentos.",
      "Jorge Ben Jor: é um dos grandes nomes da música brasileira e ficou conhecido por misturar samba com elementos do rock, criando uma sonoridade muito própria.",
      "Marisa Monte: além de cantora, também é compositora e produtora musical. Sua carreira passeia por diferentes estilos, como MPB, samba e pop.",
      "Kid Abelha: a banda surgiu no Rio de Janeiro, nos anos 1980, e marcou uma geração com músicas que continuam sendo lembradas até hoje.",
      "Djavan: é conhecido por sua voz e por suas composições cheias de poesia, além de misturar MPB com elementos de jazz, samba e outros ritmos.",
      "E olha que interessante: mesmo sendo artistas com estilos e trajetórias diferentes, todos fazem parte da riqueza da música brasileira.",
      "Acho muito legal conhecer um pouco mais sobre aquilo que você gosta de ouvir. Afinal, a música também conta um pouquinho sobre as pessoas, suas histórias e seus sentimentos.",
      "Espero que você continue descobrindo músicas novas \"como as do Alee\", conhecendo artistas e tendo aquela sensação boa de encontrar uma canção que parece ter sido feita especialmente para você.",
      "E que ainda venham muitas playlists, recomendações e conversas sobre música!"
    ],
    "comments": [
      {
        "who": "Bia",
        "text": "EU AMEI"
      },
      {
        "who": "Bia",
        "text": "tanto o de hj"
      }
    ],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  },
  "32": {
    "paragraphs": [
      "Hoje quero falar sobre um artista que você gosta bastante: Frank Ocean. E, olha só, parece que depois de tanto tempo, finalmente tivemos uma novidade! Depois de anos sem lançar uma música inédita oficialmente, ele apareceu novamente com uma música nova. Confesso que acho muito interessante como um artista consegue ficar tanto tempo longe dos lançamentos e, mesmo assim, continuar tão presente na memória de quem acompanha seu trabalho.",
      "E acho que uma das coisas mais especiais no Frank Ocean é a maneira como ele transforma sentimentos em música. Não é simplesmente sobre ouvir uma melodia bonita, mas sobre encontrar alguma coisa ali que faça você parar por alguns minutos e pensar na vida, nas pessoas, nas lembranças e em tudo aquilo que já viveu.",
      "Uma das músicas que mais representam isso, na minha opinião, é Ivy. Ela tem uma maneira muito particular de transmitir aquela sensação de saudade, de olhar para o passado e lembrar de algo que foi importante, mesmo sabendo que algumas coisas não podem voltar a ser como eram antes. É uma daquelas músicas que parecem carregar uma história inteira dentro dela.",
      "E também tem Pink + White, que traz uma atmosfera completamente especial. É uma música que me faz pensar sobre a beleza dos momentos que vivemos, sobre como tudo pode mudar com o tempo e sobre a importância de aproveitar aquilo que temos enquanto está acontecendo. A combinação da melodia com a voz dele cria uma sensação muito bonita, quase como uma lembrança que a gente gostaria de guardar para sempre.",
      "Talvez seja por isso que a volta dele seja tão interessante. Não é apenas sobre uma música nova, mas sobre reencontrar uma voz que marcou tantas pessoas e que, mesmo depois de tanto tempo, ainda consegue despertar sentimentos.",
      "E sabe, Bia? Acho que a música tem muito disso. Algumas canções chegam em momentos específicos da nossa vida e acabam ficando guardadas com a gente. Às vezes, basta ouvir os primeiros segundos para lembrar de uma conversa, de uma pessoa, de uma fase ou até de uma versão antiga de nós mesmos.",
      "Espero que você continue tendo esses momentos, descobrindo músicas que te façam sentir alguma coisa especial e criando lembranças que, no futuro, possam voltar à sua cabeça através de uma simples músicas. \"simples não talvez ele seja um gênio incompreendível\"",
      "E quem sabe ainda não teremos muitas novidades do Frank Ocean pela frente, né? Depois de tanta espera, acho que os fãs merecem um pouquinho mais! Kkkk Continue ouvindo suas músicas, Bia. Que nunca faltem canções bonitas para acompanhar suas histórias."
    ],
    "comments": [],
    "title": "Música do dia",
    "artist": "Em breve",
    "audio": "",
    "heading": "💜 100 motivos pra viver Bianca"
  }
};
