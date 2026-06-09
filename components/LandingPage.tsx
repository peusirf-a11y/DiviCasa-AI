"use client";

import React, { useState } from "react";
import { 
  Calculator, 
  Sparkles, 
  Users, 
  Baby, 
  Dog, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle,
  HelpCircle,
  ChevronDown,
  ArrowRight
} from "lucide-react";

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Como o DiviCasa AI calcula a divisão justa?",
      a: "O sistema se baseia na capacidade financeira (rendas combinadas e salários líquidos) e na carga de dependentes/pets. Se um morador ganha mais, ele contribui proporcionalmente de forma justa, ou você pode direcionar os custos de filhos e pets diretamente para quem é responsável por eles.",
    },
    {
      q: "Os dados financeiros da minha casa ficam salvos?",
      a: "Tudo é armazenado localmente no navegador por meio de LocalStorage para sua segurança e privacidade. Suas informações não são transmitidas para bancos de dados públicos e permanecem estritamente privadas.",
    },
    {
      q: "O que é o método proporcional de divisão de custos?",
      a: "Em vez de dividir a conta em partes iguais (o que penalizaria quem ganha menos), o método proporcional calcula o percentual de renda que cada morador traz para o lar e divide os gastos do mês exatamente nessa mesma proporção.",
    },
    {
      q: "Posso simular cenários antes de mudar as despesas?",
      a: "Sim! Construímos um painel simulador em tempo real onde você pode aumentar salários, alterar despesas de consumo ou adicionar pets para ver imediatamente o impacto simulado vs atual side-by-side.",
    },
  ];

  return (
    <div id="landing-page" className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-200">
              <Calculator className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-blue-900">DiviCasa <span className="text-blue-600">AI</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#benefits" className="hover:text-blue-600 transition-colors">Benefícios</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">Como Funciona</a>
            <a href="#examples" className="hover:text-blue-600 transition-colors">Exemplos</a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">Dúvidas</a>
          </nav>
          <button 
            onClick={onStart} 
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-all hover:shadow-lg hover:shadow-blue-200 cursor-pointer"
          >
            Começar Agora
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Divisão Financeira de Inteligência Familiar
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Divida as despesas da casa de forma <span className="text-blue-600 relative">justa e pacífica.</span>
            </h1>
            <p className="text-slate-600 text-md md:text-lg max-w-xl leading-relaxed">
              O DiviCasa AI calcula automaticamente a divisão ideal das contas mensais com base em salários, vales, pets, filhos e situação profissional individual. Chega de discussões financeiras em casa!
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={onStart}
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium inline-flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-blue-200 cursor-pointer text-sm"
              >
                Começar Agora <ArrowRight className="w-4 h-4" />
              </button>
              <a 
                href="#how-it-works" 
                className="px-6 py-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium inline-flex items-center gap-2 transition-all text-sm group"
              >
                Ver Demonstração
              </a>
            </div>
            
            {/* Social proof */}
            <div className="flex items-center gap-4 pt-6 text-xs text-slate-500">
              <div className="flex -space-x-2">
                <span className="w-8 h-8 rounded-full bg-indigo-200 border-2 border-white flex items-center justify-center font-bold text-xs text-indigo-700">CS</span>
                <span className="w-8 h-8 rounded-full bg-emerald-200 border-2 border-white flex items-center justify-center font-bold text-xs text-emerald-700">MC</span>
                <span className="w-8 h-8 rounded-full bg-amber-200 border-2 border-white flex items-center justify-center font-bold text-xs text-amber-700">AP</span>
              </div>
              <span>Mais de <strong>2.000 lares</strong> gerenciados com inteligência e clareza.</span>
            </div>
          </div>

          <div className="md:col-span-5 relative">
            <div className="absolute inset-0 bg-blue-500 rounded-3xl opacity-10 filter blur-2xl -rotate-6"></div>
            {/* Visual preview card representing UI schema */}
            <div className="relative bg-white rounded-2xl border border-slate-100 shadow-xl p-6 space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Resumo do Mês (Proporcional)</h3>
                  <span className="text-slate-400 text-xs">Apartamento 402</span>
                </div>
                <span className="px-2.5 py-1 text-xs rounded-full bg-emerald-50 text-emerald-700 font-medium select-none">Equilibrado</span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Despesas da Casa</span>
                  <span className="font-semibold text-slate-800">R$ 5.920,00</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Custo Dependente (Sofia)</span>
                  <span className="font-semibold text-slate-800">R$ 1.200,00</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Custo Pets (Max)</span>
                  <span className="font-semibold text-slate-800">R$ 320,00</span>
                </div>
                <div className="border-t border-slate-100 pt-3 flex justify-between text-sm">
                  <span className="font-bold text-slate-800">Total a Dividir</span>
                  <span className="font-bold text-blue-600">R$ 7.440,00</span>
                </div>
              </div>

              {/* Resident visual weight chart bars */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-700">Carlos Silva (60%)</span>
                    <span className="font-bold text-slate-800">R$ 4.464,00</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-blue-600 rounded-full h-2" style={{ width: "60%" }}></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-700">Mariana Costa (40%)</span>
                    <span className="font-bold text-slate-800">R$ 2.976,00</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-blue-400 rounded-full h-2" style={{ width: "40%" }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100/50 flex gap-2.5 items-start">
                <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-[11px] text-blue-800 leading-relaxed">
                  <strong>Insight da IA:</strong> Carlos possui 60% da renda da casa. No modelo proporcional, ele garante o sustento da filha sem sobrecarregar a renda autônoma de Mariana.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits section */}
      <section id="benefits" className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Gestão Fácil</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Dividir as contas nunca foi tão pacífico</h2>
            <p className="text-slate-500 text-sm md:text-md">Esqueça a calculadora burra que divide tudo no meio e ignore as discussões chatas de final de mês.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Divisão Proporcional à Renda</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Contribuir proporcionalmente permite que moradores com salários significativamente diferentes mantenham um poder de compra e poupança equilibrados no dia a dia.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                <Baby className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Consideração de Filhos e Pets</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                O único motor inteligente que aceita dependentes, tipos de guarda e pets para adicionar custo individualizado direto ou ratear de forma justa os insumos comuns.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Privacidade Absoluta</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Nenhuma informação sai do seu dispositivo de forma oculta. Priorizamos a segurança dos seus dados financeiros utilizando armazenamento local criptografado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works / Pasos */}
      <section id="how-it-works" className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-mono">Processo Inteligente</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Como o DiviCasa AI simplifica sua rotina</h2>
          <p className="text-slate-500 text-sm">O aplicativo foi estruturado para ser simples, rápido e transparente.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Stem path line */}
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-slate-100 -translate-y-8 z-0"></div>

          <div className="bg-white rounded-2xl p-6 border border-slate-100 relative z-10 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <span className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 border border-blue-100 font-extrabold text-sm flex items-center justify-center mx-auto shadow-sm">1</span>
            <h3 className="font-bold text-slate-800">Configuração Rápida</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Responda a perguntas simples sobre sua casa, moradores, quantidade de dependentes e animais em um assistente guiado.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-100 relative z-10 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <span className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 border border-blue-100 font-extrabold text-sm flex items-center justify-center mx-auto shadow-sm">2</span>
            <h3 className="font-bold text-slate-800">Insira Rendas e Despesas</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Gerencie moradores com seus vales e salários líquidos, liste as despesas domésticas organizadas por categorias de consumo.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-100 relative z-10 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <span className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 border border-blue-100 font-extrabold text-sm flex items-center justify-center mx-auto shadow-sm">3</span>
            <h3 className="font-bold text-slate-800">Resultado & Compartilhe</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              O motor de cálculo e inteligência gera gráficos, simulações e um relatório impecável pronto para compartilhar com a casa.
            </p>
          </div>
        </div>
      </section>

      {/* Examples & Calculation logic */}
      <section id="examples" className="py-20 bg-slate-100/60 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-mono">Motor Transparente</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 tracking-tight leading-tight">Chega de contas de padaria</h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Nosso sistema exibe a fórmula e os critérios que explicam exatamente como o valor final de contribuição de cada morador foi gerado. Os moradores de-idade visualizam o impacto do seu poder aquisitivo no rateio comum de moradia de forma limpa.
            </p>
            <div className="space-y-3 pt-2 text-xs">
              <div className="flex items-center gap-2.5 text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Rateio Proporcional: Dividido com base na renda líquida real de cada morador.</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Renda Efetiva + Valas: Considera ticket VA/VR de mercado no fluxo.</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Guarda Parcial e Integral: Fatores de peso em custos de filhos.</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-md">
            <div className="bg-slate-50 p-4 rounded-xl space-y-4 font-mono text-xs">
              <div className="flex justify-between font-bold border-b border-slate-200/75 pb-2 text-slate-800">
                <span>FÓRMULA DO CÁLCULO</span>
                <span className="text-blue-600 text-[10px]">PROPORCIONAL DE RENDA</span>
              </div>
              <div className="space-y-2 text-slate-600 leading-relaxed text-[11px]">
                <p>1. Soma de Rendas Básicas = R$ 14.250,00</p>
                <p>2. Renda Carlos (R$ 8.500) = 59.6% do Lar</p>
                <p>3. Renda Mariana (R$ 5.750) = 40.4% do Lar</p>
                <p>4. Total Despesas Comuns = R$ 7.440,00</p>
                <div className="border-t border-slate-200 pt-2 font-bold text-slate-800">
                  <p>Carlos Paga: R$ 7.440 × 59.6% = R$ 4.437,90</p>
                  <p>Mariana Paga: R$ 7.440 × 40.4% = R$ 3.002,10</p>
                </div>
              </div>
            </div>
            <p className="text-slate-400 text-[11px] mt-4 text-center">Fórmula matemática clara e visível para todos os membros da família.</p>
          </div>
        </div>
      </section>

      {/* FAQ section */}
      <section id="faq" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Perguntas Frequentes</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Tire suas dúvidas</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-200 transition-colors">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left font-bold text-slate-800 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-sm md:text-base"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-blue-500 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${openFaq === idx ? "rotate-180 text-blue-600" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div className="p-5 border-t border-slate-150 bg-white text-slate-600 text-sm leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-center text-white space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient/20 pointer-events-none opacity-50"></div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Pronto para organizar as contas da casa?</h2>
          <p className="max-w-xl mx-auto text-blue-100 text-sm md:text-base leading-relaxed">
            Configure seu lar em poucos passos e comece a experimentar uma gestão financeira compartilhada baseada em justiça e inteligência.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button 
              onClick={onStart}
              className="px-8 py-3.5 rounded-xl bg-white text-blue-600 hover:bg-blue-50 font-bold transition-all shadow-md text-sm cursor-pointer"
            >
              Criar Minha Conta
            </button>
            <button 
              onClick={onStart}
              className="px-6 py-3.5 rounded-xl border border-white/20 hover:bg-white/10 font-semibold transition-all text-sm"
            >
              Agendar Simulação
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
              <Calculator className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg text-white">DiviCasa AI</span>
          </div>
          <p className="text-xs">&copy; 2026 DiviCasa AI. Todos os direitos reservados. Feito com transparência familiar.</p>
          <div className="flex gap-6 text-xs font-semibold">
            <a href="#" className="hover:text-blue-400">Termos</a>
            <a href="#" className="hover:text-blue-400">Privacidade</a>
            <a href="#" className="hover:text-blue-400">Suporte</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
