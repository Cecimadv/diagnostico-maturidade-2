import { useState, useEffect } from 'react';
import { CheckCircle2, Circle, ArrowRight, ArrowLeft, BarChart3, AlertCircle, TrendingUp, FileText, Mail } from 'lucide-react';

export default function DiagnosticoMaturidade() {
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userWhatsApp, setUserWhatsApp] = useState('');
  const [showNameInput, setShowNameInput] = useState(true);
  const [emailSent, setEmailSent] = useState(false);
  const [dataSaved, setDataSaved] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
    script.async = true;
    script.onload = () => {
      window.emailjs.init('DLwUZ8eN5-oClwTAn');
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const sections = [
    {
      id: 'estrutura',
      title: '1. Estrutura Jurídica e Formalização',
      description: 'Avalia se seu negócio tem base legal clara e se você entende as implicações das escolhas feitas.',
      insight: 'Estrutura jurídica não é burocracia — é a base que define se seu negócio aguenta crescer ou se vai quebrar no primeiro conflito.',
      questions: [
        'Reviso se meu CNPJ continua adequado para o meu faturamento e tipo de atividade?',
        'Consulto meu contrato social quando preciso tomar decisões importantes sobre o negócio?',
        'Verifico se estou cumprindo minhas obrigações fiscais e tributárias nos prazos corretos?',
        'Quando tenho sócios, reviso se está claro (no papel) quem decide o quê e como dividimos responsabilidades?',
        'Busco entender as diferenças legais antes de decidir como vou contratar alguém (CLT, PJ, parceria)?',
        'Mantenho minha documentação empresarial organizada e acessível quando preciso?'
      ]
    },
    {
      id: 'contratos',
      title: '2. Relações Contratuais',
      description: 'Avalia se suas relações comerciais têm limites claros e documentados.',
      insight: 'Conflitos com clientes não começam quando ele reclama — começam quando a relação não tinha limites claros desde o início.',
      questions: [
        'Formalizo por escrito (contrato ou documento) os acordos com meus clientes?',
        'Deixo claro nos meus contratos o que está incluso, o que é extra, prazos e condições de pagamento?',
        'Defino por escrito o que acontece em situações como atraso de pagamento, cancelamento ou mudanças no escopo?',
        'Quando aceito um trabalho por WhatsApp ou conversa informal, formalizo depois por escrito?',
        'Documento os acordos e responsabilidades quando trabalho com fornecedores ou parceiros estratégicos?',
        'Mantenho registros organizados das aprovações, alterações e combinados feitos durante os projetos?'
      ]
    },
    {
      id: 'pessoas',
      title: '3. Gestão de Pessoas e Relações de Trabalho',
      description: 'Avalia se suas contratações são estruturadas ou improvisadas.',
      insight: 'Processo trabalhista não começa quando o ex-funcionário entra na Justiça — começa quando você contratou no improviso, sem contrato claro.',
      questions: [
        'Defino por escrito (contrato) a natureza da relação de trabalho antes de começar (CLT, PJ, parceria)?',
        'Estabeleço e documento expectativas claras sobre horários, entregas e responsabilidades desde o início?',
        'Registro formalmente aprovações, feedbacks e mudanças no trabalho de quem colabora comigo?',
        'Mantenho documentação que comprove o que foi combinado com as pessoas que trabalham comigo?',
        'Busco orientação antes de contratar para entender as implicações legais de cada modelo de contratação?',
        'Reviso periodicamente se as relações de trabalho continuam adequadas à forma como foram estruturadas?'
      ]
    },
    {
      id: 'dados',
      title: '4. Proteção de Dados e Propriedade Intelectual',
      description: 'Avalia se você protege o que cria e os dados que coleta.',
      insight: 'LGPD não é "paranoia de grande empresa". Qualquer negócio que coleta dados pode ser multado — e a multa é pesada.',
      questions: [
        'Reviso quais dados dos meus clientes estou coletando e se realmente preciso deles?',
        'Mantenho atualizadas e acessíveis as políticas de privacidade do meu negócio?',
        'Organizo e protejo adequadamente os dados que coleto (armazenamento seguro, backups)?',
        'Registro e documento meus processos, métodos e conteúdos autorais de forma organizada?',
        'Avalio o que posso compartilhar publicamente sobre meu método sem comprometer minha propriedade intelectual?',
        'Estabeleço acordos de confidencialidade quando compartilho informações sensíveis com parceiros ou fornecedores?'
      ]
    },
    {
      id: 'decisao',
      title: '5. Tomada de Decisão e Consciência Empresarial',
      description: 'Avalia se você decide com clareza ou no improviso.',
      insight: 'A diferença entre um negócio sólido e um frágil não é o tamanho — é a consciência do dono sobre o que ele construiu.',
      questions: [
        'Avalio as implicações legais e contratuais antes de aceitar novos projetos ou clientes?',
        'Consulto meus contratos, acordos e documentos quando preciso resolver conflitos ou dúvidas?',
        'Busco orientação profissional quando não tenho clareza sobre questões legais ou estruturais do negócio?',
        'Planejo minhas decisões estratégicas com antecedência, em vez de reagir apenas a problemas que surgem?',
        'Analiso os cuidados legais necessários quando penso em crescer (contratar, expandir, mudar modelo)?',
        'Reviso periodicamente se a estrutura do meu negócio ainda está adequada para o momento atual?'
      ]
    }
  ];

  const handleAnswer = (questionIndex, value) => {
    setAnswers({
      ...answers,
      [`${sections[currentSection].id}_${questionIndex}`]: value
    });
  };

  const getSectionScore = (sectionId) => {
    const sectionAnswers = Object.keys(answers)
      .filter(key => key.startsWith(sectionId))
      .map(key => answers[key]);
    
    const score = sectionAnswers.reduce((sum, answer) => {
      if (typeof answer === 'number') {
        return sum + answer;
      }
      return sum;
    }, 0);
    
    return score;
  };

  const getUnknownCount = (sectionId) => {
    const sectionAnswers = Object.keys(answers)
      .filter(key => key.startsWith(sectionId))
      .map(key => answers[key]);
    
    return sectionAnswers.filter(a => a === 'unknown').length;
  };

  const getNotApplicableCount = (sectionId) => {
    const sectionAnswers = Object.keys(answers)
      .filter(key => key.startsWith(sectionId))
      .map(key => answers[key]);
    
    return sectionAnswers.filter(a => a === 'notApplicable').length;
  };

  const getTotalUnknown = () => {
    return Object.values(answers).filter(a => a === 'unknown').length;
  };

  const getTotalNotApplicable = () => {
    return Object.values(answers).filter(a => a === 'notApplicable').length;
  };

  const getStageInfo = (score) => {
    if (score <= 2) {
      return {
        stage: 'Improviso Total',
        color: 'bg-red-500',
        textColor: 'text-red-700',
        bgColor: 'bg-red-50',
        icon: '🔴',
        message: 'Seu negócio funciona no "vai dando certo" — mas está extremamente vulnerável.',
        priority: 'Começar do básico — entender o que você tem hoje e organizar o mínimo para não criar mais passivos.'
      };
    } else if (score <= 3.5) {
      return {
        stage: 'Estrutura Parcial',
        color: 'bg-orange-500',
        textColor: 'text-orange-700',
        bgColor: 'bg-orange-50',
        icon: '🟠',
        message: 'Você já faz algumas coisas certas, mas ainda tem lacunas grandes.',
        priority: 'Identificar as áreas críticas que estão frágeis e estruturar antes que vire problema.'
      };
    } else if (score <= 5) {
      return {
        stage: 'Consciência em Construção',
        color: 'bg-yellow-500',
        textColor: 'text-yellow-700',
        bgColor: 'bg-yellow-50',
        icon: '🟡',
        message: 'Seu negócio tem estrutura razoável e você já entende boa parte do que acontece.',
        priority: 'Refinar o que já existe e preparar o negócio para crescer com segurança.'
      };
    } else {
      return {
        stage: 'Negócio Estruturado',
        color: 'bg-green-500',
        textColor: 'text-green-700',
        bgColor: 'bg-green-50',
        icon: '🟢',
        message: 'Parabéns! Você tem clareza sobre seu negócio e estrutura sólida.',
        priority: 'Manter a maturidade, revisar periodicamente e adaptar conforme o negócio cresce.'
      };
    }
  };

  const isCurrentSectionComplete = () => {
    const section = sections[currentSection];
    return section.questions.every((_, index) => 
      answers[`${section.id}_${index}`] !== undefined
    );
  };

  const allSectionsComplete = () => {
    return sections.every(section => 
      section.questions.every((_, index) => 
        answers[`${section.id}_${index}`] !== undefined
      )
    );
  };

  const sendEmailAndSaveData = async () => {
    setIsSending(true);
    
    const resultsData = {
      nome: userName,
      email: userEmail,
      whatsapp: userWhatsApp,
      estrutura: getSectionScore('estrutura').toFixed(1),
      contratos: getSectionScore('contratos').toFixed(1),
      pessoas: getSectionScore('pessoas').toFixed(1),
      dados: getSectionScore('dados').toFixed(1),
      decisao: getSectionScore('decisao').toFixed(1),
      desconhecidos: getTotalUnknown(),
      naoAplica: getTotalNotApplicable(),
      data: new Date().toLocaleString('pt-BR')
    };

    try {
      await fetch('https://script.google.com/macros/s/AKfycbxcXqQNIQnO1dAGG-XVLXD8OTeTHIzxdyOlF46xYhooBvdllZPtInn3fPd3OD3Jv8GHiQ/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resultsData)
      });
      setDataSaved(true);
    } catch (error) {
      console.error('Erro ao salvar no Google Sheets:', error);
    }

    try {
      const emailjs = window.emailjs;
      
      if (emailjs) {
        await emailjs.send(
          'service_3y87ffc',
          'template_2unpnzt',
          {
            to_name: userName,
            to_email: userEmail,
            user_name: userName,
            user_whatsapp: userWhatsApp,
            score_estrutura: resultsData.estrutura,
            score_contratos: resultsData.contratos,
            score_pessoas: resultsData.pessoas,
            score_dados: resultsData.dados,
            score_decisao: resultsData.decisao,
            total_desconhecidos: resultsData.desconhecidos,
            reply_to: userEmail
          },
          'DLwUZ8eN5-oClwTAn'
        );
        setEmailSent(true);
      }
    } catch (error) {
      console.error('Erro ao enviar email:', error);
    }

    setIsSending(false);
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (allSectionsComplete()) {
      setShowResults(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      sendEmailAndSaveData();
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const startDiagnostic = () => {
    if (userName.trim() && userEmail.trim() && userWhatsApp.trim()) {
      setShowNameInput(false);
    }
  };

  const isValidEmail = (email) => {
    return email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  };

  const formatWhatsApp = (value) => {
    const numbers = value.replace(/\D/g, '');
    
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  };

  const handleWhatsAppChange = (e) => {
    const formatted = formatWhatsApp(e.target.value);
    setUserWhatsApp(formatted);
  };

  const canStartDiagnostic = () => {
    return userName.trim() && 
           isValidEmail(userEmail) && 
           userWhatsApp.replace(/\D/g, '').length >= 10;
  };

  if (showNameInput) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 sm:p-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12">
            <div className="text-center mb-8">
              <FileText className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Diagnóstico de Maturidade Empresarial
              </h1>
              <p className="text-lg text-gray-600 mb-2">
                Descubra onde seu negócio está vulnerável antes que isso se torne um problema
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-8 rounded-r-lg">
              <h3 className="font-bold text-blue-900 mb-2">Por que fazer este diagnóstico?</h3>
              <p className="text-blue-800 text-sm leading-relaxed mb-3">
                A maioria dos problemas jurídicos e financeiros não começam no momento da crise — 
                eles começam muito antes, nas decisões tomadas no improviso. Este diagnóstico 
                avalia sua <strong>consciência empresarial</strong> — sua capacidade de enxergar 
                o próprio negócio com clareza.
              </p>
              <p className="text-blue-800 text-sm leading-relaxed">
                <strong>Como responder:</strong> Para cada afirmação, indique com que frequência 
                você faz aquilo (Sempre, Quase sempre, Às vezes, Raramente, Nunca). Se você não 
                souber responder, escolha "Não sei" com honestidade — isso revela exatamente onde 
                você está tomando decisões no escuro.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700">Em que estágio de maturidade seu negócio se encontra</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700">Quais áreas estão frágeis e por quê</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700">Quais riscos você está criando sem perceber</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700">Por onde começar a estruturar de forma estratégica</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Como prefere ser chamado(a)? *
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && canStartDiagnostic() && startDiagnostic()}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seu melhor e-mail *
                </label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    userEmail && !isValidEmail(userEmail) ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  onKeyPress={(e) => e.key === 'Enter' && canStartDiagnostic() && startDiagnostic()}
                />
                {userEmail && !isValidEmail(userEmail) && (
                  <p className="text-red-600 text-xs mt-1">Por favor, insira um e-mail válido</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seu WhatsApp (com DDD) *
                </label>
                <input
                  type="tel"
                  value={userWhatsApp}
                  onChange={handleWhatsAppChange}
                  placeholder="(11) 99999-9999"
                  maxLength="15"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    userWhatsApp && userWhatsApp.replace(/\D/g, '').length < 10 ? 'border-yellow-300 bg-yellow-50' : 'border-gray-300'
                  }`}
                  onKeyPress={(e) => e.key === 'Enter' && canStartDiagnostic() && startDiagnostic()}
                />
                {userWhatsApp && userWhatsApp.replace(/\D/g, '').length < 10 && (
                  <p className="text-yellow-700 text-xs mt-1">Digite o DDD + número completo</p>
                )}
                <p className="text-gray-500 text-xs mt-1">
                  Onde enviaremos sua análise personalizada
                </p>
              </div>
              
              <button
                onClick={startDiagnostic}
                disabled={!canStartDiagnostic()}
                className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Começar Diagnóstico
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <p className="text-xs text-gray-500 text-center">
                Seus dados estão protegidos e serão usados apenas para enviar sua análise personalizada
              </p>
            </div>

            <p className="text-xs text-gray-500 text-center mt-6">
              ⏱️ Tempo estimado: 5-7 minutos
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const sectionScores = sections.map(section => ({
      ...section,
      score: getSectionScore(section.id)
    }));

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12">
            <div className="text-center mb-8">
              <BarChart3 className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                Seu Resultado, {userName}
              </h1>
              <p className="text-gray-600">
                Diagnóstico de Maturidade Empresarial
              </p>
              
              {isSending && (
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3 inline-flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span className="text-sm text-blue-800">Salvando seus dados e enviando resultado por e-mail...</span>
                </div>
              )}
              
              {!isSending && (emailSent || dataSaved) && (
                <div className="mt-4 space-y-2">
                  {emailSent && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 inline-flex items-center gap-2">
                      <Mail className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-800">✓ Resultado enviado para {userEmail}</span>
                    </div>
                  )}
                  {dataSaved && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 inline-flex items-center gap-2 ml-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-800">✓ Dados salvos com sucesso</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Resultado por Dimensão</h2>
              <div className="space-y-6">
                {sectionScores.map((section) => {
                  const stageInfo = getStageInfo(section.score);
                  const percentage = (section.score / 6) * 100;
                  
                  return (
                    <div key={section.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900">{section.title}</h3>
                        <div className="flex items-center gap-2 flex-wrap justify-end">
                          {getNotApplicableCount(section.id) > 0 && (
                            <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium">
                              {getNotApplicableCount(section.id)} N/A
                            </span>
                          )}
                          {getUnknownCount(section.id) > 0 && (
                            <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                              {getUnknownCount(section.id)} "Não sei"
                            </span>
                          )}
                          <span className="text-2xl font-bold text-gray-900">
                            {section.score.toFixed(1)}/6
                          </span>
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div 
                            className={`h-full ${stageInfo.color} transition-all duration-500`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className={`${stageInfo.bgColor} ${stageInfo.textColor} px-4 py-2 rounded-lg text-sm font-medium`}>
                        {stageInfo.icon} {stageInfo.stage}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Análise Geral do Seu Negócio</h2>
              
              {sectionScores.map((section) => {
                const stageInfo = getStageInfo(section.score);
                
                return (
                  <div key={section.id} className={`${stageInfo.bgColor} border-l-4 ${stageInfo.color.replace('bg-', 'border-')} p-6 rounded-r-lg mb-6`}>
                    <h3 className={`font-bold ${stageInfo.textColor} mb-2`}>
                      {section.title}
                    </h3>
                    <p className={`${stageInfo.textColor} mb-3 text-sm`}>
                      {stageInfo.message}
                    </p>
                    <div className={`${stageInfo.textColor} text-sm`}>
                      <strong>Prioridade:</strong> {stageInfo.priority}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-8 mb-8">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-blue-900 text-xl mb-3">
                    O que este diagnóstico revelou
                  </h3>
                  
                  {getTotalUnknown() >= 8 && (
                    <div className="bg-amber-100 border-l-4 border-amber-500 p-4 mb-4 rounded-r">
                      <p className="text-amber-900 font-semibold mb-2">
                        ⚠️ Alerta: Falta de Consciência Crítica
                      </p>
                      <p className="text-amber-800 text-sm">
                        Você respondeu "Não Sei" em <strong>{getTotalUnknown()} perguntas</strong>. 
                        Isso não é ruim — é revelador. Significa que você está tomando decisões 
                        no escuro em áreas críticas do seu negócio. Este é exatamente o problema 
                        que a consciência empresarial resolve: fazer você enxergar o que ainda 
                        não está vendo.
                      </p>
                    </div>
                  )}
                  
                  <p className="text-blue-800 mb-4 leading-relaxed">
                    {userName}, este diagnóstico mostrou <strong>onde você está</strong> — mas 
                    para saber <strong>por onde começar a estruturar</strong> de forma estratégica, 
                    você precisa de uma análise personalizada do seu negócio.
                  </p>
                  <p className="text-blue-800 leading-relaxed">
                    Problemas jurídicos não são eventos isolados — são sintomas de estrutura frágil. 
                    E a diferença entre um negócio sólido e um frágil não é o tamanho, é a 
                    <strong> consciência</strong> do dono sobre o que ele construiu.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 sm:p-10 text-white text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4" />
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Próximo Passo: Diagnóstico Personalizado
              </h2>
              <p className="text-lg mb-6 text-blue-50">
                Agora que você sabe onde está, vamos analisar juntos o seu negócio. 
                Vou te mostrar exatamente o que você ainda não está enxergando, quais 
                áreas precisam de atenção prioritária e por onde começar a estruturar — 
                sem juridiquês, sem enrolação, com foco no que realmente protege e faz crescer.
              </p>
              
              <div className="bg-white/10 backdrop-blur rounded-lg p-6 mb-6">
                <p className="text-xl font-bold mb-2">Agende seu diagnóstico personalizado:</p>
                <p className="text-blue-100 mb-4">
                  Vou analisar seu resultado específico e te dar orientações práticas 
                  sobre como sair do improviso e construir consciência empresarial real.
                </p>
              </div>

              <a
                href={`https://wa.me/5561991337108?text=${encodeURIComponent(
                  `Olá, Anna! Acabei de fazer o Diagnóstico de Maturidade Empresarial.\n\n` +
                  `📋 MEUS DADOS:\n` +
                  `Nome: ${userName}\n` +
                  `E-mail: ${userEmail}\n` +
                  `WhatsApp: ${userWhatsApp}\n\n` +
                  `📊 MEUS RESULTADOS:\n` +
                  `• Estrutura Jurídica: ${getSectionScore('estrutura').toFixed(1)}/6\n` +
                  `• Relações Contratuais: ${getSectionScore('contratos').toFixed(1)}/6\n` +
                  `• Gestão de Pessoas: ${getSectionScore('pessoas').toFixed(1)}/6\n` +
                  `• Proteção de Dados: ${getSectionScore('dados').toFixed(1)}/6\n` +
                  `• Tomada de Decisão: ${getSectionScore('decisao').toFixed(1)}/6\n\n` +
                  `Gostaria de agendar uma análise personalizada para entender por onde começar a estruturar meu negócio.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-blue-50 transition-colors text-lg"
              >
                📱 Agendar via WhatsApp
              </a>

              <p className="text-sm text-blue-100 mt-4">
                Respondo pessoalmente em até 24h úteis
              </p>
            </div>

            <div className="text-center mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-1">
                Anna Carolina Cecim | Advocacia Empresarial Estratégica
              </p>
              <p className="text-sm text-gray-500 italic mb-3">
                Fazendo empresários enxergarem o próprio negócio com clareza
              </p>
              <a 
                href="https://instagram.com/annacecim" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                @annacecim
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const section = sections[currentSection];
  const progress = ((currentSection + 1) / sections.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Dimensão {currentSection + 1} de {sections.length}
            </span>
            <span className="text-sm font-medium text-gray-700">
              {Math.round(progress)}% completo
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              {section.title}
            </h2>
            <p className="text-gray-600 mb-4">
              {section.description}
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg mb-4">
              <p className="text-sm text-blue-900">
                <strong>💡 Por que isso importa:</strong> {section.insight}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-xs text-gray-600 mb-2 font-medium">Legenda de frequência:</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded">🟢 Sempre (100%)</span>
                <span className="bg-lime-100 text-lime-800 px-2 py-1 rounded">🟢 Quase sempre (75%)</span>
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">🟡 Às vezes (50%)</span>
                <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">🟠 Raramente (25%)</span>
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded">🔴 Nunca (0%)</span>
                <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded">❓ Não sei</span>
                <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded">➖ Não se aplica</span>
              </div>
            </div>
          </div>

          <div className="space-y-6 mb-8">
            {section.questions.map((question, index) => {
              const answerId = `${section.id}_${index}`;
              const answer = answers[answerId];
              
              return (
                <div 
                  key={index}
                  className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors"
                >
                  <p className="text-gray-900 mb-4 font-medium">
                    {question}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <button
                      onClick={() => handleAnswer(index, 1)}
                      className={`py-3 px-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                        answer === 1
                          ? 'bg-green-600 text-white shadow-lg ring-2 ring-green-400'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {answer === 1 && <CheckCircle2 className="w-4 h-4 inline mr-1" />}
                      Sempre
                    </button>
                    <button
                      onClick={() => handleAnswer(index, 0.75)}
                      className={`py-3 px-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                        answer === 0.75
                          ? 'bg-lime-500 text-white shadow-lg ring-2 ring-lime-400'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {answer === 0.75 && <CheckCircle2 className="w-4 h-4 inline mr-1" />}
                      Quase sempre
                    </button>
                    <button
                      onClick={() => handleAnswer(index, 0.5)}
                      className={`py-3 px-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                        answer === 0.5
                          ? 'bg-yellow-500 text-white shadow-lg ring-2 ring-yellow-400'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {answer === 0.5 && <CheckCircle2 className="w-4 h-4 inline mr-1" />}
                      Às vezes
                    </button>
                    <button
                      onClick={() => handleAnswer(index, 0.25)}
                      className={`py-3 px-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                        answer === 0.25
                          ? 'bg-orange-500 text-white shadow-lg ring-2 ring-orange-400'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {answer === 0.25 && <CheckCircle2 className="w-4 h-4 inline mr-1" />}
                      Raramente
                    </button>
                    <button
                      onClick={() => handleAnswer(index, 0)}
                      className={`py-3 px-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                        answer === 0
                          ? 'bg-red-600 text-white shadow-lg ring-2 ring-red-400'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {answer === 0 && <CheckCircle2 className="w-4 h-4 inline mr-1" />}
                      Nunca
                    </button>
                    <button
                      onClick={() => handleAnswer(index, 'unknown')}
                      className={`py-3 px-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                        answer === 'unknown'
                          ? 'bg-gray-600 text-white shadow-lg ring-2 ring-gray-400'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {answer === 'unknown' && <CheckCircle2 className="w-4 h-4 inline mr-1" />}
                      Não sei
                    </button>
                    <button
                      onClick={() => handleAnswer(index, 'notApplicable')}
                      className={`py-3 px-3 rounded-lg font-semibold transition-all text-sm sm:text-base col-span-2 sm:col-span-3 ${
                        answer === 'notApplicable'
                          ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-400'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {answer === 'notApplicable' && <CheckCircle2 className="w-4 h-4 inline mr-1" />}
                      Não se aplica ao meu negócio
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentSection === 0}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Anterior
            </button>
            
            <button
              onClick={handleNext}
              disabled={!isCurrentSectionComplete()}
              className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {currentSection === sections.length - 1 ? 'Ver Resultado' : 'Próxima Dimensão'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {!isCurrentSectionComplete() && (
            <p className="text-sm text-gray-500 text-center mt-4">
              Responda todas as perguntas para continuar
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
