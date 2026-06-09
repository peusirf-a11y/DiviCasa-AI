"use client";

import React, { useState } from "react";
import { 
  ArrowRight, 
  ArrowLeft, 
  Home, 
  Calculator, 
  Users, 
  Baby, 
  Dog,
  HelpCircle,
  TrendingUp,
  Scale
} from "lucide-react";
import { DivisionMethod, HouseholdState } from "../lib/types";

interface SetupWizardProps {
  onComplete: (data: {
    name: string;
    type: string;
    activeMethod: DivisionMethod;
    maxResidents: number;
    maxChildren: number;
    maxPets: number;
  }) => void;
  onBack: () => void;
}

export default function SetupWizard({ onComplete, onBack }: SetupWizardProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [name, setName] = useState("Apartamento 402");
  const [type, setType] = useState("Apartamento");
  const [residentsCount, setResidentsCount] = useState(2);
  const [childrenCount, setChildrenCount] = useState(1);
  const [petsCount, setPetsCount] = useState(1);
  const [activeMethod, setActiveMethod] = useState<DivisionMethod>("proportional_income");

  const progressPercent = (step / totalSteps) * 100;

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete({
        name,
        type,
        activeMethod,
        maxResidents: residentsCount,
        maxChildren: childrenCount,
        maxPets: petsCount,
      });
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  return (
    <div id="setup-wizard" className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200 mb-4">
          <Calculator className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Configuração da Casa</h2>
        <p className="mt-2 text-sm text-slate-500">Configurando seu ambiente financeiro compartilhado</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-100 rounded-3xl border border-slate-100 sm:px-10 space-y-6 relative overflow-hidden">
          
          {/* Progress Header */}
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <span className="text-xs font-mono font-bold text-blue-600 uppercase">Passo {step} de {totalSteps}</span>
            <span className="text-xs font-bold font-mono text-slate-700">Progresso: {progressPercent}%</span>
          </div>
          {/* Line Indicator */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full transition-all duration-350" style={{ width: `${progressPercent}%` }}></div>
          </div>

          <div className="py-2 min-h-[300px]">
            {/* Step 1: Name and Type of Home */}
            {step === 1 && (
              <div className="space-y-5 animate-fade-in">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">Qual é o nome da sua residência?</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Dê um nome amigável para identificarmos este ambiente no DiviCasa AI (ex: Apartamento 402, Casa de Praia, República dos Amigos).
                  </p>
                </div>

                <div className="space-y-4 pt-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Nome da Residência</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Apartamento 402, Casa Lago..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Tipo de Residência</label>
                    <div className="grid grid-cols-2 gap-3">
                      {["Apartamento", "Casa", "República", "Outro"].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setType(t)}
                          className={`p-3.5 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                            type === t
                              ? "bg-blue-50 border-blue-500 text-blue-700"
                              : "border-slate-200 hover:bg-slate-50 text-slate-600"
                          }`}
                        >
                          <Home className="w-4 h-4 shrink-0" />
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Resident Counts */}
            {step === 2 && (
              <div className="space-y-5 animate-fade-in">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">Quantos moradores dividem o lar?</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Especifique a quantidade inicial aproximada que participará diretamente do rateio mensal no sistema.
                  </p>
                </div>

                <div className="space-y-5 pt-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-800">Adultos Residentes</h4>
                        <p className="text-[11px] text-slate-400">Pessoas que contribuem financeiramente ou dividem o lar</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={residentsCount <= 1}
                        onClick={() => setResidentsCount(residentsCount - 1)}
                        className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-750 flex items-center justify-center disabled:opacity-40"
                      >
                        -
                      </button>
                      <span className="font-bold text-sm w-4 text-center">{residentsCount}</span>
                      <button
                        type="button"
                        onClick={() => setResidentsCount(residentsCount + 1)}
                        className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-750 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <Baby className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-800">Filhos / Dependentes</h4>
                        <p className="text-[11px] text-slate-400">Filhos residentes integrais ou parciais e outros</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={childrenCount <= 0}
                        onClick={() => setChildrenCount(childrenCount - 1)}
                        className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-750 flex items-center justify-center disabled:opacity-40"
                      >
                        -
                      </button>
                      <span className="font-bold text-sm w-4 text-center">{childrenCount}</span>
                      <button
                        type="button"
                        onClick={() => setChildrenCount(childrenCount + 1)}
                        className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-750 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                        <Dog className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-800">Animais de Estimação (Pets)</h4>
                        <p className="text-[11px] text-slate-400">Pets dependentes que geram custos mensais</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={petsCount <= 0}
                        onClick={() => setPetsCount(petsCount - 1)}
                        className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-750 flex items-center justify-center disabled:opacity-40"
                      >
                        -
                      </button>
                      <span className="font-bold text-sm w-4 text-center">{petsCount}</span>
                      <button
                        type="button"
                        onClick={() => setPetsCount(petsCount + 1)}
                        className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-750 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Preferred Division Method */}
            {step === 3 && (
              <div className="space-y-4 animate-fade-in">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">Método Inicial de Divisão</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Selecione o método operacional para a partilha inicial de despesas. Você poderá alterar isso a qualquer momento no painel.
                  </p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div
                    onClick={() => setActiveMethod("proportional_income")}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex gap-3 items-start ${
                      activeMethod === "proportional_income"
                        ? "border-blue-500 bg-blue-50/50"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <TrendingUp className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">Divisão Proporcional à Renda</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                        Dividido de acordo com o salário básico ordinário líquido dos residentes, protegendo quem possui menor poder de compra do lar.
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() => setActiveMethod("equal")}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex gap-3 items-start ${
                      activeMethod === "equal"
                        ? "border-blue-500 bg-blue-50/50"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <Scale className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">Divisão Igualitária (Meio a Meio)</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                        Todas as contas são somadas de forma pura e divididas em partes rigorosamente iguais entre os moradores.
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() => setActiveMethod("proportional_impact")}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex gap-3 items-start ${
                      activeMethod === "proportional_impact"
                        ? "border-blue-500 bg-blue-50/50"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <Baby className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">Divisão com Impacto Direto de Pets/Kids</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                        Aluguéis e consumos partilhados entram no proporcional salarial, enquanto despesas exclusivas de pets e filhos são debitadas de seu guardião direto.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Summary before entering */}
            {step === 4 && (
              <div className="space-y-4 animate-fade-in text-center py-6">
                <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                  <Calculator className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Tudo pronto para iniciar!</h3>
                <p className="text-slate-500 text-xs md:text-sm max-w-md mx-auto leading-relaxed">
                  Criamos seu ambiente com dados de exemplo baseados na sua configuração para que seu painel já seja útil no primeiro clique. Você poderá personalizá-los livremente.
                </p>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-left max-w-sm mx-auto text-xs space-y-2 mt-4">
                  <p className="flex justify-between">
                    <span className="text-slate-400 font-mono">Nome da Residência:</span> 
                    <span className="font-bold text-slate-800">{name} ({type})</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-slate-400 font-mono">Metas de Carga:</span> 
                    <span className="font-bold text-slate-800">{residentsCount} adultos, {childrenCount} filhos, {petsCount} pets</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-slate-400 font-mono">Partilha Inicial:</span> 
                    <span className="font-bold text-blue-600 uppercase">
                      {activeMethod === "equal" ? "Igualitária" : activeMethod === "proportional_income" ? "Proportional Salários" : "Impacto Direto"}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Wizard Actions Footer */}
          <div className="flex justify-between pt-4 border-t border-slate-100 mt-6 gap-3">
            <button
              onClick={prevStep}
              className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar
            </button>
            <button
              onClick={nextStep}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {step === totalSteps ? "Concluir Setup" : "Continuar"} <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
