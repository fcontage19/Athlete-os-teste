(function (globalScope) {
  "use strict";

  const HEATMAP_CONFIG = {
    maxWeeklyVolume: 10,  // >= 10 estímulos/semana = vermelho máximo ("Alto volume")
    primaryWeight: 1,     // peso de musculo_principal
    secondaryWeight: 0.5, // 0.5 com sinergistas | 0 para contar só músculo principal
    countMode: "exercicio", // "exercicio" (1 por execução) ou "series" (soma das séries feitas)
    storageKeys: {
      entries: "athlete_os_2027_entries_v3",
      templates: "athlete_os_2027_templates_v3",
      sandbox: "athlete_os_mapa_sandbox_v2",
    },
  };

  const MUSCLE_LABELS = {
  "trapezio-superior": "Trapézio superior",
  "trapezio-medio": "Trapézio médio",
  "trapezio-inferior": "Trapézio inferior",
  "romboides": "Romboides",
  "deltoide-anterior": "Deltóide anterior",
  "deltoide-lateral": "Deltóide lateral",
  "deltoide-posterior": "Deltóide posterior",
  "manguito-infraespinhal": "Manguito / Infraespinhal",
  "redondo-maior": "Redondo maior",
  "latissimo-dorso": "Latíssimo do dorso",
  "eretores-espinha": "Eretores da espinha / Lombar",
  "peitoral-clavicular": "Peitoral maior (feixe clavicular)",
  "peitoral-medio": "Peitoral maior (feixe médio)",
  "peitoral-inferior": "Peitoral maior (feixe inferior)",
  "serratil-anterior": "Serrátil anterior",
  "biceps-longa": "Bíceps braquial (cabeça longa)",
  "biceps-curta": "Bíceps braquial (cabeça curta)",
  "braquial": "Braquial",
  "braquiorradial": "Braquiorradial",
  "antebraco-anterior": "Antebraço (flexores)",
  "antebraco-posterior": "Antebraço (extensores)",
  "triceps-cabeca-longa": "Tríceps (cabeça longa)",
  "triceps-cabeca-lateral": "Tríceps (cabeça lateral)",
  "triceps-cabeca-medial": "Tríceps (cabeça medial)",
  "reto-abdominal-superior": "Reto abdominal (superior)",
  "reto-abdominal-inferior": "Reto abdominal (inferior)",
  "obliquo-externo": "Oblíquos",
  "transverso-abdomen": "Transverso do abdômen",
  "iliopsoas": "Iliopsoas",
  "tensor-fascia-lata": "Tensor da fáscia lata",
  "adutores-quadril": "Adutores do quadril",
  "quadriceps-reto-femoral": "Quadríceps (reto femoral)",
  "quadriceps-vasto-lateral": "Quadríceps (vasto lateral)",
  "quadriceps-vasto-medial": "Quadríceps (vasto medial)",
  "tibial-anterior": "Tibial anterior",
  "gluteo-medio": "Glúteo médio / mínimo",
  "gluteo-maximo": "Glúteo máximo",
  "isquiotibiais-biceps-femoral": "Isquiotibiais (bíceps femoral)",
  "isquiotibiais-semitendineo": "Isquiotibiais (semitendíneo)",
  "gastrocnemio-lateral": "Gastrocnêmio (lateral)",
  "gastrocnemio-medial": "Gastrocnêmio (medial)",
  "soleo": "Sóleo"
};

  const MUSCLE_TOKEN_TO_IDS = {
  "Peitoral maior (feixe médio)": [
    "peitoral-medio"
  ],
  "Peitoral maior (feixe clavicular)": [
    "peitoral-clavicular"
  ],
  "Peitoral maior (feixe esternal inferior)": [
    "peitoral-inferior"
  ],
  "Peitoral maior": [
    "peitoral-clavicular",
    "peitoral-medio",
    "peitoral-inferior"
  ],
  "Peitoral superior": [
    "peitoral-clavicular"
  ],
  "Peitoral inferior": [
    "peitoral-inferior"
  ],
  "Latíssimo do dorso": [
    "latissimo-dorso"
  ],
  "Romboides": [
    "romboides"
  ],
  "Trapézio superior": [
    "trapezio-superior"
  ],
  "Trapézio médio": [
    "trapezio-medio"
  ],
  "Trapézio inferior": [
    "trapezio-inferior"
  ],
  "Elevador da escápula": [
    "trapezio-superior"
  ],
  "Redondo maior": [
    "redondo-maior"
  ],
  "Supraespinhoso": [
    "manguito-infraespinhal"
  ],
  "Manguito rotador": [
    "manguito-infraespinhal"
  ],
  "Eretores da espinha": [
    "eretores-espinha"
  ],
  "Deltóide anterior": [
    "deltoide-anterior"
  ],
  "Deltóide lateral": [
    "deltoide-lateral"
  ],
  "Deltóide posterior": [
    "deltoide-posterior"
  ],
  "Deltóides": [
    "deltoide-anterior",
    "deltoide-lateral",
    "deltoide-posterior"
  ],
  "Bíceps braquial": [
    "biceps-longa",
    "biceps-curta"
  ],
  "Bíceps braquial (cabeça curta)": [
    "biceps-curta"
  ],
  "Braquial": [
    "braquial"
  ],
  "Braquiorradial": [
    "braquiorradial"
  ],
  "Antebraços": [
    "braquiorradial",
    "antebraco-anterior",
    "antebraco-posterior"
  ],
  "Tríceps braquial": [
    "triceps-cabeca-longa",
    "triceps-cabeca-lateral",
    "triceps-cabeca-medial"
  ],
  "Tríceps braquial (cabeça lateral)": [
    "triceps-cabeca-lateral"
  ],
  "Tríceps braquial (cabeça longa)": [
    "triceps-cabeca-longa"
  ],
  "Tríceps (cabeça longa)": [
    "triceps-cabeca-longa"
  ],
  "Tríceps (cabeça lateral e medial)": [
    "triceps-cabeca-lateral",
    "triceps-cabeca-medial"
  ],
  "Tríceps (cabeça longa e medial)": [
    "triceps-cabeca-longa",
    "triceps-cabeca-medial"
  ],
  "Quadríceps femoral": [
    "quadriceps-reto-femoral",
    "quadriceps-vasto-lateral",
    "quadriceps-vasto-medial"
  ],
  "Quadríceps": [
    "quadriceps-reto-femoral",
    "quadriceps-vasto-lateral",
    "quadriceps-vasto-medial"
  ],
  "Reto femoral": [
    "quadriceps-reto-femoral"
  ],
  "Adutores do quadril": [
    "adutores-quadril"
  ],
  "Adutores": [
    "adutores-quadril"
  ],
  "Grácil": [
    "adutores-quadril"
  ],
  "Pectíneo": [
    "adutores-quadril"
  ],
  "Iliopsoas": [
    "iliopsoas"
  ],
  "Tensor da fáscia lata": [
    "tensor-fascia-lata"
  ],
  "Glúteo máximo": [
    "gluteo-maximo"
  ],
  "Glúteo médio": [
    "gluteo-medio"
  ],
  "Glúteo mínimo": [
    "gluteo-medio"
  ],
  "Isquiotibiais": [
    "isquiotibiais-biceps-femoral",
    "isquiotibiais-semitendineo"
  ],
  "Gastrocnêmio": [
    "gastrocnemio-lateral",
    "gastrocnemio-medial"
  ],
  "Gastrocnêmio (panturrilha)": [
    "gastrocnemio-lateral",
    "gastrocnemio-medial"
  ],
  "Sóleo": [
    "soleo"
  ],
  "Reto abdominal": [
    "reto-abdominal-superior",
    "reto-abdominal-inferior"
  ],
  "Reto abdominal (porção inferior)": [
    "reto-abdominal-inferior"
  ],
  "Oblíquos externo e interno": [
    "obliquo-externo"
  ],
  "Oblíquos": [
    "obliquo-externo"
  ],
  "Transverso do abdômen": [
    "transverso-abdomen"
  ],
  "Core": [
    "reto-abdominal-superior",
    "reto-abdominal-inferior",
    "obliquo-externo",
    "transverso-abdomen",
    "eretores-espinha"
  ],
  "Nenhum (isolamento)": []
};

  const EXERCISE_ALIASES = {
  "supino reto": 1,
  "supino reto barra": 1,
  "supino reto maquina": 1,
  "supino reto halteres": 1,
  "supino inclinado": 2,
  "supino inclinado barra": 2,
  "supino inclinado halter": 2,
  "supino declinado": 3,
  "crossover": 4,
  "crucifixo polia": 4,
  "peck deck": 5,
  "pec deck": 5,
  "voador": 5,
  "voador peitoral": 5,
  "crucifixo maquina": 5,
  "flexao": 6,
  "flexao de braco": 6,
  "flexao de bracos": 6,
  "puxada alta": 7,
  "puxada frontal": 7,
  "puxada": 7,
  "lat pulldown": 7,
  "barra fixa": 8,
  "pull up": 8,
  "pullup": 8,
  "remada": 11,
  "remada baixa": 11,
  "remada triangulo": 11,
  "remada cabo": 11,
  "remada maquina": 11,
  "remada articulada": 11,
  "remada curvada": 9,
  "remada unilateral": 10,
  "serrote": 10,
  "pulldown": 12,
  "pulldown polia alta": 12,
  "pulldown bracos estendidos": 12,
  "desenvolvimento": 13,
  "desenvolvimento ombro": 13,
  "desenvolvimento de ombro": 13,
  "desenvolvimento halteres": 13,
  "desenvolvimento maquina": 13,
  "desenvolvimento militar": 14,
  "elevacao lateral": 15,
  "elev lateral": 15,
  "elevacao frontal": 16,
  "crucifixo inverso": 17,
  "voador inverso": 17,
  "peck deck inverso": 17,
  "face pull": 18,
  "encolhimento": 19,
  "rosca direta": 20,
  "biceps barra w": 20,
  "rosca barra w": 20,
  "biceps barra": 20,
  "rosca barra": 20,
  "rosca alternada": 21,
  "rosca martelo": 22,
  "biceps scott": 23,
  "rosca scott": 23,
  "scott": 23,
  "triceps barra v": 24,
  "triceps barra v polia": 24,
  "triceps polia": 24,
  "triceps pulley": 24,
  "triceps corda": 24,
  "triceps testa": 25,
  "triceps frances": 26,
  "triceps frances unilateral": 26,
  "mergulho": 27,
  "paralelas": 27,
  "agachamento livre": 28,
  "agachamento barra": 28,
  "agachamento": 28,
  "leg press": 29,
  "leg press 45": 29,
  "leg 45": 29,
  "leg press 90": 46,
  "leg press 90 unilateral": 46,
  "leg 90": 46,
  "leg 90 unilateral": 46,
  "agachamento hack": 45,
  "hack": 45,
  "hack squat": 45,
  "cadeira extensora": 30,
  "extensora": 30,
  "afundo": 31,
  "passada": 31,
  "agachamento bulgaro": 32,
  "bulgaro": 32,
  "stiff": 33,
  "levantamento terra stiff": 33,
  "terra stiff": 33,
  "mesa flexora": 34,
  "cadeira flexora": 35,
  "flexora": 35,
  "elevacao pelvica": 36,
  "hip thrust": 36,
  "cadeira abdutora": 37,
  "abdutora": 37,
  "cadeira adutora": 38,
  "adutora": 38,
  "panturrilha em pe": 39,
  "panturrilha pe": 39,
  "panturrilha maquina": 39,
  "gemeos em pe": 39,
  "panturrilha sentado": 40,
  "gemeos sentado": 40,
  "abdominal supra": 41,
  "abdominal solo": 41,
  "abdominal infra": 42,
  "elevacao de pernas": 42,
  "prancha": 43,
  "prancha isometrica": 43,
  "woodchopper": 44,
  "abdominal obliquo": 44,
  "abdominal na polia": 47,
  "abdominal polia": 47,
  "abdominal em pe na polia": 47,
  "standing cable crunch": 47,
  "cable crunch": 47,
  "crunch polia": 47,
  "dragon flag": 48
};

  // 44 exercícios originais do CSV + 4 extras (Hack, Leg 90º unilateral, Abdominal na Polia, Dragon Flag)
  const EXERCICIOS_MAPA = [
  {
    "id": 1,
    "nome": "Supino Reto com Barra",
    "grupo": "Peito",
    "principais": [
      "Peitoral maior (feixe médio)"
    ],
    "secundarios": [
      "Tríceps braquial",
      "Deltóide anterior"
    ],
    "equipamento": "Barra / Banco reto",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 2,
    "nome": "Supino Inclinado com Halteres",
    "grupo": "Peito",
    "principais": [
      "Peitoral maior (feixe clavicular)"
    ],
    "secundarios": [
      "Deltóide anterior",
      "Tríceps braquial"
    ],
    "equipamento": "Halteres / Banco inclinado",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 3,
    "nome": "Supino Declinado com Barra",
    "grupo": "Peito",
    "principais": [
      "Peitoral maior (feixe esternal inferior)"
    ],
    "secundarios": [
      "Tríceps braquial",
      "Deltóide anterior"
    ],
    "equipamento": "Barra / Banco declinado",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 4,
    "nome": "Crucifixo na Polia (Crossover)",
    "grupo": "Peito",
    "principais": [
      "Peitoral maior"
    ],
    "secundarios": [
      "Deltóide anterior",
      "Bíceps braquial"
    ],
    "equipamento": "Polia / Cabo",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 5,
    "nome": "Voador / Peck Deck",
    "grupo": "Peito",
    "principais": [
      "Peitoral maior"
    ],
    "secundarios": [
      "Deltóide anterior"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 6,
    "nome": "Flexão de Braços",
    "grupo": "Peito",
    "principais": [
      "Peitoral maior"
    ],
    "secundarios": [
      "Tríceps braquial",
      "Deltóide anterior",
      "Core"
    ],
    "equipamento": "Peso corporal",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 7,
    "nome": "Puxada Frontal (Lat Pulldown)",
    "grupo": "Costas",
    "principais": [
      "Latíssimo do dorso"
    ],
    "secundarios": [
      "Bíceps braquial",
      "Redondo maior",
      "Romboides",
      "Trapézio inferior"
    ],
    "equipamento": "Polia / Cabo",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 8,
    "nome": "Barra Fixa (Pull-up)",
    "grupo": "Costas",
    "principais": [
      "Latíssimo do dorso"
    ],
    "secundarios": [
      "Bíceps braquial",
      "Redondo maior",
      "Core"
    ],
    "equipamento": "Peso corporal / Barra fixa",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 9,
    "nome": "Remada Curvada com Barra",
    "grupo": "Costas",
    "principais": [
      "Latíssimo do dorso",
      "Romboides"
    ],
    "secundarios": [
      "Trapézio médio",
      "Bíceps braquial",
      "Eretores da espinha"
    ],
    "equipamento": "Barra",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 10,
    "nome": "Remada Unilateral com Halter (Serrote)",
    "grupo": "Costas",
    "principais": [
      "Latíssimo do dorso"
    ],
    "secundarios": [
      "Romboides",
      "Bíceps braquial",
      "Trapézio médio"
    ],
    "equipamento": "Halteres / Banco",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 11,
    "nome": "Remada Baixa no Cabo (Triângulo)",
    "grupo": "Costas",
    "principais": [
      "Latíssimo do dorso",
      "Romboides"
    ],
    "secundarios": [
      "Bíceps braquial",
      "Trapézio médio",
      "Deltóide posterior"
    ],
    "equipamento": "Polia / Cabo",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 12,
    "nome": "Pulldown na Polia Alta (Braços Estendidos)",
    "grupo": "Costas",
    "principais": [
      "Latíssimo do dorso"
    ],
    "secundarios": [
      "Redondo maior",
      "Tríceps (cabeça longa)"
    ],
    "equipamento": "Polia / Cabo",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 13,
    "nome": "Desenvolvimento com Halteres",
    "grupo": "Ombros",
    "principais": [
      "Deltóide anterior"
    ],
    "secundarios": [
      "Deltóide lateral",
      "Tríceps braquial",
      "Trapézio superior"
    ],
    "equipamento": "Halteres",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 14,
    "nome": "Desenvolvimento Militar com Barra",
    "grupo": "Ombros",
    "principais": [
      "Deltóide anterior"
    ],
    "secundarios": [
      "Deltóide lateral",
      "Tríceps braquial",
      "Core"
    ],
    "equipamento": "Barra",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 15,
    "nome": "Elevação Lateral com Halteres",
    "grupo": "Ombros",
    "principais": [
      "Deltóide lateral"
    ],
    "secundarios": [
      "Trapézio superior",
      "Supraespinhoso"
    ],
    "equipamento": "Halteres",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 16,
    "nome": "Elevação Frontal com Halteres",
    "grupo": "Ombros",
    "principais": [
      "Deltóide anterior"
    ],
    "secundarios": [
      "Peitoral superior",
      "Trapézio superior"
    ],
    "equipamento": "Halteres",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 17,
    "nome": "Crucifixo Inverso na Máquina",
    "grupo": "Ombros",
    "principais": [
      "Deltóide posterior"
    ],
    "secundarios": [
      "Romboides",
      "Trapézio médio"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 18,
    "nome": "Face Pull na Polia",
    "grupo": "Ombros",
    "principais": [
      "Deltóide posterior"
    ],
    "secundarios": [
      "Trapézio médio",
      "Romboides",
      "Manguito rotador"
    ],
    "equipamento": "Polia / Corda",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 19,
    "nome": "Encolhimento com Halteres",
    "grupo": "Trapézio",
    "principais": [
      "Trapézio superior"
    ],
    "secundarios": [
      "Elevador da escápula",
      "Antebraços"
    ],
    "equipamento": "Halteres",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 20,
    "nome": "Rosca Direta com Barra",
    "grupo": "Bíceps",
    "principais": [
      "Bíceps braquial"
    ],
    "secundarios": [
      "Braquial",
      "Braquiorradial"
    ],
    "equipamento": "Barra",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 21,
    "nome": "Rosca Alternada com Halteres",
    "grupo": "Bíceps",
    "principais": [
      "Bíceps braquial"
    ],
    "secundarios": [
      "Braquial",
      "Braquiorradial"
    ],
    "equipamento": "Halteres",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 22,
    "nome": "Rosca Martelo com Halteres",
    "grupo": "Bíceps",
    "principais": [
      "Braquiorradial",
      "Braquial"
    ],
    "secundarios": [
      "Bíceps braquial"
    ],
    "equipamento": "Halteres",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 23,
    "nome": "Rosca Scott na Máquina",
    "grupo": "Bíceps",
    "principais": [
      "Bíceps braquial (cabeça curta)"
    ],
    "secundarios": [
      "Braquial"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 24,
    "nome": "Tríceps Pulley com Corda",
    "grupo": "Tríceps",
    "principais": [
      "Tríceps braquial (cabeça lateral)"
    ],
    "secundarios": [
      "Tríceps (cabeça longa e medial)"
    ],
    "equipamento": "Polia / Corda",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 25,
    "nome": "Tríceps Testa com Barra W",
    "grupo": "Tríceps",
    "principais": [
      "Tríceps braquial (cabeça longa)"
    ],
    "secundarios": [
      "Tríceps (cabeça lateral e medial)"
    ],
    "equipamento": "Barra W / Banco reto",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 26,
    "nome": "Tríceps Francês na Polia",
    "grupo": "Tríceps",
    "principais": [
      "Tríceps braquial (cabeça longa)"
    ],
    "secundarios": [
      "Tríceps (cabeça lateral e medial)"
    ],
    "equipamento": "Polia / Corda",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 27,
    "nome": "Mergulho nas Paralelas",
    "grupo": "Tríceps",
    "principais": [
      "Tríceps braquial"
    ],
    "secundarios": [
      "Peitoral inferior",
      "Deltóide anterior"
    ],
    "equipamento": "Peso corporal / Paralelas",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 28,
    "nome": "Agachamento Livre com Barra",
    "grupo": "Pernas",
    "principais": [
      "Quadríceps femoral"
    ],
    "secundarios": [
      "Glúteo máximo",
      "Isquiotibiais",
      "Adutores",
      "Core"
    ],
    "equipamento": "Barra / Rack",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 29,
    "nome": "Leg Press 45°",
    "grupo": "Pernas",
    "principais": [
      "Quadríceps femoral"
    ],
    "secundarios": [
      "Glúteo máximo",
      "Isquiotibiais"
    ],
    "equipamento": "Máquina",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 30,
    "nome": "Cadeira Extensora",
    "grupo": "Pernas",
    "principais": [
      "Quadríceps femoral"
    ],
    "secundarios": [
      "Nenhum (isolamento)"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 31,
    "nome": "Afundo / Passada com Halteres",
    "grupo": "Pernas",
    "principais": [
      "Quadríceps femoral",
      "Glúteo máximo"
    ],
    "secundarios": [
      "Isquiotibiais",
      "Adutores",
      "Core"
    ],
    "equipamento": "Halteres",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 32,
    "nome": "Agachamento Búlgaro",
    "grupo": "Pernas",
    "principais": [
      "Glúteo máximo",
      "Quadríceps femoral"
    ],
    "secundarios": [
      "Isquiotibiais",
      "Adutores",
      "Core"
    ],
    "equipamento": "Halteres / Banco",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 33,
    "nome": "Levantamento Terra Stiff",
    "grupo": "Pernas",
    "principais": [
      "Isquiotibiais"
    ],
    "secundarios": [
      "Glúteo máximo",
      "Eretores da espinha"
    ],
    "equipamento": "Barra / Halteres",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 34,
    "nome": "Mesa Flexora",
    "grupo": "Pernas",
    "principais": [
      "Isquiotibiais"
    ],
    "secundarios": [
      "Gastrocnêmio (panturrilha)"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 35,
    "nome": "Cadeira Flexora",
    "grupo": "Pernas",
    "principais": [
      "Isquiotibiais"
    ],
    "secundarios": [
      "Gastrocnêmio"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 36,
    "nome": "Elevação Pélvica (Hip Thrust)",
    "grupo": "Glúteos",
    "principais": [
      "Glúteo máximo"
    ],
    "secundarios": [
      "Isquiotibiais",
      "Quadríceps",
      "Core"
    ],
    "equipamento": "Barra / Banco",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 37,
    "nome": "Cadeira Abdutora",
    "grupo": "Glúteos",
    "principais": [
      "Glúteo médio",
      "Glúteo mínimo"
    ],
    "secundarios": [
      "Tensor da fáscia lata"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 38,
    "nome": "Cadeira Adutora",
    "grupo": "Pernas",
    "principais": [
      "Adutores do quadril"
    ],
    "secundarios": [
      "Grácil",
      "Pectíneo"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 39,
    "nome": "Panturrilha em Pé na Máquina",
    "grupo": "Panturrilha",
    "principais": [
      "Gastrocnêmio"
    ],
    "secundarios": [
      "Sóleo"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 40,
    "nome": "Panturrilha Sentado (Gêmeos)",
    "grupo": "Panturrilha",
    "principais": [
      "Sóleo"
    ],
    "secundarios": [
      "Gastrocnêmio"
    ],
    "equipamento": "Máquina",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 41,
    "nome": "Abdominal Supra no Solo",
    "grupo": "Abdômen",
    "principais": [
      "Reto abdominal"
    ],
    "secundarios": [
      "Oblíquos"
    ],
    "equipamento": "Peso corporal",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 42,
    "nome": "Abdominal Infra (Elevação de Pernas)",
    "grupo": "Abdômen",
    "principais": [
      "Reto abdominal (porção inferior)"
    ],
    "secundarios": [
      "Iliopsoas",
      "Reto femoral"
    ],
    "equipamento": "Peso corporal / Barra fixa",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 43,
    "nome": "Prancha Isométrica",
    "grupo": "Abdômen",
    "principais": [
      "Transverso do abdômen",
      "Reto abdominal"
    ],
    "secundarios": [
      "Oblíquos",
      "Eretores da espinha",
      "Deltóide anterior"
    ],
    "equipamento": "Peso corporal",
    "mecanica": "Isolado",
    "origem": "csv"
  },
  {
    "id": 44,
    "nome": "Abdominal Oblíquo na Polia (Woodchopper)",
    "grupo": "Abdômen",
    "principais": [
      "Oblíquos externo e interno"
    ],
    "secundarios": [
      "Reto abdominal",
      "Deltóides"
    ],
    "equipamento": "Polia / Cabo",
    "mecanica": "Composto",
    "origem": "csv"
  },
  {
    "id": 45,
    "nome": "Agachamento Hack",
    "grupo": "Pernas",
    "principais": [
      "Quadríceps femoral"
    ],
    "secundarios": [
      "Glúteo máximo",
      "Isquiotibiais"
    ],
    "equipamento": "Máquina",
    "mecanica": "Composto",
    "origem": "extra"
  },
  {
    "id": 46,
    "nome": "Leg Press 90° Unilateral",
    "grupo": "Pernas",
    "principais": [
      "Quadríceps femoral",
      "Glúteo máximo"
    ],
    "secundarios": [
      "Isquiotibiais",
      "Adutores"
    ],
    "equipamento": "Máquina",
    "mecanica": "Composto",
    "origem": "extra"
  },
  {
    "id": 47,
    "nome": "Abdominal na Polia",
    "grupo": "Abdômen",
    "principais": [
      "Reto abdominal"
    ],
    "secundarios": [
      "Oblíquos"
    ],
    "equipamento": "Polia / Corda",
    "mecanica": "Isolado",
    "origem": "extra"
  },
  {
    "id": 48,
    "nome": "Dragon Flag",
    "grupo": "Abdômen",
    "principais": [
      "Reto abdominal (porção inferior)",
      "Transverso do abdômen"
    ],
    "secundarios": [
      "Oblíquos",
      "Iliopsoas",
      "Latíssimo do dorso"
    ],
    "equipamento": "Banco / Peso corporal",
    "mecanica": "Composto",
    "origem": "extra"
  }
];

  const BY_ID = new Map(EXERCICIOS_MAPA.map((ex) => [ex.id, ex]));

  const DISPLAY_GROUPS = [
    { key: "Peito", label: "Peitoral" },
    { key: "Costas", label: "Costas" },
    { key: "Ombros", label: "Ombros" },
    { key: "Bíceps", label: "Bíceps" },
    { key: "Tríceps", label: "Tríceps" },
    { key: "Abdômen", label: "Abdômen" },
    { key: "Pernas", label: "Pernas" },
    { key: "Glúteos", label: "Glúteos" },
    { key: "Panturrilha", label: "Panturrilha" },
    { key: "Trapézio", label: "Trapézio" },
  ];

  // Fallback amplo caso um exercício customizado traga só o nome do grupo
  const GROUP_FALLBACK_IDS = {
    peito: ["peitoral-clavicular", "peitoral-medio", "peitoral-inferior"],
    peitoral: ["peitoral-clavicular", "peitoral-medio", "peitoral-inferior"],
    costas: ["latissimo-dorso", "romboides", "trapezio-medio"],
    dorsal: ["latissimo-dorso"],
    ombro: ["deltoide-anterior", "deltoide-lateral", "deltoide-posterior"],
    ombros: ["deltoide-anterior", "deltoide-lateral", "deltoide-posterior"],
    deltoide: ["deltoide-anterior", "deltoide-lateral", "deltoide-posterior"],
    deltoides: ["deltoide-anterior", "deltoide-lateral", "deltoide-posterior"],
    biceps: ["biceps-longa", "biceps-curta"],
    triceps: ["triceps-cabeca-longa", "triceps-cabeca-lateral", "triceps-cabeca-medial"],
    antebraco: ["braquiorradial", "antebraco-anterior", "antebraco-posterior"],
    abdomen: ["reto-abdominal-superior", "reto-abdominal-inferior"],
    abs: ["reto-abdominal-superior", "reto-abdominal-inferior"],
    core: ["reto-abdominal-superior", "reto-abdominal-inferior", "obliquo-externo", "transverso-abdomen", "eretores-espinha"],
    pernas: ["quadriceps-reto-femoral", "quadriceps-vasto-lateral", "quadriceps-vasto-medial"],
    quadriceps: ["quadriceps-reto-femoral", "quadriceps-vasto-lateral", "quadriceps-vasto-medial"],
    posterior: ["isquiotibiais-biceps-femoral", "isquiotibiais-semitendineo"],
    isquiotibiais: ["isquiotibiais-biceps-femoral", "isquiotibiais-semitendineo"],
    gluteo: ["gluteo-maximo", "gluteo-medio"],
    gluteos: ["gluteo-maximo", "gluteo-medio"],
    panturrilha: ["gastrocnemio-lateral", "gastrocnemio-medial", "soleo"],
    trapezio: ["trapezio-superior", "trapezio-medio", "trapezio-inferior"],
    lombar: ["eretores-espinha"],
  };

  const GROUP_LABEL_MAP = {
    peito: "Peito",
    peitoral: "Peito",
    costas: "Costas",
    dorsal: "Costas",
    ombro: "Ombros",
    ombros: "Ombros",
    biceps: "Bíceps",
    triceps: "Tríceps",
    abdomen: "Abdômen",
    abs: "Abdômen",
    core: "Abdômen",
    perna: "Pernas",
    pernas: "Pernas",
    quadriceps: "Pernas",
    isquiotibiais: "Pernas",
    adutores: "Pernas",
    gluteo: "Glúteos",
    gluteos: "Glúteos",
    panturrilha: "Panturrilha",
    trapezio: "Trapézio",
  };

  const STOPWORDS = new Set(["de", "da", "do", "das", "dos", "com", "na", "no", "nas", "nos", "em", "e", "ou", "para", "por"]);

  function normalizeText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[º°]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  const NORM_NAME_TO_ID = new Map();
  EXERCICIOS_MAPA.forEach((ex) => {
    NORM_NAME_TO_ID.set(normalizeText(ex.nome), ex.id);
    const noParens = normalizeText(ex.nome.replace(/\([^)]*\)/g, " "));
    if (noParens) NORM_NAME_TO_ID.set(noParens, ex.id);
  });

  const NORM_TOKEN_TO_IDS = new Map();
  Object.entries(MUSCLE_TOKEN_TO_IDS).forEach(([tok, ids]) => {
    NORM_TOKEN_TO_IDS.set(normalizeText(tok), ids);
  });

  function tokenizeMeaningful(str) {
    return normalizeText(str)
      .split(" ")
      .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
  }

  function isCardioName(name) {
    const n = normalizeText(name);
    if (!n) return false;
    return /\b(esteira|corrida|correr|treadmill|sprint|bike|bicicleta|ergometrica|ciclismo|natacao|nado|swim|caminhada|eliptico|remo ergometrico|cardio|aerobico|hiit)\b/.test(n);
  }

  function isRestCategory(val) {
    const n = normalizeText(val);
    return /\b(descanso|rest|off|folga|day off)\b/.test(n);
  }

  function isPureCardioCategory(val) {
    const n = normalizeText(val);
    return /\b(natacao|swim|corrida|aerobico|cardio|bike|ciclismo|rua|ergometrica|esteira)\b/.test(n) &&
      !/\b(hibrid|forca|musculacao|treino|strength)\b/.test(n);
  }

  function matchExercise(rawEx) {
    // 1) ID numérico direto se coincidir com catálogo (cuidado: IDs customizados de app podem ser timestamps/strings)
    const numericId = Number(rawEx.exerciseId ?? rawEx.catalogId);
    if (Number.isInteger(numericId) && BY_ID.has(numericId) && numericId <= EXERCICIOS_MAPA.length) {
      return { ex: BY_ID.get(numericId), matchedBy: "id" };
    }

    const rawName = rawEx.name ?? rawEx.nome ?? rawEx.exercise ?? rawEx.exercicio ?? rawEx.title ?? "";
    const norm = normalizeText(rawName);
    if (!norm) return { ex: null, matchedBy: "none" };

    // 2) Nome normalizado exato
    if (NORM_NAME_TO_ID.has(norm)) {
      return { ex: BY_ID.get(NORM_NAME_TO_ID.get(norm)), matchedBy: "nome" };
    }

    // 3) Alias exato
    if (EXERCISE_ALIASES[norm]) {
      return { ex: BY_ID.get(EXERCISE_ALIASES[norm]), matchedBy: "alias" };
    }

    // 4) Substring de alias mais longo
    let bestAliasKey = "";
    for (const key of Object.keys(EXERCISE_ALIASES)) {
      if (key.length >= 4 && norm.includes(key) && key.length > bestAliasKey.length) {
        bestAliasKey = key;
      }
    }
    if (bestAliasKey) {
      return { ex: BY_ID.get(EXERCISE_ALIASES[bestAliasKey]), matchedBy: "alias-parcial" };
    }

    // 5) Sobreposição de tokens (>= 60% dos tokens do candidato ou do nome)
    const rawTokens = tokenizeMeaningful(norm);
    if (rawTokens.length > 0) {
      const rawSet = new Set(rawTokens);
      let bestEx = null;
      let bestScore = 0;
      for (const ex of EXERCICIOS_MAPA) {
        const exTokens = tokenizeMeaningful(ex.nome.replace(/\([^)]*\)/g, " "));
        if (!exTokens.length) continue;
        let hits = 0;
        for (const t of exTokens) if (rawSet.has(t)) hits++;
        const score = hits / Math.min(rawTokens.length, exTokens.length);
        const jaccard = hits / (new Set([...rawTokens, ...exTokens]).size || 1);
        const combined = score * 0.7 + jaccard * 0.3;
        if (hits >= 1 && score >= 0.65 && combined > bestScore) {
          bestScore = combined;
          bestEx = ex;
        }
      }
      if (bestEx) return { ex: bestEx, matchedBy: "fuzzy" };
    }

    return { ex: null, matchedBy: "fallback" };
  }

  function resolveRawMuscleIds(rawMuscles) {
    const out = new Set();
    const arr = Array.isArray(rawMuscles)
      ? rawMuscles
      : typeof rawMuscles === "string"
      ? rawMuscles.split(/[;,\/]+/)
      : [];

    for (const item of arr) {
      const n = normalizeText(item);
      if (!n) continue;
      if (MUSCLE_LABELS[item]) {
        out.add(item);
        continue;
      }
      if (NORM_TOKEN_TO_IDS.has(n)) {
        NORM_TOKEN_TO_IDS.get(n).forEach((id) => out.add(id));
        continue;
      }
      if (GROUP_FALLBACK_IDS[n]) {
        GROUP_FALLBACK_IDS[n].forEach((id) => out.add(id));
        continue;
      }
      for (const [k, ids] of Object.entries(GROUP_FALLBACK_IDS)) {
        if (n.includes(k)) ids.forEach((id) => out.add(id));
      }
    }
    return Array.from(out);
  }

  function extractDoneStatus(ex) {
    if (typeof ex.done === "boolean") return ex.done;
    if (typeof ex.completed === "boolean") return ex.completed;
    if (typeof ex.concluido === "boolean") return ex.concluido;
    if (typeof ex.checked === "boolean") return ex.checked;
    if (typeof ex.isDone === "boolean") return ex.isDone;
    if (typeof ex.status === "string") {
      const st = normalizeText(ex.status);
      if (["pendente", "pending", "skipped", "pulado", "nao feito", "cancelled"].includes(st)) return false;
    }
    return true;
  }

  function extractSetsCount(ex) {
    const s = ex.sets ?? ex.series ?? ex.completedSets ?? ex.numSets;
    if (Array.isArray(s)) {
      const doneSets = s.filter((item) => {
        if (item && typeof item === "object") return extractDoneStatus(item);
        return true;
      });
      return Math.max(1, doneSets.length || s.length || 1);
    }
    const num = Number(s);
    if (Number.isFinite(num) && num > 0) return Math.min(num, 30);
    return 1;
  }

  function extractISODate(rawKey, entry) {
    if (typeof rawKey === "string" && /^\d{4}-\d{2}-\d{2}/.test(rawKey)) {
      return rawKey.slice(0, 10);
    }
    const d = entry && (entry.date ?? entry.data ?? entry.day ?? entry.isoDate);
    if (typeof d === "string" && /^\d{4}-\d{2}-\d{2}/.test(d)) {
      return d.slice(0, 10);
    }
    return "";
  }

  function unwrapEntriesAndTemplates(rawData, rawTemplates) {
    let entriesObj = rawData;
    let templatesObj = rawTemplates || null;

    if (rawData && typeof rawData === "object" && !Array.isArray(rawData)) {
      if (rawData[HEATMAP_CONFIG.storageKeys.entries]) {
        entriesObj = rawData[HEATMAP_CONFIG.storageKeys.entries];
        templatesObj = templatesObj || rawData[HEATMAP_CONFIG.storageKeys.templates] || null;
      } else if (rawData.entries && typeof rawData.entries === "object") {
        entriesObj = rawData.entries;
        templatesObj = templatesObj || rawData.templates || null;
      } else if (rawData.data && rawData.data.entries) {
        entriesObj = rawData.data.entries;
        templatesObj = templatesObj || rawData.data.templates || null;
      }
    }
    return { entriesObj, templatesObj };
  }

  function buildTemplateIndex(templatesObj) {
    const map = new Map();
    if (!templatesObj) return map;
    const list = Array.isArray(templatesObj)
      ? templatesObj
      : typeof templatesObj === "object"
      ? Object.entries(templatesObj).map(([k, v]) => ({ ...v, _key: k }))
      : [];
    list.forEach((tpl) => {
      if (!tpl || typeof tpl !== "object") return;
      [tpl.id, tpl._key, tpl.key, tpl.code, tpl.name, tpl.nome].forEach((id) => {
        if (id !== undefined && id !== null && id !== "") {
          map.set(String(id), tpl);
          map.set(normalizeText(String(id)), tpl);
        }
      });
    });
    return map;
  }

  // Adapta diretamente dados do localStorage ("athlete_os_2027_entries_v3") ou backup JSON
  function parseAthleteOSData(rawData, rawTemplates = null, sourceLabel = "localStorage") {
    const { entriesObj, templatesObj } = unwrapEntriesAndTemplates(rawData, rawTemplates);
    const templateIndex = buildTemplateIndex(templatesObj);

    const logs = [];
    const unmatchedSet = new Set();
    const detectedKeysSet = new Set();
    const diagnostics = {
      sourceLabel,
      totalDays: 0,
      totalEntries: 0,
      completedExercises: 0,
      matchedExercises: 0,
      fallbackMuscleExercises: 0,
      unmatchedNames: [],
      skippedRest: 0,
      skippedCardio: 0,
      skippedPending: 0,
      detectedKeys: [],
    };

    const dayPairs = [];
    if (Array.isArray(entriesObj)) {
      entriesObj.forEach((entry, idx) => {
        dayPairs.push([extractISODate("", entry) || `idx-${idx}`, entry]);
      });
    } else if (entriesObj && typeof entriesObj === "object") {
      Object.entries(entriesObj).forEach(([k, v]) => {
        dayPairs.push([k, v]);
      });
    }

    const seenDates = new Set();

    function processSession(dateISO, session, idxPath) {
      if (!session || typeof session !== "object") return;
      diagnostics.totalEntries++;
      Object.keys(session).forEach((k) => detectedKeysSet.add(k));

      // Permite sessões aninhadas dentro de um mesmo dia
      const nested = session.sessions ?? session.workouts ?? session.treinos ?? session.entries;
      if (Array.isArray(nested) && !session.exercises && !session.exercicios) {
        nested.forEach((child, ci) => processSession(dateISO, child, `${idxPath}-${ci}`));
        return;
      }

      const category = session.category ?? session.categoria ?? session.type ?? session.tipo ?? "";
      const modality = session.modality ?? session.modalidade ?? "";
      const workoutName = session.name ?? session.nome ?? session.title ?? session.workoutName ?? category;

      if (isRestCategory(category) || isRestCategory(workoutName)) {
        diagnostics.skippedRest++;
        return;
      }

      let rawExList =
        session.exercises ??
        session.exercicios ??
        session.items ??
        session.workoutExercises ??
        session.exerciseLogs ??
        null;

      if (!Array.isArray(rawExList)) {
        // Tenta resolver pelo template (athlete_os_2027_templates_v3)
        const tplRef = session.templateId ?? session.templateKey ?? session.workoutId ?? session.template ?? workoutName;
        const tpl = tplRef ? (templateIndex.get(String(tplRef)) || templateIndex.get(normalizeText(String(tplRef)))) : null;
        if (tpl && Array.isArray(tpl.exercises ?? tpl.exercicios ?? tpl.items)) {
          rawExList = tpl.exercises ?? tpl.exercicios ?? tpl.items;
        }
      }

      if (!Array.isArray(rawExList) || rawExList.length === 0) {
        if (isPureCardioCategory(category) || isPureCardioCategory(modality) || isPureCardioCategory(workoutName)) {
          diagnostics.skippedCardio++;
        }
        return;
      }

      rawExList.forEach((rawEx, exIdx) => {
        if (!rawEx || typeof rawEx !== "object") return;
        const exName = String(rawEx.name ?? rawEx.nome ?? rawEx.exercise ?? rawEx.exercicio ?? rawEx.title ?? "").trim();
        const exType = rawEx.type ?? rawEx.tipo ?? rawEx.modality ?? rawEx.modalidade ?? "";

        if (isPureCardioCategory(exType) || isCardioName(exName)) {
          diagnostics.skippedCardio++;
          return;
        }

        if (!extractDoneStatus(rawEx)) {
          diagnostics.skippedPending++;
          return;
        }

        diagnostics.completedExercises++;
        const sets = extractSetsCount(rawEx);
        const match = matchExercise(rawEx);
        const rawMuscles = rawEx.muscles ?? rawEx.musculos ?? rawEx.targetMuscles ?? rawEx.primaryMuscles ?? rawEx.musculosAlvo ?? null;
        const rawGroup = rawEx.muscleGroup ?? rawEx.grupo ?? rawEx.grupoMuscular ?? rawEx.group ?? "";

        if (match.ex) {
          diagnostics.matchedExercises++;
          logs.push({
            uid: `aos-${dateISO}-${idxPath}-${exIdx}`,
            date: dateISO,
            exerciseId: match.ex.id,
            name: exName || match.ex.nome,
            grupo: match.ex.grupo,
            sets,
            matchedBy: match.matchedBy,
            rawMuscles: null,
            workoutName: String(workoutName || ""),
          });
        } else {
          const fallbackIds = resolveRawMuscleIds(rawMuscles || rawGroup);
          if (fallbackIds.length > 0) {
            diagnostics.fallbackMuscleExercises++;
            const normGrp = normalizeText(rawGroup);
            const mappedGroup = GROUP_LABEL_MAP[normGrp] || "";
            logs.push({
              uid: `aos-${dateISO}-${idxPath}-${exIdx}`,
              date: dateISO,
              exerciseId: null,
              name: exName || "Exercício customizado",
              grupo: mappedGroup,
              sets,
              matchedBy: "fallback-musculos",
              rawMuscles: fallbackIds,
              workoutName: String(workoutName || ""),
            });
          } else if (exName) {
            unmatchedSet.add(exName);
          }
        }
      });
    }

    dayPairs.forEach(([rawKey, val], idx) => {
      const dateISO = extractISODate(rawKey, Array.isArray(val) ? val[0] : val);
      if (!dateISO) return;
      seenDates.add(dateISO);
      if (Array.isArray(val)) {
        val.forEach((sess, si) => processSession(dateISO, sess, `${idx}-${si}`));
      } else {
        processSession(dateISO, val, `${idx}`);
      }
    });

    diagnostics.totalDays = seenDates.size;
    diagnostics.unmatchedNames = Array.from(unmatchedSet).sort();
    diagnostics.detectedKeys = Array.from(detectedKeysSet).sort();
    return { logs, diagnostics };
  }

  function readAthleteOSFromStorage() {
    try {
      const rawEntries = localStorage.getItem(HEATMAP_CONFIG.storageKeys.entries);
      if (!rawEntries) return null;
      const parsedEntries = JSON.parse(rawEntries);
      if (!parsedEntries || (typeof parsedEntries === "object" && Object.keys(parsedEntries).length === 0)) {
        return null;
      }
      let parsedTemplates = null;
      try {
        const rawTpl = localStorage.getItem(HEATMAP_CONFIG.storageKeys.templates);
        if (rawTpl) parsedTemplates = JSON.parse(rawTpl);
      } catch (_) {}
      return parseAthleteOSData(parsedEntries, parsedTemplates, HEATMAP_CONFIG.storageKeys.entries);
    } catch (_) {
      return null;
    }
  }

  function lerp(a, b, t) {
    return Math.round(a + (b - a) * t);
  }

  // 0 -> transparente; >0 até <max -> azul -> ciano -> amarelo -> laranja; >=max -> vermelho
  function getHeatColor(value, max = HEATMAP_CONFIG.maxWeeklyVolume) {
    if (!value || value <= 0) return "rgba(0, 0, 0, 0)";
    const safeMax = max > 0 ? max : 10;
    const t = Math.min(value / safeMax, 1);

    const stops = [
      { at: 0.0,  rgb: [14, 165, 233], a: 0.50 }, // azul baixo volume
      { at: 0.25, rgb: [34, 211, 238], a: 0.64 }, // ciano
      { at: 0.55, rgb: [250, 204, 21], a: 0.74 }, // amarelo
      { at: 0.80, rgb: [249, 115, 22], a: 0.82 }, // laranja
      { at: 1.0,  rgb: [239, 68, 68],  a: 0.90 }, // vermelho (10+ estímulos/semana)
    ];

    let i = 0;
    while (i < stops.length - 2 && t > stops[i + 1].at) i++;
    const s0 = stops[i];
    const s1 = stops[i + 1];
    const localT = (t - s0.at) / (s1.at - s0.at || 1);

    const r = lerp(s0.rgb[0], s1.rgb[0], localT);
    const g = lerp(s0.rgb[1], s1.rgb[1], localT);
    const b = lerp(s0.rgb[2], s1.rgb[2], localT);
    const a = (s0.a + (s1.a - s0.a) * localT).toFixed(2);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  function calculateMuscleVolume(logs, config = HEATMAP_CONFIG) {
    const volume = {};
    Object.keys(MUSCLE_LABELS).forEach((id) => {
      volume[id] = 0;
    });
    const useSets = config.countMode === "series";

    for (const log of logs) {
      const mult = useSets ? Math.max(1, Number(log.sets) || 1) : 1;

      if (Array.isArray(log.rawMuscles) && log.rawMuscles.length > 0 && !log.exerciseId) {
        new Set(log.rawMuscles).forEach((id) => {
          volume[id] = (volume[id] || 0) + config.primaryWeight * mult;
        });
        continue;
      }

      const ex = BY_ID.get(Number(log.exerciseId));
      if (!ex) continue;

      const primaryIds = new Set();
      for (const token of ex.principais) {
        (MUSCLE_TOKEN_TO_IDS[token] || []).forEach((id) => primaryIds.add(id));
      }
      primaryIds.forEach((id) => {
        volume[id] = (volume[id] || 0) + config.primaryWeight * mult;
      });

      if (config.secondaryWeight > 0) {
        const secondaryIds = new Set();
        for (const token of ex.secundarios) {
          (MUSCLE_TOKEN_TO_IDS[token] || []).forEach((id) => {
            if (!primaryIds.has(id)) secondaryIds.add(id);
          });
        }
        secondaryIds.forEach((id) => {
          volume[id] = (volume[id] || 0) + config.secondaryWeight * mult;
        });
      }
    }
    return volume;
  }

  function calculateGroupStimuli(logs, config = HEATMAP_CONFIG) {
    const counts = {};
    DISPLAY_GROUPS.forEach((g) => {
      counts[g.key] = 0;
    });
    const useSets = config.countMode === "series";

    for (const log of logs) {
      const mult = useSets ? Math.max(1, Number(log.sets) || 1) : 1;
      const ex = log.exerciseId ? BY_ID.get(Number(log.exerciseId)) : null;
      const grp = (ex && ex.grupo) || log.grupo || "";
      if (grp && counts[grp] !== undefined) {
        counts[grp] += mult;
      }
    }
    return counts;
  }

  function renderMuscleHeatmap(volumeMap, config = HEATMAP_CONFIG) {
    if (typeof document === "undefined") return;
    const tooltip = document.getElementById("muscle-tooltip");
    const maxVal = config.maxWeeklyVolume || HEATMAP_CONFIG.maxWeeklyVolume;
    const unit = config.countMode === "series" ? "série(s)" : "estímulo(s)";

    document.querySelectorAll(".body-overlay .muscle").forEach((group) => {
      const muscleId = group.dataset.muscle;
      const val = volumeMap[muscleId] || 0;
      const color = getHeatColor(val, maxVal);

      group.querySelectorAll("polygon").forEach((poly) => {
        poly.style.fill = color;
      });

      group.onclick = () => {
        document.querySelectorAll(".body-overlay .muscle.selected").forEach((el) => {
          el.classList.remove("selected");
        });
        group.classList.add("selected");

        if (!tooltip) return;
        const label = MUSCLE_LABELS[muscleId] || muscleId;
        const formatted = Number.isInteger(val) ? val : val.toFixed(1).replace(".", ",");
        const status =
          val <= 0
            ? "Sem estímulo"
            : val >= maxVal
            ? "Alto volume"
            : "Em estímulo";
        tooltip.textContent = `${label}: ${formatted} ${unit} (${status})`;
        tooltip.hidden = false;
      };
    });
  }

  function toggleDebugMuscles(enabled = true) {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("debug-muscles", Boolean(enabled));
  }

  const api = {
    HEATMAP_CONFIG,
    MUSCLE_LABELS,
    MUSCLE_TOKEN_TO_IDS,
    EXERCISE_ALIASES,
    EXERCICIOS_MAPA,
    DISPLAY_GROUPS,
    getExerciseById: (id) => BY_ID.get(Number(id)) || null,
    normalizeText,
    matchExercise,
    parseAthleteOSData,
    readAthleteOSFromStorage,
    getHeatColor,
    calculateMuscleVolume,
    calculateGroupStimuli,
    renderMuscleHeatmap,
    toggleDebugMuscles,
  };

  globalScope.AthleteMuscleMap = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
