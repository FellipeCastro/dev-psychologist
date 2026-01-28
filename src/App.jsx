import { useState } from "react";
import {
    FaInstagram,
    FaWhatsapp,
    FaPhone,
    FaEnvelope,
    FaBars,
    FaTimes,
    FaHeart,
    FaLeaf,
    FaComments,
    FaBrain,
    FaHandHoldingHeart,
    FaCalendarAlt,
    FaStar,
    FaCheckCircle,
    FaUserFriends,
    FaArrowRight,
    FaQuoteLeft,
} from "react-icons/fa";

import psicologaImg from "./assets/psicologa-home.jpg";

const App = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [hoveredSpecialty, setHoveredSpecialty] = useState(null);

    const phone = "11999999999";

    // Especialidades
    const specialties = [
        {
            id: 1,
            icon: "🧠",
            title: "Ansiedade",
            description:
                "Estratégias para gerenciar preocupações excessivas e encontrar equilíbrio emocional",
            color: "border-l-4 border-violet-500",
            bg: "bg-violet-50",
        },
        {
            id: 2,
            icon: "💔",
            title: "Relacionamentos",
            description:
                "Autoconhecimento e habilidades para construir conexões mais saudáveis",
            color: "border-l-4 border-rose-500",
            bg: "bg-rose-50",
        },
        {
            id: 3,
            icon: "🌱",
            title: "Autoestima",
            description: "Desenvolvimento de autoconfiança e aceitação pessoal",
            color: "border-l-4 border-emerald-500",
            bg: "bg-emerald-50",
        },
        {
            id: 4,
            icon: "⚖️",
            title: "Estresse",
            description:
                "Ferramentas para lidar com pressões diárias e encontrar serenidade",
            color: "border-l-4 border-amber-500",
            bg: "bg-amber-50",
        },
    ];

    // Abordagens terapêuticas
    const approaches = [
        {
            icon: <FaBrain className="text-2xl" />,
            title: "Terapia Cognitivo-Comportamental",
            description:
                "Foco na relação entre pensamentos, emoções e comportamentos",
        },
        {
            icon: <FaHeart className="text-2xl" />,
            title: "Abordagem Humanista",
            description:
                "Valorização da experiência subjetiva e do potencial humano",
        },
        {
            icon: <FaLeaf className="text-2xl" />,
            title: "Mindfulness",
            description:
                "Práticas de atenção plena para presença e consciência",
        },
        {
            icon: <FaUserFriends className="text-2xl" />,
            title: "Terapia de Aceitação e Compromisso",
            description: "Valores pessoais e flexibilidade psicológica",
        },
    ];

    // Depoimentos
    const testimonials = [
        {
            name: "Juliana M.",
            age: 32,
            duration: "6 meses de terapia",
            quote: "Encontrar um espaço seguro para me entender melhor foi transformador. Aprendi a lidar com minha ansiedade de forma mais leve.",
            improvement: "Redução de 70% nos sintomas de ansiedade",
            color: "bg-rose-100",
        },
        {
            name: "Ricardo S.",
            age: 41,
            duration: "8 meses de terapia",
            quote: "Como homem, sempre foi difícil falar sobre sentimentos. Aqui encontrei acolhimento sem julgamentos e aprendi a expressar minhas emoções.",
            improvement: "Melhora significativa nos relacionamentos",
            color: "bg-violet-100",
        },
        {
            name: "Camila R.",
            age: 28,
            duration: "4 meses de terapia",
            quote: "A terapia me ajudou a reconstruir minha autoestima depois de um término difícil. Hoje me sinto mais forte e completa.",
            improvement: "Aumento da autoconfiança e autoestima",
            color: "bg-emerald-100",
        },
    ];

    // FAQ
    const faq = [
        {
            question: "Como sei se preciso de terapia?",
            answer: "Se você está enfrentando dificuldades emocionais, estresse persistente, padrões repetitivos que causam sofrimento ou busca autoconhecimento, a terapia pode ajudar.",
        },
        {
            question: "Quantas sessões são necessárias?",
            answer: "Cada jornada é única. Algumas pessoas sentem melhoras significativas em poucas sessões, outras preferem um acompanhamento mais longo. Definimos juntos.",
        },
        {
            question: "As sessões são online ou presencial?",
            answer: "Ofereço ambas as modalidades. Você escolhe o que se sente mais confortável. A eficácia é a mesma.",
        },
        {
            question: "É confidencial?",
            answer: "Sim. O sigilo é garantido por lei e por ética profissional. Este é um espaço seguro para você.",
        },
    ];

    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Header Minimalista */}
            <header className="fixed top-0 left-0 right-0 z-50 px-6 py-5 bg-white/90 backdrop-blur-sm border-b border-gray-100">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-linear-to-br from-rose-400 to-rose-600 rounded-full flex items-center justify-center">
                            <FaHeart className="text-white text-sm" />
                        </div>
                        <div>
                            <div className="text-lg font-semibold text-gray-900">
                                Dra. Carolina Mendes
                            </div>
                            <div className="text-xs text-rose-600">
                                Psicóloga Clínica • CRP 06/123456
                            </div>
                        </div>
                    </div>

                    <nav className="hidden md:flex items-center gap-8">
                        <a
                            href="#especialidades"
                            className="text-gray-600 hover:text-rose-600 text-sm font-medium transition-colors"
                        >
                            Especialidades
                        </a>
                        <a
                            href="#abordagem"
                            className="text-gray-600 hover:text-rose-600 text-sm font-medium transition-colors"
                        >
                            Abordagem
                        </a>
                        <a
                            href="#depoimentos"
                            className="text-gray-600 hover:text-rose-600 text-sm font-medium transition-colors"
                        >
                            Depoimentos
                        </a>
                        <a
                            href="#faq"
                            className="text-gray-600 hover:text-rose-600 text-sm font-medium transition-colors"
                        >
                            Dúvidas
                        </a>
                        <a
                            href={`https://wa.me/${phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-linear-to-r from-rose-500 to-rose-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-rose-200 transition-all"
                        >
                            Agendar Sessão
                        </a>
                    </nav>

                    <button
                        className="md:hidden text-gray-600"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? (
                            <FaTimes size={24} />
                        ) : (
                            <FaBars size={24} />
                        )}
                    </button>
                </div>

                {menuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 md:hidden">
                        <div className="px-6 py-4 space-y-4">
                            <a
                                href="#especialidades"
                                className="block text-gray-600 hover:text-rose-600 py-2"
                            >
                                Especialidades
                            </a>
                            <a
                                href="#abordagem"
                                className="block text-gray-600 hover:text-rose-600 py-2"
                            >
                                Abordagem
                            </a>
                            <a
                                href="#depoimentos"
                                className="block text-gray-600 hover:text-rose-600 py-2"
                            >
                                Depoimentos
                            </a>
                            <a
                                href="#faq"
                                className="block text-gray-600 hover:text-rose-600 py-2"
                            >
                                Dúvidas
                            </a>
                            <a
                                href={`https://wa.me/${phone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block bg-linear-to-r from-rose-500 to-rose-600 text-white px-4 py-3 rounded-full text-center font-medium"
                            >
                                Agendar Sessão
                            </a>
                        </div>
                    </div>
                )}
            </header>

            {/* Hero - Layout Orgânico */}
            <section className="pt-32 pb-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-2/3 bg-linear-to-br from-rose-50 to-rose-50 rounded-full -translate-y-1/3 translate-x-1/3"></div>
                <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-linear-to-tr from-emerald-50 to-amber-50 rounded-full translate-y-1/2 -translate-x-1/4"></div>

                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-700">
                                <FaHandHoldingHeart className="text-rose-600" />
                                <span className="text-sm font-medium">
                                    Acolhimento sem julgamentos
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-6xl font-light leading-tight">
                                Um espaço seguro
                                <br />
                                para seu
                                <span className="font-semibold text-transparent bg-clip-text bg-linear-to-r from-rose-600 to-rose-500">
                                    {" "}
                                    cuidado emocional
                                </span>
                            </h1>

                            <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
                                Psicoterapia individual com abordagem
                                humanizada. Juntos, criamos um ambiente
                                acolhedor para seu desenvolvimento pessoal e
                                bem-estar emocional.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href={`https://wa.me/${phone}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative overflow-hidden bg-linear-to-r from-rose-500 to-rose-600 text-white px-8 py-4 rounded-full font-medium text-lg inline-flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-rose-200 transition-all"
                                >
                                    <FaCalendarAlt className="text-xl" />
                                    <span>AGENDAR SESSÃO</span>
                                    <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                                </a>

                                <a
                                    href="#abordagem"
                                    className="border-2 border-rose-200 text-rose-700 px-8 py-4 rounded-full font-medium text-lg hover:border-rose-300 hover:bg-rose-50 transition-colors inline-flex items-center justify-center gap-3"
                                >
                                    <FaComments />
                                    CONHECER ABORDAGEM
                                </a>
                            </div>

                            {/* Elementos de confiança */}
                            <div className="flex flex-wrap gap-6 pt-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                                        <FaCheckCircle className="text-emerald-600" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-gray-900">
                                            CRP Ativo
                                        </div>
                                        <div className="text-gray-500 text-sm">
                                            Ética profissional
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                                        <FaStar className="text-rose-600" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-gray-900">
                                            10+ anos
                                        </div>
                                        <div className="text-gray-500 text-sm">
                                            Experiência clínica
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Imagem com efeito orgânico */}
                        <div className="relative">
                            <div className="relative rounded-3xl overflow-hidden">
                                <div className="absolute inset-0 bg-linear-to-br from-rose-100/30 to-rose-100/30"></div>
                                <img
                                    src={psicologaImg}
                                    alt="Dra. Carolina Mendes - Psicóloga"
                                    className="relative w-full h-125 object-cover object-center"
                                />
                            </div>

                            {/* Elemento decorativo flutuante */}
                            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-linear-to-br from-rose-100 to-rose-100 rounded-xl flex items-center justify-center">
                                        <FaHeart className="text-rose-600 text-xl" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900">
                                            Psicóloga Clínica
                                        </div>
                                        <div className="text-gray-500 text-sm">
                                            Especialista em Saúde Mental
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Especialidades - Layout Circular */}
            <section
                id="especialidades"
                className="py-20 bg-linear-to-b from-white to-rose-50/30"
            >
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-700 mb-4">
                            <span className="text-sm font-medium">
                                ÁREAS DE ATUAÇÃO
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-light mb-6">
                            Cuidado para suas
                            <span className="font-semibold text-rose-600">
                                {" "}
                                necessidades emocionais
                            </span>
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Atendimento especializado em diversas áreas do
                            bem-estar psicológico
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {specialties.map((spec) => (
                            <div
                                key={spec.id}
                                className={`group relative overflow-hidden rounded ${spec.bg} p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${spec.color}`}
                                onMouseEnter={() =>
                                    setHoveredSpecialty(spec.id)
                                }
                                onMouseLeave={() => setHoveredSpecialty(null)}
                            >
                                <div className="relative z-10">
                                    <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                                        {spec.icon}
                                    </div>

                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                        {spec.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {spec.description}
                                    </p>

                                    <div className="mt-6">
                                        <a
                                            href={`https://wa.me/${phone}?text=Olá! Gostaria de saber mais sobre terapia para ${spec.title}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-rose-700 font-medium hover:text-rose-800 transition-colors group/link"
                                        >
                                            <span>Conversar sobre</span>
                                            <FaArrowRight className="text-sm group-hover/link:translate-x-1 transition-transform" />
                                        </a>
                                    </div>
                                </div>

                                {/* Efeito de onda sutil */}
                                <div
                                    className={`absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r ${spec.color.replace("border-l-4 ", "")} transition-all duration-700 ${hoveredSpecialty === spec.id ? "h-2" : ""}`}
                                ></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Abordagem - Layout Orgânico */}
            <section id="abordagem" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-700 mb-6">
                                <FaBrain className="text-rose-600" />
                                <span className="text-sm font-medium">
                                    MINHA ABORDAGEM
                                </span>
                            </div>

                            <h2 className="text-4xl md:text-5xl font-light mb-8">
                                Terapia como um
                                <span className="font-semibold text-rose-600">
                                    {" "}
                                    processo colaborativo
                                </span>
                            </h2>

                            <p className="text-gray-600 text-lg mb-12 max-w-xl leading-relaxed">
                                Acredito que cada pessoa é única em sua jornada.
                                Minha abordagem integra diferentes perspectivas
                                terapêuticas, sempre adaptando às suas
                                necessidades individuais.
                            </p>

                            <div className="space-y-6">
                                {approaches.map((approach, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-start gap-4 group"
                                    >
                                        <div
                                            className={`w-12 h-12 rounded-xl flex items-center justify-center ${idx === 0 ? "bg-rose-100 text-rose-600" : idx === 1 ? "bg-rose-100 text-rose-600" : idx === 2 ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"}`}
                                        >
                                            {approach.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 text-lg mb-2">
                                                {approach.title}
                                            </h3>
                                            <p className="text-gray-600">
                                                {approach.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative">
                                <div className="absolute -inset-4 bg-linear-to-br from-rose-100/50 to-rose-100/50 rounded-3xl blur-xl"></div>
                                <div className="relative bg-linear-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm">
                                    <div className="space-y-8">
                                        <div>
                                            <div className="text-5xl mb-6">
                                                🤝
                                            </div>
                                            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                                                Primeira Sessão
                                            </h3>
                                            <p className="text-gray-600">
                                                Nosso primeiro encontro é uma
                                                conversa acolhedora para
                                                conhecermos seu contexto,
                                                expectativas e construirmos
                                                juntos seu plano terapêutico.
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-rose-50 rounded-xl p-4">
                                                <div className="font-semibold text-rose-700 mb-2">
                                                    50 min
                                                </div>
                                                <div className="text-gray-600 text-sm">
                                                    Duração da sessão
                                                </div>
                                            </div>
                                            <div className="bg-rose-50 rounded-xl p-4">
                                                <div className="font-semibold text-rose-700 mb-2">
                                                    Online/Presencial
                                                </div>
                                                <div className="text-gray-600 text-sm">
                                                    Modalidade flexível
                                                </div>
                                            </div>
                                            <div className="bg-emerald-50 rounded-xl p-4">
                                                <div className="font-semibold text-emerald-700 mb-2">
                                                    Semanal/Quinzenal
                                                </div>
                                                <div className="text-gray-600 text-sm">
                                                    Frequência combinada
                                                </div>
                                            </div>
                                            <div className="bg-amber-50 rounded-xl p-4">
                                                <div className="font-semibold text-amber-700 mb-2">
                                                    Sigilo Total
                                                </div>
                                                <div className="text-gray-600 text-sm">
                                                    Ética profissional
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Depoimentos - Layout Circular */}
            <section
                id="depoimentos"
                className="py-20 bg-linear-to-b from-white to-rose-50/30"
            >
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 mb-4">
                            <FaQuoteLeft className="text-emerald-600" />
                            <span className="text-sm font-medium">
                                HISTÓRIAS DE TRANSFORMAÇÃO
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-light mb-6">
                            Vozes que inspiram
                            <span className="font-semibold text-emerald-600">
                                {" "}
                                esperança
                            </span>
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Relatos de pessoas que encontraram caminhos para seu
                            bem-estar emocional
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, idx) => (
                            <div
                                key={idx}
                                className={`relative rounded-2xl ${testimonial.color} p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-lg`}
                            >
                                <div className="absolute -top-4 left-8">
                                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                                        <FaQuoteLeft className="text-rose-500 text-sm" />
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-14 h-14 bg-linear-to-br from-white to-gray-50 rounded-full flex items-center justify-center shadow-sm">
                                            <div className="text-xl font-semibold text-gray-700">
                                                {testimonial.name.charAt(0)}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-semibold text-gray-900">
                                                {testimonial.name},{" "}
                                                {testimonial.age}
                                            </div>
                                            <div className="text-gray-500 text-sm">
                                                {testimonial.duration}
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-gray-700 leading-relaxed italic mb-6">
                                        "{testimonial.quote}"
                                    </p>
                                </div>

                                <div className="pt-6 border-t border-gray-200">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                                        <div className="text-emerald-700 font-medium">
                                            {testimonial.improvement}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ - Layout Clean */}
            <section id="faq" className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 mb-4">
                            <span className="text-sm font-medium">
                                PERGUNTAS FREQUENTES
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-light mb-6">
                            Dúvidas sobre o
                            <span className="font-semibold text-amber-600">
                                {" "}
                                processo terapêutico
                            </span>
                        </h2>
                    </div>

                    <div className="space-y-6">
                        {faq.map((item, idx) => (
                            <div
                                key={idx}
                                className="group rounded-2xl border border-gray-100 bg-white p-6 hover:border-rose-200 hover:shadow-sm transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 bg-linear-to-br from-rose-100 to-rose-200 rounded-lg flex items-center justify-center shrink-0">
                                        <div className="text-rose-600 font-semibold">
                                            ?
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900 text-lg mb-3">
                                            {item.question}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final - Layout Orgânico */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-rose-50/50 to-rose-50/50"></div>

                <div className="relative max-w-4xl mx-auto px-6 text-center">
                    <div className="mb-12">
                        <div className="inline-flex w-20 h-20 bg-linear-to-br from-rose-100 to-rose-100 rounded-full items-center justify-center mb-6">
                            <FaHeart className="text-rose-600 text-2xl" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-light mb-6">
                            Pronta para cuidar da sua
                            <span className="font-semibold text-rose-600">
                                {" "}
                                saúde emocional?
                            </span>
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            O primeiro passo é sempre o mais importante. Agende
                            sua sessão inicial e comece sua jornada de
                            autoconhecimento.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
                        <div className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="text-2xl mb-4">✨</div>
                            <h3 className="font-semibold text-gray-900 mb-2">
                                Sessão Inicial
                            </h3>
                            <p className="text-gray-600 text-sm">
                                Conversa acolhedora para conhecermos seu
                                contexto
                            </p>
                        </div>
                        <div className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="text-2xl mb-4">🌿</div>
                            <h3 className="font-semibold text-gray-900 mb-2">
                                Sem Julgamentos
                            </h3>
                            <p className="text-gray-600 text-sm">
                                Espaço seguro para expressar seus sentimentos
                            </p>
                        </div>
                        <div className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="text-2xl mb-4">🤝</div>
                            <h3 className="font-semibold text-gray-900 mb-2">
                                Jornada Conjunta
                            </h3>
                            <p className="text-gray-600 text-sm">
                                Caminhamos juntos no seu processo de crescimento
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href={`https://wa.me/${phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative overflow-hidden bg-linear-to-r from-rose-500 to-rose-600 text-white px-8 py-4 rounded-full font-medium text-lg inline-flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-rose-200 transition-all"
                        >
                            <FaWhatsapp className="text-xl" />
                            <span>AGENDAR SESSÃO INICIAL</span>
                            <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                        </a>

                        <a
                            href={`tel:+${phone}`}
                            className="border-2 border-rose-200 text-rose-700 px-8 py-4 rounded-full font-medium text-lg hover:border-rose-300 hover:bg-rose-50 transition-colors inline-flex items-center justify-center gap-3"
                        >
                            <FaPhone />
                            LIGAR AGORA
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer - Layout Minimalista */}
            <footer className="bg-linear-to-b from-white to-gray-50 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6 py-12">
                    <div className="grid md:grid-cols-4 gap-8 mb-12">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-linear-to-br from-rose-400 to-rose-600 rounded-full flex items-center justify-center">
                                    <FaHeart className="text-white text-sm" />
                                </div>
                                <div>
                                    <div className="text-lg font-semibold text-gray-900">
                                        Dra. Carolina
                                    </div>
                                    <div className="text-xs text-rose-600">
                                        Psicóloga Clínica
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm mb-6">
                                Cuidado emocional com ética, acolhimento e
                                respeito à sua singularidade.
                            </p>
                            <div className="flex gap-4">
                                <a
                                    href="#"
                                    className="text-gray-400 hover:text-rose-600 transition-colors"
                                >
                                    <FaInstagram size={18} />
                                </a>
                                <a
                                    href="#"
                                    className="text-gray-400 hover:text-rose-600 transition-colors"
                                >
                                    <FaWhatsapp size={18} />
                                </a>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold text-gray-900 mb-4">
                                Atendimento
                            </h4>
                            <ul className="space-y-2">
                                <li>
                                    <a
                                        href="#especialidades"
                                        className="text-gray-600 hover:text-rose-600 text-sm transition-colors"
                                    >
                                        Especialidades
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#abordagem"
                                        className="text-gray-600 hover:text-rose-600 text-sm transition-colors"
                                    >
                                        Abordagem Terapêutica
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#depoimentos"
                                        className="text-gray-600 hover:text-rose-600 text-sm transition-colors"
                                    >
                                        Depoimentos
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#faq"
                                        className="text-gray-600 hover:text-rose-600 text-sm transition-colors"
                                    >
                                        Dúvidas Frequentes
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-gray-900 mb-4">
                                Contato
                            </h4>
                            <div className="space-y-3">
                                <a
                                    href={`tel:+${phone}`}
                                    className="flex items-center gap-3 text-gray-600 hover:text-rose-600 transition-colors"
                                >
                                    <FaPhone className="text-rose-500" />
                                    <span className="text-sm">{phone}</span>
                                </a>
                                <a
                                    href="mailto:contato@carolinamendes.com"
                                    className="flex items-center gap-3 text-gray-600 hover:text-rose-600 transition-colors"
                                >
                                    <FaEnvelope className="text-rose-500" />
                                    <span className="text-sm">
                                        contato@carolinamendes.com
                                    </span>
                                </a>
                                <div className="text-gray-500 text-sm">
                                    Horário comercial: 9h às 18h
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold text-gray-900 mb-4">
                                Ética Profissional
                            </h4>
                            <div className="space-y-2">
                                <div className="text-gray-600 text-sm">
                                    • CRP 06/123456 Ativo
                                </div>
                                <div className="text-gray-600 text-sm">
                                    • Sigilo garantido por lei
                                </div>
                                <div className="text-gray-600 text-sm">
                                    • Código de ética profissional
                                </div>
                                <div className="text-gray-600 text-sm">
                                    • Formação contínua
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-8 text-center">
                        <div className="text-gray-500 text-sm">
                            © {new Date().getFullYear()} Dra. Carolina Mendes •
                            Psicóloga Clínica
                        </div>
                        <div className="text-gray-400 text-xs mt-2">
                            Este site não substitui atendimento psicológico
                            emergencial
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default App;
