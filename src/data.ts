import { Treatment, AuthorityDetail, BeforeAfterCase, Differential, Testimonial, Doctor, FAQItem } from "./types";

export const CLINIC_INFO = {
  name: "Sanches Odontologia & Harmonização Facial",
  location: "São Carlos - SP",
  address: "Av. Carlos Botelho, 1950 - Centro, São Carlos - SP, 13560-250",
  addressShort: "Av. Carlos Botelho, 1950 - Centro, São Carlos",
  phone: "(16) 3307-8899",
  whatsapp: "5516997428899", // Format structure for direct links
  whatsappFormatted: "(16) 99742-8899",
  email: "contato@sanchesodontoprev.com.br",
  hours: "Segunda a Sexta: 08:00 às 19:00 | Sábado: 08:00 às 13:00",
  googleMapsLink: "https://maps.google.com/?q=Av.+Carlos+Botelho,+1950+-+Centro,+Sao+Carlos"
};

export const AUTHORITY_CARDS: AuthorityDetail[] = [
  {
    title: "Equipe Especializada",
    description: "Profissionais altamente titulados, formados e pós-graduados nos maiores centros de referência do país.",
    iconName: "Award"
  },
  {
    title: "Estrutura Moderníssima",
    description: "Ambiente clínico premium planejado para oferecer máximo conforto, biossegurança rigorosa e bem-estar.",
    iconName: "Sparkles"
  },
  {
    title: "Planejamento Digital 3D",
    description: "Seu tratamento projetado digitalmente antes do início. Previsibilidade absoluta e resultados impecáveis.",
    iconName: "Cpu"
  },
  {
    title: "Atendimento Humanizado",
    description: "Acolhimento de alta hotelaria. Atendimento personalizado focado na sua história e na sua tranquilidade.",
    iconName: "HeartHandshake"
  }
];

export const TREATMENTS: Treatment[] = [
  {
    id: "implantes",
    title: "Implantes Dentários",
    shortDescription: "Recupere a estabilidade da sua mastigação e sinta a total confiança ao sorrir novamente.",
    fullDescription: "Soluções completas com implantes de titânio de altíssima pureza ou conexões importadas de alta performance. Oferecemos reabilitação rápida e indolor, devolvendo a plena função mastigatória e restabelecendo sua estética natural com materiais biocompatíveis premium.",
    iconName: "ShieldAlert", // Or fallback icon
    benefits: ["Substituição definitiva de um ou mais dentes", "Prevenção da perda óssea facial", "Estabilidade absoluta para falar e mastigar", "Pós-operatório guiado e extremamente confortável"]
  },
  {
    id: "protocolo",
    title: "Prótese Protocolo",
    shortDescription: "A evolução definitiva da dentadura. Fixação total no maxilar para segurança de alto nível.",
    fullDescription: "A prótese protocolo é fixada cirurgicamente sobre 4 a 6 implantes de titânio. Diferente das dentaduras móveis, ela não se move, não incomoda o céu da boca e assegura força total de mordida, proporcionando conforto absoluto e liberdade de sorrir.",
    iconName: "Workflow",
    benefits: ["Fixação 100% rígida e segura", "Livre de acrílico cobrindo o céu da boca", "Recuperação de 98% da força de mastigação original", "Fácil higienização e alta durabilidade estética"]
  },
  {
    id: "lentes",
    title: "Lentes de Contato Dental",
    shortDescription: "O segredo dos sorrisos perfeitos. Lâminas de porcelana ultrafinas com brilho natural.",
    fullDescription: "Desenvolvidas com a mais moderna porcelana odontológica (Dissilicato de Lítio - e.max), as lentes de contato são indicadas para corrigir imperfeições de formato, fechar espaços indesejados (diastemas), restaurar fraturas e harmonizar a cor dos dentes com precisão micrométrica.",
    iconName: "Layers",
    benefits: ["Desgaste dentário mínimo ou inexistente", "Resistência extrema a manchas de café, vinho e alimentos", "Brilho, textura e translucidez idênticos ao esmalte natural", "Transformação completa do sorriso em poucas sessões"]
  },
  {
    id: "clareamento",
    title: "Clareamento Premium",
    shortDescription: "Sorriso intensamente branco e rejuvenescido com segurança e sem sensibilidade extrema.",
    fullDescription: "Combinamos o clareamento de consultório monitorado à laser com sessões personalizadas feitas em casa através de moldeiras exclusivas. Utilizamos as marcas mais seguras do mercado com agentes dessensibilizantes modernos, garantindo resultados marcantes e duradouros.",
    iconName: "Sun",
    benefits: ["Remoção profunda de pigmentos escuros", "Controle ativo contra a sensibilidade dentária", "Tratamento rápido, seguro e cientificamente comprovado", "Acompanhamento profissional preventivo a cada etapa"]
  },
  {
    id: "alinhadores",
    title: "Alinhadores Invisíveis",
    shortDescription: "Sua ortodontia no padrão premium. Placas transparentes confortáveis e removíveis.",
    fullDescription: "Abandone os bráquetes e fios metálicos. Através de alinhadores transparentes de última tecnologia, planejados em software 3D exclusivo, corrigimos o alinhamento dos seus dentes gradualmente, com discrição absoluta, máxima facilidade higiênica e sem atritos dolorosos.",
    iconName: "EyeOff",
    benefits: ["Totalmente invisível em reuniões e fotos sociais", "Removível para comer e fazer higiene bucal completa", "Tratamentos até 50% mais rápidos que aparelhos comuns", "Visualização prévia do resultado em 3D antes de começar"]
  },
  {
    id: "harmonizacao",
    title: "Harmonização Facial",
    shortDescription: "Destaque e valorize os seus melhores traços com refinamento e naturalidade médica.",
    fullDescription: "Estudo analítico das proporções do seu rosto. Realizamos preenchimento premium com Ácido Hialurônico, aplicação elegante de Botox (Toxina Botulínica), bioestimuladores de colágeno e estruturação de mandíbula e maçãs do rosto para um semblante leve, descansado e sutilmente rejuvenescido.",
    iconName: "Smile",
    benefits: ["Amenização sutil de rugas e linhas de expressão", "Definição do contorno facial mandíbular e zigomático", "Lábios delicadamente volumosos e simétricos", "Estética integrada entre o sorriso e a moldura do rosto"]
  },
  {
    id: "ortodontia",
    title: "Ortodontia Estética",
    shortDescription: "Aparelhos modernos em materiais cerâmicos e autoligáveis de alto desempenho.",
    fullDescription: "Para quem busca alta sofisticação em aparelhos fixos. Trabalhamos com braquetes de Safira pura (completamente translúcidos e brilhantes) ou sistemas Autoligáveis que reduzem o atrito, garantindo consultas mais rápidas, menor tempo de tratamento e conforto aperfeiçoado.",
    iconName: "Compass",
    benefits: ["Braquetes que não pigmentam e não ficam amarelados", "Desenho ergonômico e perfil baixo que não machuca a mucosa bochechal", "Menor acúmulo de placa bacteriana", "Resultados funcionais e oclusão perfeita"]
  },
  {
    id: "clinica",
    title: "Clínica Geral Premium",
    shortDescription: "A base e proteção da sua saúde oral com o máximo de cuidado e biossegurança de ponta.",
    fullDescription: "Prevenção personalizada de alto padrão. Tratamentos de profilaxia avançada (limpeza terapêutica ultrassônica), restaurações estéticas imperceptíveis que mimetizam perfeitamente a cor natural do dente, diagnóstico preventivo por câmera intraoral e tratamento contra bruxismo.",
    iconName: "ShieldCheck",
    benefits: ["Profilaxia avançada com ultrassom antisséptico", "Micro-restaurações ultra-resistentes", "Prevenção ativa contra gengivite e problemas periodontais", "Placas miorrelaxantes personalizadas de alta performance"]
  }
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "case-1",
    title: "Reabilitação Oral Completa",
    treatment: "Implantes Dentários & Prótese Protocolo",
    beforeUrl: "https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&w=600&q=80",
    afterUrl: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=600&q=80",
    patientComment: "Recuperei o prazer de almoçar em família e sorrir nas fotos. A segurança que sinto hoje não tem preço!"
  },
  {
    id: "case-2",
    title: "Lentes de Contato de Dissilicato",
    treatment: "Lentes de Contato Dental (8 Elementos)",
    beforeUrl: "https://images.unsplash.com/photo-1552642986-ccb41e7059e7?auto=format&fit=crop&w=600&q=80",
    afterUrl: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=600&q=80",
    patientComment: "Um sorriso iluminado e extremamente natural que mudou minha autoconfiança profissional."
  },
  {
    id: "case-3",
    title: "Alinhamento Invisível de Alta Velocidade",
    treatment: "Alinhadores Transparentes Digitais",
    beforeUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80",
    afterUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80",
    patientComment: "Super discreto e prático. Ninguém percebia que eu estava usando aparelho durante as reuniões de negócios."
  }
];

export const DIFFERENTIALS: Differential[] = [
  {
    title: "Planejamento Digital 3D",
    description: "Projetamos seu sorriso em softwares alemães para que você aprove a estética antes de tocarmos nos dentes.",
    iconName: "MonitorSmartphone"
  },
  {
    title: "Procedimentos Minimamente Invasivos",
    description: "Preservamos o máximo da sua estrutura natural original por meio de lentes ultrafinas e microcirurgias guiadas.",
    iconName: "Activity"
  },
  {
    title: "Equipamentos de Última Geração",
    description: "Laserterapia de baixa intensidade, motores elétricos silenciosos e sedação consciente para zero desconforto.",
    iconName: "Cpu"
  },
  {
    title: "Ambiente Acolhedor Premium",
    description: "Clínica desenhada no padrão hotel boutique, com som ambiente relaxante, café gourmet e recepção intimista.",
    iconName: "Coffee"
  },
  {
    title: "Atendimento Personalizado",
    description: "Consultas de longa duração. Ouvimos seus desejos com total calma para desenhar soluções sob medida.",
    iconName: "Users"
  },
  {
    title: "Segurança Clínica Avançada",
    description: "Central de esterilização com rastreabilidade eletrônica e controle total de biossegurança hospitalar.",
    iconName: "ShieldCheck"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Alexandre S. Gouveia",
    role: "Médico Cardiologista",
    location: "São Carlos - SP",
    rating: 5,
    text: "O Dr. Thiago conduziu meu tratamento de implantes com extrema segurança e maestria técnica. Equipamentos modernos, ambiente impecável de alto nível e pontualidade britânica. Transmite muita confiança.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    treatment: "Implante e Reabilitação"
  },
  {
    id: "test-2",
    name: "Mariana Costa Prado",
    role: "Arquiteta e Designer",
    location: "Araraquara - SP",
    rating: 5,
    text: "Fiz minhas lentes de contato com a Dra. Vanessa e não poderia estar mais satisfeita. A precisão do planejamento 3D foi incrível, o desgaste foi mínimo e o resultado ficou super harmônico. Mudou minha expressão e segurança.",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    treatment: "Lentes de Contato Dental"
  },
  {
    id: "test-3",
    name: "Helena Bittencourt",
    role: "Empresária",
    location: "São Carlos - SP",
    rating: 5,
    text: "A clínica inteira reflete excelência. Da recepção de alto padrão, passando pelo aroma agradável, até os equipamentos de última geração. O tratamento ortodôntico invisível foi rápido, indolor e com resultado espetacular.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    treatment: "Alinhadores Transparentes"
  }
];

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Thiago Olien Sanches",
    role: "Especialista em Implantes e Reabilitação Oral",
    cro: "CRO-SP 89.245",
    imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
    bio: "Graduado pela USP com mais de 20 anos de experiência em cirurgias de alta complexidade. Especialista em Implantodontia e Prótese Dentária, o Dr. Thiago é referência na região na reabilitação estética funcional de arcadas completas inovando em cirurgia guiada livre de cortes.",
    specialties: ["Implantodontia Avançada", "Próteses sobre Implantes / Protocolo", "Cirurgia Guiada por Computador", "Laserterapia Clínica"],
    education: [
      "Graduado em Odontologia pela USP",
      "Especialista em Implantodontia pela APCD",
      "Pós-Graduado em Cirurgia de Reabilitação Óssea Avançada",
      "Membro da Sociedade Brasileira de Reabilitação Oral"
    ]
  },
  {
    name: "Dra. Vanessa Rodrigues Sanches",
    role: "Especialista em Ortodontia Estética e Harmonização Facial",
    cro: "CRO-SP 94.312",
    imageUrl: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=600&q=80",
    bio: "Pioneira regional no planejamento digital 3D de sorrisos. Desenvolve tratamentos integrados de alta estética, unindo o perfeito alinhamento dos dentes com procedimentos médicos e refinados de Harmonização Facial e Orofacial.",
    specialties: ["Ortodontia Estética (Safira e Cerâmicos)", "Doutora Credenciada Invisalign Elite", "Harmonização Facial Reestruturadora", "Estética Dental Avançada / Lentes"],
    education: [
      "Graduada pela UNESP Araraquara",
      "Especialista em Ortodontia e Ortopedia Facial",
      "Certificação Master Internacional em Harmonização Orofacial",
      "Palestrante e Professora Convidada de Cursos de Estética Dental"
    ]
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "O implante dentário dói para ser realizado?",
    answer: "Absolutamente não. Nossos cirurgiões utilizam anestesia local computadorizada e protocolos de analgesia extremamente modernos. A maioria expressiva dos pacientes relata sentir apenas uma sutil pressão, sem qualquer dor. Para o pós-operatório, fornecemos medicação preventiva personalizada sob medida."
  },
  {
    id: "faq-2",
    question: "Quanto tempo dura um tratamento de lentes de contato dental?",
    answer: "As facetas e lentes de porcelana de alta fusão de dissilicato de lítio são altamente duráveis. Estudos clínicos apontam que elas podem durar entre 15 e 25 anos intactas se o paciente seguir bons hábitos de higienização regular e comparecer às profilaxias de manutenção preventiva semestrais."
  },
  {
    id: "faq-3",
    question: "A clínica oferece opções flexíveis de parcelamento para os tratamentos?",
    answer: "Sim. Acreditamos na viabilização responsável do seu sonho. Dispomos de facilidades com parcelamento via cartão de crédito em até 12x, boleto bancário mediante aprovação de cadastro institucional, e descontos expressivos para quitações à vista no momento do planejamento terapêutico."
  },
  {
    id: "faq-4",
    question: "Como funciona a primeira avaliação e quanto custa?",
    answer: "A consulta de diagnóstico inicial é extremamente minuciosa. Nela avaliamos clinicamente toda a sua saúde bucal, realizamos checkups radiográficos de alta resolução ou indicamos exames tomográficos integrados, e ouvimos suas expectativas. Entre em contato com nossa concierge pelo WhatsApp e receba as informações detalhadas e valores específicos das consultas de diagnóstico."
  },
  {
    id: "faq-5",
    question: "Qualquer pessoa está apta a colocar implantes imediatos?",
    answer: "A maioria dos pacientes sim, desde que haja saúde geral sob controle e espessura de estrutura óssea adequada. Mesmo pacientes com perda de osso acentuada podem realizar tratamentos após um enxerto ósseo de alta reconstrução ou com técnicas modernas como a prótese protocolo que evita enxertos biológicos longos."
  }
];
export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80"
];
