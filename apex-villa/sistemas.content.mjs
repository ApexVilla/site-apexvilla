/**
 * Conteúdo das páginas de sistema (pt-BR + es) — PRJ-000715.
 *
 * Uma página por sistema, pedido do Samir em 05/12/2026: funerária, estética,
 * financeiro (Apex-Finanças). «Sistemas personalizados» já é /sistemas-sob-medida/.
 *
 * Regras deste arquivo:
 *  - Nada de número, depoimento, nome de cliente ou preço que não esteja comprovado.
 *    As telas do herói são ILUSTRATIVAS (sem dado real) e saem com essa legenda.
 *  - Cada pergunta do FAQ responde direto na primeira frase: é o trecho que o Google
 *    e as IAs (ChatGPT, Claude, Gemini) citam.
 *  - Texto de venda: o Samir revisa antes de publicar.
 */

export const SYS_PAIRS = [
  { pt: 'sistema-para-funeraria',            es: 'es/sistema-para-funerarias' },
  { pt: 'sistema-para-clinica-de-estetica',  es: 'es/sistema-para-clinicas-esteticas' },
  { pt: 'sistema-financeiro',                es: 'es/sistema-financiero' },
];

export const SYS_UI = {
  'pt-BR': {
    mockNote: 'Tela ilustrativa',
    painTitle: ['O que trava a operação ', 'hoje'],
    modulesTitle: ['O que o sistema ', 'faz'],
    stepsTitle: ['Como a implantação ', 'acontece'],
    steps: [
      ['Diagnóstico', 'Conversamos sobre a sua rotina, os relatórios que você usa e onde o tempo se perde. Sem custo.'],
      ['Configuração', 'Ajustamos cadastros, permissões e regras do sistema ao jeito que a sua empresa trabalha.'],
      ['Migração e treino', 'Trazemos os dados do sistema ou das planilhas atuais e treinamos a equipe na prática.'],
      ['Acompanhamento', 'Depois de entrar em uso, seguimos junto: ajustes, novas rotinas e suporte direto.'],
    ],
    customTitle: 'Precisa de algo que não está aqui?',
    customText: 'Todo sistema da ApexVilla pode ser adaptado, e também construímos do zero quando o seu processo não cabe em nada pronto.',
    customCta: 'Ver sistemas personalizados',
    customHref: '/sistemas-sob-medida/',
    others: 'Outros sistemas',
    systemsCrumb: 'Sistemas',
    systemsHref: '/#systems',
  },
  es: {
    mockNote: 'Pantalla ilustrativa',
    painTitle: ['Lo que frena la operación ', 'hoy'],
    modulesTitle: ['Lo que hace el ', 'sistema'],
    stepsTitle: ['Cómo es la ', 'implementación'],
    steps: [
      ['Diagnóstico', 'Conversamos sobre tu rutina, los informes que usas y dónde se pierde el tiempo. Sin costo.'],
      ['Configuración', 'Ajustamos registros, permisos y reglas del sistema a la forma en que trabaja tu empresa.'],
      ['Migración y capacitación', 'Traemos los datos del sistema o de las planillas actuales y capacitamos al equipo en la práctica.'],
      ['Acompañamiento', 'Después de la puesta en marcha seguimos contigo: ajustes, nuevas rutinas y soporte directo.'],
    ],
    customTitle: '¿Necesitas algo que no está aquí?',
    customText: 'Todo sistema de ApexVilla se puede adaptar, y también construimos desde cero cuando tu proceso no cabe en nada listo.',
    customCta: 'Ver sistemas a medida',
    customHref: '/es/sistemas-a-medida/',
    others: 'Otros sistemas',
    systemsCrumb: 'Sistemas',
    systemsHref: '/es/#systems',
  },
};

/* Telas ilustrativas do herói: rótulos genéricos, nenhum número ou nome real. */
const MOCK = {
  funeraria: {
    pt: { url: 'sistema · funerária', title: 'Carteira de planos', rows: [['Contrato familiar', 'Em dia'], ['Contrato individual', 'Em dia'], ['Contrato empresarial', 'A vencer'], ['Contrato familiar', 'Em atraso']], a: ['Cobrança do dia', 'Rota do cobrador'], b: ['Atendimento', 'Ordem de serviço aberta'] },
    es: { url: 'sistema · funeraria', title: 'Cartera de planes', rows: [['Contrato familiar', 'Al día'], ['Contrato individual', 'Al día'], ['Contrato empresarial', 'Por vencer'], ['Contrato familiar', 'En mora']], a: ['Cobranza del día', 'Ruta del cobrador'], b: ['Atención', 'Orden de servicio abierta'] },
  },
  estetica: {
    pt: { url: 'sistema · clínica', title: 'Agenda de hoje', rows: [['Avaliação', 'Confirmado'], ['Procedimento facial', 'Confirmado'], ['Horário livre', 'Disponível'], ['Retorno', 'Lembrete enviado']], a: ['Prontuário', 'Evolução registrada'], b: ['Lembrete', 'Mensagem automática'] },
    es: { url: 'sistema · clínica', title: 'Agenda de hoy', rows: [['Evaluación', 'Confirmado'], ['Procedimiento facial', 'Confirmado'], ['Horario libre', 'Disponible'], ['Control', 'Recordatorio enviado']], a: ['Historia clínica', 'Evolución registrada'], b: ['Recordatorio', 'Mensaje automático'] },
  },
  financeiro: {
    pt: { url: 'apex-finanças', title: 'Contratos e parcelas', rows: [['Financiamento', 'Em dia'], ['Financiamento', 'Em dia'], ['Renegociação', 'A vencer'], ['Financiamento', 'Em cobrança']], a: ['Cobrança automática', 'Aviso de vencimento'], b: ['Painel', 'Recebido × a receber'] },
    es: { url: 'apex-finanzas', title: 'Contratos y cuotas', rows: [['Financiamiento', 'Al día'], ['Financiamiento', 'Al día'], ['Renegociación', 'Por vencer'], ['Financiamiento', 'En cobranza']], a: ['Cobranza automática', 'Aviso de vencimiento'], b: ['Panel', 'Cobrado × por cobrar'] },
  },
};

export const SYS_PAGES = {
  // ───────────────────────────────────────────────────────────── Funerária (pt)
  'sistema-para-funeraria': {
    lang: 'pt-BR', slug: 'sistema-para-funeraria', kind: 'funeraria', mock: MOCK.funeraria.pt,
    title: 'Sistema para Funerária e Planos Funerários | ApexVilla',
    description: 'Sistema de gestão para funerárias e planos funerários: contratos e dependentes, cobrança, aplicativo do cobrador, atendimento, financeiro e várias unidades em um só lugar. Diagnóstico gratuito.',
    keywords: 'sistema para funerária, sistema de gestão funerária, software para funerária, sistema para plano funerário, sistema de planos funerários, ERP funerária, aplicativo para cobrador, controle de carnê funerária',
    appName: 'Sistema ApexVilla para Funerárias', appCategory: 'BusinessApplication',
    breadcrumb: 'Sistema para Funerária', eyebrow: 'Sistema para Funerária',
    h1: ['A funerária inteira em ', 'um só sistema', '.'],
    lead: 'Planos, dependentes, cobrança na rua, atendimento e financeiro conversando entre si. Um sistema feito para a rotina de funerária, em uso diário em operação com mais de uma unidade em Goiás.',
    chips: ['Planos e dependentes', 'Aplicativo do cobrador', 'Várias unidades'],
    ctaPrimary: 'Quero conhecer o sistema', ctaSecondary: 'Ver o que ele faz',
    pains: [
      ['Carteira espalhada', 'Contrato em um lugar, carnê em outro e a baixa do cobrador chegando em papel. Ninguém sabe ao certo quem está em dia.'],
      ['Cobrança no escuro', 'Sem a posição da parcela na mão, o cobrador volta à rua pelo mesmo cliente e o atraso só aparece no fim do mês.'],
      ['Fechamento demorado', 'Comissão, caixa e banco conferidos à mão, um por um, toda vez que o mês vira.'],
    ],
    modules: [
      ['Planos e contratos', 'Cadastro do titular e dos dependentes, carteirinha, reajuste e histórico completo do contrato.'],
      ['Cobrança e parcelas', 'Carnê, boleto e Pix, com retorno do banco e a situação de cada parcela sempre atualizada.'],
      ['Aplicativo do cobrador', 'O cobrador recebe a rota no celular e dá baixa na hora, na porta do cliente.'],
      ['Atendimento funerário', 'Ordem de serviço do atendimento, com itens, valores e o que o plano cobre.'],
      ['Financeiro e caixa', 'Caixa por atendente, tesouraria, conciliação com o extrato do banco e comissões de vendedores e cobradores.'],
      ['WhatsApp e relacionamento', 'Conversas com o cliente e lembretes de cobrança pelo WhatsApp, ligados ao cadastro.'],
    ],
    faq: [
      ['O que é um sistema para funerária?', 'É um sistema de gestão que reúne em um só lugar os planos funerários, os dependentes, a cobrança das parcelas, o atendimento e o financeiro da funerária. No sistema da ApexVilla, o cobrador também trabalha pelo aplicativo no celular.'],
      ['O sistema atende funerária com mais de uma unidade?', 'Sim. Cada unidade tem os seus cadastros, caixas e usuários, e a direção acompanha todas no mesmo sistema, com permissões por pessoa.'],
      ['Dá para trazer os dados do sistema que uso hoje?', 'Sim. Na implantação migramos contratos, dependentes e parcelas do sistema ou das planilhas atuais e conferimos as contagens antes de a equipe começar a usar.'],
      ['O cobrador consegue dar baixa na rua?', 'Sim. O aplicativo do cobrador mostra as parcelas da rota e registra a baixa no momento do recebimento, o que evita digitar tudo de novo no escritório.'],
      ['Quanto custa o sistema para funerária?', 'O valor depende do número de unidades, de usuários e do que precisa ser migrado. O diagnóstico é gratuito e a proposta vem com o valor fechado.'],
    ],
    related: [['Sistema para Clínica de Estética', '/sistema-para-clinica-de-estetica/'], ['Sistema Financeiro', '/sistema-financeiro/']],
    closeTitle: 'Quer ver o sistema funcionando?', closeText: 'Mostramos a rotina completa em uma conversa, sem compromisso.',
    whatsapp: 'Ol%C3%A1!+Quero+conhecer+o+sistema+para+funer%C3%A1ria+da+ApexVilla',
  },

  // ───────────────────────────────────────────────────────────── Funeraria (es)
  'es/sistema-para-funerarias': {
    lang: 'es', slug: 'es/sistema-para-funerarias', kind: 'funeraria', mock: MOCK.funeraria.es,
    title: 'Sistema para Funerarias y Planes Funerarios | ApexVilla',
    description: 'Sistema de gestión para funerarias y planes funerarios: contratos y beneficiarios, cobranza, aplicación del cobrador, atención, finanzas y varias sedes en un solo lugar. Diagnóstico gratis.',
    keywords: 'sistema para funerarias, software para funeraria, sistema de gestión funeraria, sistema para planes funerarios, software de previsión funeraria, ERP funeraria, aplicación para cobradores',
    appName: 'Sistema ApexVilla para Funerarias', appCategory: 'BusinessApplication',
    breadcrumb: 'Sistema para Funerarias', eyebrow: 'Sistema para Funerarias',
    h1: ['Toda la funeraria en ', 'un solo sistema', '.'],
    lead: 'Planes, beneficiarios, cobranza en la calle, atención y finanzas trabajando juntos. Un sistema hecho para la rutina de una funeraria, en uso diario en una operación con más de una sede en Brasil.',
    chips: ['Planes y beneficiarios', 'Aplicación del cobrador', 'Varias sedes'],
    ctaPrimary: 'Quiero conocer el sistema', ctaSecondary: 'Ver lo que hace',
    pains: [
      ['Cartera dispersa', 'El contrato en un lugar, las cuotas en otro y el cobro llegando en papel. Nadie sabe con certeza quién está al día.'],
      ['Cobranza a ciegas', 'Sin el estado de la cuota a mano, el cobrador vuelve por el mismo cliente y la mora solo aparece a fin de mes.'],
      ['Cierre lento', 'Comisiones, caja y banco revisados a mano, uno por uno, cada vez que cambia el mes.'],
    ],
    modules: [
      ['Planes y contratos', 'Registro del titular y de los beneficiarios, carnet, reajuste e historial completo del contrato.'],
      ['Cobranza y cuotas', 'Cuotas con el estado de cada pago siempre actualizado, según los medios de pago que use tu empresa.'],
      ['Aplicación del cobrador', 'El cobrador recibe la ruta en el celular y registra el pago en el momento, en la puerta del cliente.'],
      ['Atención funeraria', 'Orden de servicio de la atención, con ítems, valores y lo que cubre el plan.'],
      ['Finanzas y caja', 'Caja por usuario, tesorería, conciliación con el extracto bancario y comisiones de vendedores y cobradores.'],
      ['WhatsApp y relación', 'Conversaciones con el cliente y recordatorios de cobro por WhatsApp, vinculados al registro.'],
    ],
    faq: [
      ['¿Qué es un sistema para funerarias?', 'Es un sistema de gestión que reúne en un solo lugar los planes funerarios, los beneficiarios, la cobranza de las cuotas, la atención y las finanzas de la funeraria. En el sistema de ApexVilla, el cobrador también trabaja desde la aplicación en el celular.'],
      ['¿El sistema sirve para una funeraria con varias sedes?', 'Sí. Cada sede tiene sus registros, cajas y usuarios, y la dirección sigue todas en el mismo sistema, con permisos por persona.'],
      ['¿Se pueden traer los datos del sistema que uso hoy?', 'Sí. En la implementación migramos contratos, beneficiarios y cuotas del sistema o de las planillas actuales y revisamos los totales antes de que el equipo empiece a usarlo.'],
      ['¿El cobrador puede registrar el pago en la calle?', 'Sí. La aplicación del cobrador muestra las cuotas de la ruta y registra el pago en el momento del cobro, sin volver a digitar todo en la oficina.'],
      ['¿Cuánto cuesta el sistema para funerarias?', 'El valor depende del número de sedes, de usuarios y de lo que haya que migrar. El diagnóstico es gratis y la propuesta llega con el valor cerrado.'],
    ],
    related: [['Sistema para Clínicas Estéticas', '/es/sistema-para-clinicas-esteticas/'], ['Sistema Financiero', '/es/sistema-financiero/']],
    closeTitle: '¿Quieres ver el sistema funcionando?', closeText: 'Te mostramos la rutina completa en una conversación, sin compromiso.',
    whatsapp: 'Hola!+Quiero+conocer+el+sistema+para+funerarias+de+ApexVilla',
  },

  // ────────────────────────────────────────────────────────────── Estética (pt)
  'sistema-para-clinica-de-estetica': {
    lang: 'pt-BR', slug: 'sistema-para-clinica-de-estetica', kind: 'estetica', mock: MOCK.estetica.pt,
    title: 'Sistema para Clínica de Estética: Agenda e Prontuário | ApexVilla',
    description: 'Sistema para clínica de estética: agendamento online, prontuário digital, acompanhamento da evolução e relacionamento com pacientes, com lembretes automáticos. Diagnóstico gratuito.',
    keywords: 'sistema para clínica de estética, software para clínica de estética, sistema de agendamento para clínica, prontuário digital estética, agenda online clínica estética, CRM para clínica de estética, Apex-Estética',
    appName: 'Apex-Estética', appCategory: 'HealthApplication',
    breadcrumb: 'Sistema para Clínica de Estética', eyebrow: 'Sistema para Clínica de Estética',
    h1: ['Agenda cheia, prontuário em dia, ', 'paciente que volta', '.'],
    lead: 'O Apex-Estética organiza a clínica do agendamento ao retorno: agenda online, prontuário digital, evolução do tratamento e lembretes automáticos para o paciente.',
    chips: ['Agenda online', 'Prontuário digital', 'Lembretes automáticos'],
    ctaPrimary: 'Quero conhecer o sistema', ctaSecondary: 'Ver o que ele faz',
    pains: [
      ['Agenda no caderno e no WhatsApp', 'Horário marcado em dois lugares, encaixe esquecido e paciente que chega sem ninguém saber.'],
      ['Faltas sem aviso', 'Sem lembrete, o paciente esquece e o horário fica vazio, sem tempo de encaixar outro.'],
      ['Histórico perdido', 'Ficha em papel, foto no celular de alguém e nenhuma visão da evolução do tratamento.'],
    ],
    modules: [
      ['Agendamento online', 'Agenda por profissional e por sala, com os horários livres visíveis para a recepção.'],
      ['Prontuário digital', 'Ficha do paciente, procedimentos realizados e anotações em um só lugar.'],
      ['Evolução do tratamento', 'Acompanhamento sessão a sessão, para mostrar ao paciente o caminho percorrido.'],
      ['Relacionamento com pacientes', 'Cadastro com histórico de atendimentos e contatos para acompanhar quem precisa retornar.'],
      ['Lembretes automáticos', 'Mensagem de confirmação antes do horário, para reduzir faltas e esquecimentos.'],
      ['Adaptação à sua clínica', 'Procedimentos, fichas e permissões ajustados ao jeito que a sua equipe trabalha.'],
    ],
    faq: [
      ['O que é um sistema para clínica de estética?', 'É um sistema que reúne a agenda, o prontuário dos pacientes e o relacionamento da clínica em um só lugar. O Apex-Estética, da ApexVilla, faz agendamento online, prontuário digital, acompanhamento da evolução e lembretes automáticos.'],
      ['O sistema envia lembrete para o paciente?', 'Sim. O sistema envia lembretes automáticos antes do horário marcado, para o paciente confirmar ou avisar que não vai.'],
      ['O prontuário fica guardado com segurança?', 'Sim. O acesso é por usuário e senha, com permissões por função, e os dados de saúde são tratados conforme a LGPD. Antes da implantação combinamos quem na clínica pode ver cada informação.'],
      ['Serve para clínica com mais de um profissional?', 'Sim. Cada profissional tem a sua agenda, e a recepção enxerga todas para marcar e encaixar.'],
      ['Quanto custa o sistema para clínica de estética?', 'O valor depende do tamanho da clínica e do que precisa ser adaptado. O diagnóstico é gratuito e a proposta vem com o valor fechado.'],
    ],
    related: [['Sistema Financeiro', '/sistema-financeiro/'], ['Sistema para Funerária', '/sistema-para-funeraria/']],
    closeTitle: 'Quer ver a agenda da sua clínica organizada?', closeText: 'Mostramos o sistema em uma conversa, sem compromisso.',
    whatsapp: 'Ol%C3%A1!+Quero+conhecer+o+sistema+para+cl%C3%ADnica+de+est%C3%A9tica+da+ApexVilla',
  },

  // ────────────────────────────────────────────────────────────── Estética (es)
  'es/sistema-para-clinicas-esteticas': {
    lang: 'es', slug: 'es/sistema-para-clinicas-esteticas', kind: 'estetica', mock: MOCK.estetica.es,
    title: 'Sistema para Clínicas Estéticas: Agenda e Historia Clínica | ApexVilla',
    description: 'Sistema para clínicas estéticas: agenda en línea, historia clínica digital, seguimiento de la evolución y relación con pacientes, con recordatorios automáticos. Diagnóstico gratis.',
    keywords: 'sistema para clínicas estéticas, software para clínica estética, sistema de citas para clínica, historia clínica digital estética, agenda en línea clínica estética, CRM para clínica estética, Apex-Estética',
    appName: 'Apex-Estética', appCategory: 'HealthApplication',
    breadcrumb: 'Sistema para Clínicas Estéticas', eyebrow: 'Sistema para Clínicas Estéticas',
    h1: ['Agenda llena, historia al día, ', 'paciente que vuelve', '.'],
    lead: 'Apex-Estética organiza la clínica de la cita al control: agenda en línea, historia clínica digital, evolución del tratamiento y recordatorios automáticos para el paciente.',
    chips: ['Agenda en línea', 'Historia clínica digital', 'Recordatorios automáticos'],
    ctaPrimary: 'Quiero conocer el sistema', ctaSecondary: 'Ver lo que hace',
    pains: [
      ['Agenda en el cuaderno y en WhatsApp', 'La cita anotada en dos lugares, un cupo olvidado y un paciente que llega sin que nadie lo sepa.'],
      ['Ausencias sin aviso', 'Sin recordatorio, el paciente olvida la cita y el horario queda vacío, sin tiempo de ocuparlo.'],
      ['Historial perdido', 'Ficha en papel, fotos en el celular de alguien y ninguna visión de la evolución del tratamiento.'],
    ],
    modules: [
      ['Agenda en línea', 'Agenda por profesional y por sala, con los horarios libres a la vista de la recepción.'],
      ['Historia clínica digital', 'Ficha del paciente, procedimientos realizados y notas en un solo lugar.'],
      ['Evolución del tratamiento', 'Seguimiento sesión a sesión, para mostrar al paciente el camino recorrido.'],
      ['Relación con pacientes', 'Registro con historial de atenciones y contactos para seguir a quien debe volver.'],
      ['Recordatorios automáticos', 'Mensaje de confirmación antes de la cita, para reducir ausencias y olvidos.'],
      ['Adaptación a tu clínica', 'Procedimientos, fichas y permisos ajustados a la forma en que trabaja tu equipo.'],
    ],
    faq: [
      ['¿Qué es un sistema para clínicas estéticas?', 'Es un sistema que reúne la agenda, la historia clínica de los pacientes y la relación de la clínica en un solo lugar. Apex-Estética, de ApexVilla, ofrece agenda en línea, historia clínica digital, seguimiento de la evolución y recordatorios automáticos.'],
      ['¿El sistema envía recordatorios al paciente?', 'Sí. El sistema envía recordatorios automáticos antes de la cita, para que el paciente confirme o avise que no asistirá.'],
      ['¿La historia clínica queda guardada con seguridad?', 'Sí. El acceso es por usuario y contraseña, con permisos por función. Antes de la implementación acordamos quién en la clínica puede ver cada información y las reglas de protección de datos de tu país.'],
      ['¿Sirve para una clínica con más de un profesional?', 'Sí. Cada profesional tiene su agenda, y la recepción ve todas para agendar y acomodar citas.'],
      ['¿Cuánto cuesta el sistema para clínicas estéticas?', 'El valor depende del tamaño de la clínica y de lo que haya que adaptar. El diagnóstico es gratis y la propuesta llega con el valor cerrado.'],
    ],
    related: [['Sistema Financiero', '/es/sistema-financiero/'], ['Sistema para Funerarias', '/es/sistema-para-funerarias/']],
    closeTitle: '¿Quieres ver la agenda de tu clínica ordenada?', closeText: 'Te mostramos el sistema en una conversación, sin compromiso.',
    whatsapp: 'Hola!+Quiero+conocer+el+sistema+para+cl%C3%ADnicas+est%C3%A9ticas+de+ApexVilla',
  },

  // ──────────────────────────────────────────────────────────── Financeiro (pt)
  'sistema-financeiro': {
    lang: 'pt-BR', slug: 'sistema-financeiro', kind: 'financeiro', mock: MOCK.financeiro.pt,
    title: 'Sistema Financeiro: Contratos, Financiamentos e Cobrança | Apex-Finanças',
    description: 'Apex-Finanças: sistema financeiro para controlar contratos e financiamentos, automatizar cobranças, calcular juros e acompanhar tudo em um painel único. Diagnóstico gratuito com a ApexVilla.',
    keywords: 'sistema financeiro, sistema de gestão financeira, sistema para financiamentos, sistema de cobrança automática, controle de contratos e parcelas, software de crédito e cobrança, cálculo de juros, Apex-Finanças',
    appName: 'Apex-Finanças', appCategory: 'FinanceApplication',
    breadcrumb: 'Sistema Financeiro', eyebrow: 'Sistema Financeiro · Apex-Finanças',
    h1: ['Contratos, parcelas e cobrança ', 'sob controle', '.'],
    lead: 'O Apex-Finanças reúne os contratos e financiamentos da empresa, calcula os juros, cobra de forma automática e mostra em um painel o que foi recebido e o que falta receber.',
    chips: ['Contratos e financiamentos', 'Cobrança automática', 'Painel único'],
    ctaPrimary: 'Quero conhecer o sistema', ctaSecondary: 'Ver o que ele faz',
    pains: [
      ['Parcelas em planilha', 'Cada contrato em uma aba, fórmula quebrada e ninguém confia no saldo que aparece.'],
      ['Cobrança que depende de lembrar', 'O aviso de vencimento sai quando alguém tem tempo, e o atraso cresce sem ninguém ver.'],
      ['Juros calculados à mão', 'Renegociar ou atualizar uma parcela vira conta de calculadora, com risco de erro a cada vez.'],
    ],
    modules: [
      ['Contratos e financiamentos', 'Cadastro do contrato, das parcelas e das condições, com o histórico de cada cliente.'],
      ['Cobrança automática', 'Avisos de vencimento e de atraso enviados pelo sistema, sem depender de alguém lembrar.'],
      ['Cálculo de juros', 'Juros e atualização das parcelas calculados pelas regras do contrato.'],
      ['Baixas e recebimentos', 'Registro de cada recebimento, com a situação da parcela atualizada na hora.'],
      ['Painel de acompanhamento', 'Recebido, a receber e em atraso em uma só tela, para decidir com o número certo.'],
      ['Adaptação ao seu negócio', 'Regras de juros, modelos de contrato e permissões ajustados à sua operação.'],
    ],
    faq: [
      ['O que é o Apex-Finanças?', 'É o sistema financeiro da ApexVilla para empresas que trabalham com contratos e financiamentos. Ele controla as parcelas, automatiza a cobrança, calcula os juros e mostra tudo em um painel único.'],
      ['O sistema calcula juros de parcelas em atraso?', 'Sim. As regras de juros do contrato ficam cadastradas e o sistema aplica o cálculo na atualização e na renegociação das parcelas.'],
      ['A cobrança é enviada automaticamente?', 'Sim. O sistema envia os avisos de vencimento e de atraso conforme a régua que a empresa definir.'],
      ['Dá para migrar os contratos que tenho em planilha?', 'Sim. Na implantação importamos os contratos e as parcelas e conferimos os saldos com você antes de começar a usar.'],
      ['Quanto custa o sistema financeiro?', 'O valor depende do volume de contratos e do que precisa ser adaptado. O diagnóstico é gratuito e a proposta vem com o valor fechado.'],
    ],
    related: [['Sistema para Funerária', '/sistema-para-funeraria/'], ['Sistema para Clínica de Estética', '/sistema-para-clinica-de-estetica/']],
    closeTitle: 'Quer enxergar o que tem a receber?', closeText: 'Mostramos o Apex-Finanças em uma conversa, sem compromisso.',
    whatsapp: 'Ol%C3%A1!+Quero+conhecer+o+Apex-Finan%C3%A7as',
  },

  // ──────────────────────────────────────────────────────────── Financiero (es)
  'es/sistema-financiero': {
    lang: 'es', slug: 'es/sistema-financiero', kind: 'financeiro', mock: MOCK.financeiro.es,
    title: 'Sistema Financiero: Contratos, Financiamientos y Cobranza | Apex-Finanzas',
    description: 'Apex-Finanzas: sistema financiero para controlar contratos y financiamientos, automatizar cobranzas, calcular intereses y seguir todo en un solo panel. Diagnóstico gratis con ApexVilla.',
    keywords: 'sistema financiero, sistema de gestión financiera, sistema para financiamientos, sistema de cobranza automática, control de contratos y cuotas, software de crédito y cobranza, cálculo de intereses, Apex-Finanzas',
    appName: 'Apex-Finanzas', appCategory: 'FinanceApplication',
    breadcrumb: 'Sistema Financiero', eyebrow: 'Sistema Financiero · Apex-Finanzas',
    h1: ['Contratos, cuotas y cobranza ', 'bajo control', '.'],
    lead: 'Apex-Finanzas reúne los contratos y financiamientos de la empresa, calcula los intereses, cobra de forma automática y muestra en un panel lo cobrado y lo que falta por cobrar.',
    chips: ['Contratos y financiamientos', 'Cobranza automática', 'Un solo panel'],
    ctaPrimary: 'Quiero conocer el sistema', ctaSecondary: 'Ver lo que hace',
    pains: [
      ['Cuotas en planillas', 'Cada contrato en una hoja, una fórmula rota y nadie confía en el saldo que aparece.'],
      ['Cobranza que depende de la memoria', 'El aviso de vencimiento sale cuando alguien tiene tiempo, y la mora crece sin que nadie la vea.'],
      ['Intereses calculados a mano', 'Renegociar o actualizar una cuota se vuelve una cuenta de calculadora, con riesgo de error cada vez.'],
    ],
    modules: [
      ['Contratos y financiamientos', 'Registro del contrato, de las cuotas y de las condiciones, con el historial de cada cliente.'],
      ['Cobranza automática', 'Avisos de vencimiento y de mora enviados por el sistema, sin depender de la memoria de nadie.'],
      ['Cálculo de intereses', 'Intereses y actualización de las cuotas calculados según las reglas del contrato.'],
      ['Pagos recibidos', 'Registro de cada pago, con el estado de la cuota actualizado al instante.'],
      ['Panel de seguimiento', 'Cobrado, por cobrar y en mora en una sola pantalla, para decidir con el número correcto.'],
      ['Adaptación a tu negocio', 'Reglas de interés, modelos de contrato y permisos ajustados a tu operación.'],
    ],
    faq: [
      ['¿Qué es Apex-Finanzas?', 'Es el sistema financiero de ApexVilla para empresas que trabajan con contratos y financiamientos. Controla las cuotas, automatiza la cobranza, calcula los intereses y muestra todo en un solo panel.'],
      ['¿El sistema calcula intereses de cuotas en mora?', 'Sí. Las reglas de interés del contrato quedan registradas y el sistema aplica el cálculo al actualizar y al renegociar las cuotas.'],
      ['¿La cobranza se envía automáticamente?', 'Sí. El sistema envía los avisos de vencimiento y de mora según la secuencia que defina la empresa.'],
      ['¿Se pueden migrar los contratos que tengo en planillas?', 'Sí. En la implementación importamos los contratos y las cuotas y revisamos los saldos contigo antes de empezar a usarlo.'],
      ['¿Cuánto cuesta el sistema financiero?', 'El valor depende del volumen de contratos y de lo que haya que adaptar. El diagnóstico es gratis y la propuesta llega con el valor cerrado.'],
    ],
    related: [['Sistema para Funerarias', '/es/sistema-para-funerarias/'], ['Sistema para Clínicas Estéticas', '/es/sistema-para-clinicas-esteticas/']],
    closeTitle: '¿Quieres ver lo que tienes por cobrar?', closeText: 'Te mostramos Apex-Finanzas en una conversación, sin compromiso.',
    whatsapp: 'Hola!+Quiero+conocer+Apex-Finanzas',
  },
};
