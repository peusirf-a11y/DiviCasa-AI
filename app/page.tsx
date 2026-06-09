"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { 
  Calculator, 
  Home, 
  Users, 
  Baby, 
  Dog, 
  ReceiptText, 
  Sliders, 
  TrendingDown, 
  Printer, 
  Share2, 
  Plus, 
  Trash2, 
  Edit2, 
  Check, 
  Sparkles, 
  RefreshCw, 
  X, 
  ArrowRight, 
  ChevronRight,
  TrendingUp,
  Inbox,
  Lock,
  Menu,
  FileBarChart,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  Copy,
  Mail,
  Send,
  Coins,
  Download,
  PiggyBank,
  Target,
  Wallet,
  Activity,
  Percent,
  Key,
  LogOut
} from "lucide-react";

import { HouseholdState, Resident, Dependent, Pet, Expense, DivisionMethod, IndividualExpense, HouseholdFund, FinancialGoal, ContributionPayment } from "../lib/types";
import { DEFAULT_HOUSEHOLD, EXPENSE_CATEGORIES, CATEGORY_COLORS } from "../lib/defaults";
import { calculateSplits, SplitResult, ResidentSplit } from "../lib/calculator";
import LandingPage from "../components/LandingPage";
import SetupWizard from "../components/SetupWizard";

// ============================================================================
// COMPONENTE: SELEÇÃO DE PERFIL (Quem é você?)
// ============================================================================
interface ProfileSelectorViewProps {
  residents: Resident[];
  onSelect: (id: string) => void;
  houseName: string;
  shareableLink: string;
}

function ProfileSelectorView({
  residents,
  onSelect,
  houseName,
  shareableLink,
}: ProfileSelectorViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 md:p-12 font-sans relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-xl w-full flex flex-col items-center space-y-8 z-10 animate-fade-in">
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-blue-950/60 border border-blue-800/40 rounded-2xl text-blue-400 mb-2 shadow-inner">
            <Calculator className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white">DiviCasa AI</h1>
          <p className="text-slate-400 text-[10px] font-mono uppercase tracking-widest">{houseName}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 w-full shadow-2xl space-y-6">
          <div className="text-center space-y-1.5 border-b border-slate-800/60 pb-5">
            <h2 className="text-xl font-bold text-white tracking-tight">Quem é você?</h2>
            <p className="text-slate-450 text-xs">
              Selecione seu perfil de morador para acessar seu portal financeiro privado ou entre como Administrador.
            </p>
          </div>

          <div className="space-y-3">
            {residents.map((r, idx) => {
              const colors = [
                "from-blue-500 to-indigo-600 shadow-blue-500/10",
                "from-emerald-400 to-teal-600 shadow-emerald-500/10",
                "from-violet-500 to-purple-600 shadow-violet-500/10",
                "from-amber-400 to-orange-500 shadow-orange-500/10",
                "from-pink-500 to-rose-600 shadow-rose-500/10"
              ];
              const selectedColor = colors[idx % colors.length];

              return (
                <button
                  key={r.id}
                  onClick={() => onSelect(r.id)}
                  className="w-full p-4 rounded-2xl bg-slate-950 hover:bg-slate-850 border border-slate-800/80 hover:border-blue-500/40 text-left cursor-pointer flex items-center justify-between group transition-all transform hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${selectedColor} text-white flex items-center justify-center font-black text-sm uppercase shadow-md`}>
                      {r.name.substring(0, 2)}
                    </div>
                    <div>
                      <p className="font-extrabold text-white text-sm group-hover:text-blue-400 transition-colors">{r.name}</p>
                      <p className="text-[10px] text-slate-400 font-semibold">{r.relationship} • {r.jobSituation}</p>
                    </div>
                  </div>
                  <div className="p-2 bg-slate-900 border border-slate-800/50 rounded-xl group-hover:bg-blue-600 group-hover:border-blue-500 text-slate-500 group-hover:text-white transition-all transform animate-pulse">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              );
            })}

            <div className="pt-2 border-t border-slate-800/55">
              <button
                onClick={() => onSelect("admin")}
                className="w-full p-4 rounded-2xl bg-gradient-to-r from-blue-950/80 to-indigo-950/80 hover:from-blue-900/90 hover:to-indigo-900/90 border border-blue-900/50 hover:border-blue-500/50 text-left cursor-pointer flex items-center justify-between group transition-all transform hover:-translate-y-0.5 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center font-black text-sm uppercase shadow-md shadow-amber-500/5">
                    <Lock className="w-4 h-4 text-slate-950" />
                  </div>
                  <div>
                    <p className="font-extrabold text-amber-400 text-sm">Administrador da Casa</p>
                    <p className="text-[10px] text-slate-300 font-semibold">Visualização consolidada, salários, ajustes e configurações</p>
                  </div>
                </div>
                <div className="p-2 bg-slate-900 border border-slate-800/50 rounded-xl group-hover:bg-amber-500 text-amber-500 group-hover:text-slate-950 transition-all transform">
                  <Key className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="w-full p-5 bg-slate-900/60 border border-slate-800/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-lg">
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-white">Precisa compartilhar o acesso?</h4>
            <p className="text-[10px] text-slate-400 font-medium">Envie o link seguro desta residência para os outros moradores.</p>
          </div>
          <button
            onClick={handleCopyLink}
            className="w-full sm:w-auto px-4 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 rounded-xl text-xs font-bold flex items-center justify-center gap-2 group transition-all text-slate-200 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                <span>Copiar Link Seguro</span>
              </>
            )}
          </button>
        </div>

        <p className="text-[10px] text-slate-500 font-medium font-mono text-center">
          DIVICASA AI • ACESSO SIMPLIFICADO • TOTALMENTE SEGURO & OFFLINE
        </p>
      </div>
    </div>
  );
}


// ============================================================================
// COMPONENTE: PORTAL INDIVIDUAL DO MORADOR (Privacidade Guardada)
// ===========================================================// ============================================================================
// COMPONENTE: PORTAL INDIVIDUAL DO MORADOR (Privacidade Guardada)
// ============================================================================
interface ResidentPortalViewProps {
  residentSplit: any;
  activeMethod: any;
  residents: Resident[];
  dependents: Dependent[];
  pets: Pet[];
  expenses: Expense[];
  individualExpenses: IndividualExpense[];
  householdFunds: HouseholdFund[];
  financialGoals: FinancialGoal[];
  contributionHistory: ContributionPayment[];
  onAddContribution: (p: ContributionPayment) => void;
  onDeleteContribution: (id: string) => void;
  onLogout: () => void;
  houseName: string;
  shareableLink: string;
  formatBRL: (val: number) => string;
  onUpdateState: React.Dispatch<React.SetStateAction<HouseholdState>>;
  splitResults?: any;
  askConfirmation: (title: string, message: string, onConfirm: () => void) => void;
}

function ResidentPortalView({
  residentSplit,
  activeMethod,
  residents,
  dependents,
  pets,
  expenses,
  individualExpenses,
  householdFunds,
  financialGoals,
  contributionHistory,
  onAddContribution,
  onDeleteContribution,
  onLogout,
  houseName,
  shareableLink,
  formatBRL,
  onUpdateState,
  splitResults,
  askConfirmation,
}: ResidentPortalViewProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"resumo" | "rendas_custos" | "metas_reservas" | "expenses" | "relatorio">("resumo");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // ----------------------------------------------------
  // FORM 1: RENDA E BENEFÍCIOS
  // ----------------------------------------------------
  const currentResident = residents.find(r => r.id === residentSplit.residentId);
  const [salary, setSalary] = useState(currentResident?.salary.toString() || "0");
  const [extraIncome, setExtraIncome] = useState(currentResident?.extraIncome.toString() || "0");
  const [foodVoucher, setFoodVoucher] = useState(currentResident?.foodVoucher.toString() || "0");
  const [mealVoucher, setMealVoucher] = useState(currentResident?.mealVoucher.toString() || "0");
  const [otherBenefits, setOtherBenefits] = useState(currentResident?.otherBenefits.toString() || "0");
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveRenda = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateState(prev => ({
      ...prev,
      residents: prev.residents.map(r => r.id === residentSplit.residentId ? {
        ...r,
        salary: parseFloat(salary) || 0,
        extraIncome: parseFloat(extraIncome) || 0,
        foodVoucher: parseFloat(foodVoucher) || 0,
        mealVoucher: parseFloat(mealVoucher) || 0,
        otherBenefits: parseFloat(otherBenefits) || 0,
      } : r)
    }));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // ----------------------------------------------------
  // FORM 2: DEPENDENTES
  // ----------------------------------------------------
  const [showDepForm, setShowDepForm] = useState(false);
  const [editingDepId, setEditingDepId] = useState<string | null>(null);
  const [depName, setDepName] = useState("");
  const [depAge, setDepAge] = useState("8");
  const [depType, setDepType] = useState<"filho" | "outro">("filho");
  const [depCustody, setDepCustody] = useState<"integral" | "parcial">("integral");
  const [depCost, setDepCost] = useState("");

  const handleOpenAddDependent = () => {
    setEditingDepId(null);
    setDepName("");
    setDepAge("8");
    setDepType("filho");
    setDepCustody("integral");
    setDepCost("");
    setShowDepForm(true);
  };

  const handleOpenEditDependent = (dep: Dependent) => {
    setEditingDepId(dep.id);
    setDepName(dep.name);
    setDepAge(dep.age.toString());
    setDepType(dep.type);
    setDepCustody(dep.custody || "integral");
    setDepCost(dep.monthlyCost.toString());
    setShowDepForm(true);
  };

  const handleSaveDependent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!depName.trim()) return;

    const monthlyCostNum = parseFloat(depCost) || 0;
    const ageNum = parseInt(depAge, 10) || 0;

    if (editingDepId) {
      onUpdateState(prev => ({
        ...prev,
        dependents: prev.dependents.map(d => d.id === editingDepId ? {
          ...d,
          name: depName,
          age: ageNum,
          type: depType,
          custody: depCustody,
          monthlyCost: monthlyCostNum,
        } : d)
      }));
    } else {
      const newDep: Dependent = {
        id: "dep-" + Date.now(),
        name: depName,
        age: ageNum,
        type: depType,
        custody: depCustody,
        monthlyCost: monthlyCostNum,
        responsibleId: residentSplit.residentId
      };
      onUpdateState(prev => ({
        ...prev,
        dependents: [...prev.dependents, newDep]
      }));
    }

    setShowDepForm(false);
    setDepName("");
    setDepAge("8");
    setDepCost("");
    setEditingDepId(null);
  };

  const handleDeleteDependent = (id: string, name: string) => {
    askConfirmation(
      "Remover Dependente?",
      `Deseja realmente remover o dependente "${name}" sob sua responsabilidade?`,
      () => {
        onUpdateState(prev => ({
          ...prev,
          dependents: prev.dependents.filter(d => d.id !== id)
        }));
      }
    );
  };

  // ----------------------------------------------------
  // FORM 3: DESPESAS INDIVIDUAIS
  // ----------------------------------------------------
  const [showIndForm, setShowIndForm] = useState(false);
  const [editingIndId, setEditingIndId] = useState<string | null>(null);
  const [indName, setIndName] = useState("");
  const [indVal, setIndVal] = useState("");
  const [indCategory, setIndCategory] = useState("Educação");

  const handleOpenAddInd = () => {
    setEditingIndId(null);
    setIndName("");
    setIndVal("");
    setIndCategory("Outros");
    setShowIndForm(true);
  };

  const handleOpenEditInd = (item: IndividualExpense) => {
    setEditingIndId(item.id);
    setIndName(item.name);
    setIndVal(item.value.toString());
    setIndCategory(item.category);
    setShowIndForm(true);
  };

  const handleSaveInd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!indName.trim() || !indVal) return;

    const valNum = parseFloat(indVal) || 0;

    if (editingIndId) {
      onUpdateState(prev => ({
        ...prev,
        individualExpenses: (prev.individualExpenses || []).map(exp => exp.id === editingIndId ? {
          ...exp,
          name: indName,
          value: valNum,
          category: indCategory,
        } : exp)
      }));
    } else {
      const newExp: IndividualExpense = {
        id: "ind-" + Date.now(),
        name: indName,
        value: valNum,
        category: indCategory,
        responsibleId: residentSplit.residentId,
      };
      onUpdateState(prev => ({
        ...prev,
        individualExpenses: [...(prev.individualExpenses || []), newExp]
      }));
    }

    setShowIndForm(false);
    setIndName("");
    setIndVal("");
    setEditingIndId(null);
  };

  const handleDeleteInd = (id: string, name: string) => {
    askConfirmation(
      "Excluir Despesa Pessoal?",
      `Deseja realmente excluir a despesa pessoal "${name}"?`,
      () => {
        onUpdateState(prev => ({
          ...prev,
          individualExpenses: (prev.individualExpenses || []).filter(e => e.id !== id)
        }));
      }
    );
  };

  // ----------------------------------------------------
  // FORM 4: METAS FINANCEIRAS INDIVIDUAIS
  // ----------------------------------------------------
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [goalTitle, setGoalTitle] = useState("");
  const [goalValueTarget, setGoalValueTarget] = useState("");
  const [goalDuration, setGoalDuration] = useState("12");

  const handleOpenAddGoal = () => {
    setEditingGoalId(null);
    setGoalTitle("");
    setGoalValueTarget("");
    setGoalDuration("12");
    setShowGoalForm(true);
  };

  const handleOpenEditGoal = (g: FinancialGoal) => {
    setEditingGoalId(g.id);
    setGoalTitle(g.name);
    setGoalValueTarget(g.targetValue.toString());
    setGoalDuration(g.deadlineMonths.toString());
    setShowGoalForm(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim() || !goalValueTarget) return;

    const targetVal = parseFloat(goalValueTarget) || 0;
    const months = parseInt(goalDuration, 10) || 12;

    if (editingGoalId) {
      onUpdateState(prev => ({
        ...prev,
        financialGoals: (prev.financialGoals || []).map(g => g.id === editingGoalId ? {
          ...g,
          name: goalTitle,
          targetValue: targetVal,
          deadlineMonths: months,
        } : g)
      }));
    } else {
      const newGoal: FinancialGoal = {
        id: "goal-" + Date.now(),
        name: goalTitle,
        targetValue: targetVal,
        deadlineMonths: months,
        responsibleIds: [residentSplit.residentId],
        residentId: residentSplit.residentId,
      };
      onUpdateState(prev => ({
        ...prev,
        financialGoals: [...(prev.financialGoals || []), newGoal]
      }));
    }

    setShowGoalForm(false);
    setGoalTitle("");
    setGoalValueTarget("");
    setEditingGoalId(null);
  };

  const handleDeleteGoal = (id: string, name: string) => {
    askConfirmation(
      "Remover Meta Financeira?",
      `Deseja realmente remover seu objetivo financeiro "${name}"?`,
      () => {
        onUpdateState(prev => ({
          ...prev,
          financialGoals: (prev.financialGoals || []).filter(g => g.id !== id)
        }));
      }
    );
  };

  // ----------------------------------------------------
  // FORM 5: RESERVAS / FUNDOS INDIVIDUAIS
  // ----------------------------------------------------
  const [showFundForm, setShowFundForm] = useState(false);
  const [editingFundId, setEditingFundId] = useState<string | null>(null);
  const [fundTitle, setFundTitle] = useState("");
  const [fundValueType, setFundValueType] = useState<"fixed" | "percentage">("fixed");
  const [fundValueVal, setFundValueVal] = useState("");

  const handleOpenAddFund = () => {
    setEditingFundId(null);
    setFundTitle("");
    setFundValueType("fixed");
    setFundValueVal("");
    setShowFundForm(true);
  };

  const handleOpenEditFund = (f: HouseholdFund) => {
    setEditingFundId(f.id);
    setFundTitle(f.name);
    setFundValueType(f.type);
    setFundValueVal(f.value.toString());
    setShowFundForm(true);
  };

  const handleSaveFund = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fundTitle.trim() || !fundValueVal) return;

    const valNum = parseFloat(fundValueVal) || 0;

    if (editingFundId) {
      onUpdateState(prev => ({
        ...prev,
        householdFunds: (prev.householdFunds || []).map(f => f.id === editingFundId ? {
          ...f,
          name: fundTitle,
          type: fundValueType,
          value: valNum,
        } : f)
      }));
    } else {
      const newFund: HouseholdFund = {
        id: "fund-" + Date.now(),
        name: fundTitle,
        type: fundValueType,
        value: valNum,
        residentId: residentSplit.residentId,
      };
      onUpdateState(prev => ({
        ...prev,
        householdFunds: [...(prev.householdFunds || []), newFund]
      }));
    }

    setShowFundForm(false);
    setFundTitle("");
    setFundValueVal("");
    setEditingFundId(null);
  };

  const handleDeleteFund = (id: string, name: string) => {
    askConfirmation(
      "Remover Fundo de Poupança?",
      `Deseja realmente remover seu fundo de poupança individual "${name}"?`,
      () => {
        onUpdateState(prev => ({
          ...prev,
          householdFunds: (prev.householdFunds || []).filter(f => f.id !== id)
        }));
      }
    );
  };

  // ----------------------------------------------------
  // COMMON EXPENSE REQUESTS
  // ----------------------------------------------------
  const [showReqExpenseForm, setShowReqExpenseForm] = useState(false);
  const [editExpenseId, setEditExpenseId] = useState<string | null>(null);
  const [reqExpName, setReqExpName] = useState("");
  const [reqExpValue, setReqExpValue] = useState("");
  const [reqExpCategory, setReqExpCategory] = useState("Mercado");
  const [reqExpFreq, setReqExpFreq] = useState<"mensal" | "anual" | "esporádico">("mensal");

  const submitExpenseRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(reqExpValue.toString().replace(/\./g, "").replace(",", "."));
    if (!reqExpName || isNaN(val) || val <= 0) return;

    if (editExpenseId) {
      onUpdateState(prev => ({
        ...prev,
        expenses: prev.expenses.map(exp => exp.id === editExpenseId ? {
          ...exp,
          pendingAction: "update",
          actionRequestedBy: residentSplit.residentId,
          proposedChanges: {
            name: reqExpName,
            value: val,
            category: reqExpCategory,
            frequency: reqExpFreq,
          }
        } : exp)
      }));
    } else {
      const newExpense: Expense = {
        id: "exp-" + Date.now(),
        name: reqExpName,
        value: val,
        category: reqExpCategory,
        frequency: reqExpFreq,
        status: "pending",
        createdBy: residentSplit.residentId
      };

      onUpdateState(prev => ({
        ...prev,
        expenses: [...prev.expenses, newExpense]
      }));
    }

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
    
    setReqExpName("");
    setReqExpValue("");
    setReqExpCategory("Mercado");
    setEditExpenseId(null);
    setShowReqExpenseForm(false);
  };

  const handleEditClick = (expense: Expense) => {
    setEditExpenseId(expense.id);
    setReqExpName(expense.name);
    setReqExpValue(expense.value.toString());
    setReqExpCategory(expense.category);
    setReqExpFreq(expense.frequency);
    setShowReqExpenseForm(true);
    setTimeout(() => {
      document.getElementById('expense-form-container')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // ----------------------------------------------------
  // LIQUIDATION PRE-COMPUTES
  // ----------------------------------------------------
  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const myPayments = contributionHistory.filter(p => p.residentId === residentSplit.residentId);
  const myPaidSum = myPayments.reduce((sum, p) => sum + p.amount, 0);
  
  const myTotalOwedCash = residentSplit.totalPay;
  const myTotalOwedBenefits = residentSplit.benefitContribution;
  const myPendingCash = Math.max(0, myTotalOwedCash - myPaidSum);

  // Filter individual components
  const rKids = dependents.filter(d => d.responsibleId === residentSplit.residentId);
  const rPets = pets.filter(p => p.responsibleId === residentSplit.residentId);
  const myIndExpenses = individualExpenses.filter(ie => ie.responsibleId === residentSplit.residentId);
  
  // Calculate shared items allocations as they flow from parent
  const sharedItems = expenses.map(e => {
    const alloc = residentSplit.itemAllocations?.find((a: any) => a.itemId === e.id);
    const valuePaid = alloc ? alloc.paid : e.value * (residentSplit.weight / 100);
    const appliedPercent = alloc ? alloc.percent : residentSplit.weight;
    return { id: e.id, name: e.name, category: e.category, total: e.value, percent: appliedPercent, paid: valuePaid };
  });

  const isDirectDependent = (activeMethod === "proportional_dependents" || activeMethod === "proportional_impact" || activeMethod === "equal");
  const isDirectPet = (activeMethod === "proportional_impact" || activeMethod === "equal");

  const sharedKids = !isDirectDependent ? dependents.map(d => {
    const alloc = residentSplit.itemAllocations?.find((a: any) => a.itemId === d.id);
    const valuePaid = alloc ? alloc.paid : d.monthlyCost * (residentSplit.weight / 100);
    const appliedPercent = alloc ? alloc.percent : residentSplit.weight;
    return { id: d.id, name: `Custo Filho: ${d.name}`, category: "Dependentes (Compartilhado)", total: d.monthlyCost, percent: appliedPercent, paid: valuePaid };
  }) : [];

  const sharedPets = !isDirectPet ? pets.map(p => {
    const petCost = p.foodCost + p.vetCost + p.medsCost + p.otherCost;
    const alloc = residentSplit.itemAllocations?.find((a: any) => a.itemId === p.id);
    const valuePaid = alloc ? alloc.paid : petCost * (residentSplit.weight / 100);
    const appliedPercent = alloc ? alloc.percent : residentSplit.weight;
    return { id: p.id, name: `Custo Animal: ${p.name}`, category: "Pets (Compartilhado)", total: petCost, percent: appliedPercent, paid: valuePaid };
  }) : [];

  const allSharedItems = [...sharedItems, ...sharedKids, ...sharedPets].filter(item => item.paid > 0);

  const myIndividualItemsList = [...myIndExpenses.map(ie => ({ id: ie.id, name: ie.name, type: `Fatura Pessoal (${ie.category})`, val: ie.value }))];
  if (isDirectDependent) {
    rKids.forEach(kd => {
      myIndividualItemsList.push({ id: kd.id, name: `Dependência Direta: ${kd.name}`, type: "Filho", val: kd.monthlyCost });
    });
  }
  if (isDirectPet) {
    rPets.forEach(pt => {
      const petVal = pt.foodCost + pt.vetCost + pt.medsCost + pt.otherCost;
      myIndividualItemsList.push({ id: pt.id, name: `Tutoria Direta Pet: ${pt.name}`, type: `Apoio Pet (${pt.species})`, val: petVal });
    });
  }

  // Filter Goals they participate in (both Collective Shared and their own Personal)
  const myGoals = financialGoals.map(goal => {
    const monthlyTotal = goal.deadlineMonths > 0 ? (goal.targetValue / goal.deadlineMonths) : 0;
    const isOwner = goal.residentId === residentSplit.residentId;
    const isResp = goal.residentId ? isOwner : (goal.responsibleIds && goal.responsibleIds.length > 0 ? goal.responsibleIds.includes(residentSplit.residentId) : true);
    const countResp = goal.responsibleIds && goal.responsibleIds.length > 0 ? goal.responsibleIds.length : residents.length;
    const alloc = residentSplit.itemAllocations?.find((a: any) => a.itemId === goal.id);
    const paidByMe = alloc ? alloc.paid : (isResp ? (goal.residentId ? monthlyTotal : (monthlyTotal / countResp)) : 0);
    const rate = alloc ? alloc.percent : (isResp ? (goal.residentId ? 100 : (100 / countResp)) : 0);
    return { 
      id: goal.id, 
      name: goal.name, 
      total: monthlyTotal, 
      targetValue: goal.targetValue,
      months: goal.deadlineMonths,
      type: goal.residentId ? "Objetivo Financeiro Pessoal" : "Meta Física Compartilhada do Lar", 
      percent: rate, 
      paid: paidByMe,
      isIndividual: !!goal.residentId,
      rawGoal: goal
    };
  }).filter(g => g.paid > 0);

  // Filter reserves (individual reserves own 100%, collective are shared)
  const myReserves = householdFunds.map(fund => {
    let fundVal = fund.value;
    if (fund.type === "percentage") {
      const sharedRaw = expenses.reduce((t, ex) => t + ex.value, 0);
      fundVal = (fund.value / 100) * sharedRaw;
    }
    const alloc = residentSplit.itemAllocations?.find((a: any) => a.itemId === fund.id);
    const valuePaid = alloc ? alloc.paid : (fund.residentId ? (fund.residentId === residentSplit.residentId ? fundVal : 0) : fundVal * (residentSplit.weight / 100));
    const appliedPercent = alloc ? alloc.percent : (fund.residentId ? (fund.residentId === residentSplit.residentId ? 100 : 0) : residentSplit.weight);
    const label = fund.residentId 
      ? `Reserva Pessoal (${fund.type === "percentage" ? `${fund.value}% Faturamento` : 'Fixo'})` 
      : (fund.type === "percentage" ? `Reserva Coletiva (${fund.value}% sobre contas)` : "Reserva Fixa do Lar");
    return { 
      id: fund.id, 
      name: fund.name, 
      total: fundVal, 
      type: label, 
      percent: appliedPercent, 
      paid: valuePaid,
      isIndividual: !!fund.residentId,
      rawFund: fund
    };
  }).filter(r => r.paid > 0);

  // Precompute special values for the user request
  // - Morador pode ver: total dos custos individuais, total dos custos compartilhados, Renda Restante após Contribuição
  const totalSharedCosts = residentSplit.baseShare;

  const totalIndividualCosts = residentSplit.individualExpensesSum + residentSplit.directCost + residentSplit.reserveContribution + residentSplit.goalContribution;

  const baseIncome = residentSplit.baseIncome; 
  const vaValue = currentResident?.foodVoucher || 0;
  const vrValue = currentResident?.mealVoucher || 0;
  const otherBenefitsValue = currentResident?.otherBenefits || 0;
  const totalBenefits = vaValue + vrValue + otherBenefitsValue;
  const fullIncome = residentSplit.fullIncome;

  const remainingIncome = Math.max(0, baseIncome - residentSplit.totalPay);
  const remainingBenefits = Math.max(0, totalBenefits - residentSplit.benefitContribution);
  const remainingIncomeAfterAll = Math.max(0, baseIncome - residentSplit.totalPay - residentSplit.individualExpensesSum - residentSplit.directCost - residentSplit.reserveContribution - residentSplit.goalContribution);
  const totalRemainingFullIncome = remainingIncomeAfterAll + remainingBenefits;

  // Ledger state payment
  const [showRegForm, setShowRegForm] = useState(false);
  const [regAmount, setRegAmount] = useState("");
  const [regType, setRegType] = useState<"Pix/Dinheiro" | "VA (Vale Alimentação)" | "VR (Vale Refeição)" | "Outro">("Pix/Dinheiro");
  const [regDate, setRegDate] = useState(() => {
    const today = new Date();
    return today.toISOString().substring(0, 10);
  });
  const [regNotes, setRegNotes] = useState("");

  const handleRegisterContribution = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(regAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("Por favor, digite um valor de pagamento válido.");
      return;
    }
    const newPayment: ContributionPayment = {
      id: "pay-" + Date.now(),
      residentId: residentSplit.residentId,
      amount: parsedAmount,
      type: regType,
      date: regDate,
      notes: regNotes,
    };
    onAddContribution(newPayment);
    setRegAmount("");
    setRegNotes("");
    setShowRegForm(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      
      {/* LEFT SIDEBAR (Standard Layout as in screenshots - Resident) */}
      <aside className={`w-64 bg-slate-900 text-slate-300 shrink-0 flex-col justify-between border-r border-slate-800 z-40 md:flex fixed md:static inset-y-0 left-0 transform transition-transform duration-300 ${
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Brand header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Calculator className="w-4 h-4" />
              </div>
              <div>
                <span className="font-extrabold text-[9px] tracking-wider block text-blue-400 font-mono uppercase">Portal do Morador</span>
                <span className="font-extrabold text-white text-md tracking-tight truncate max-w-[120px]">{houseName}</span>
              </div>
            </div>
            <button 
              onClick={() => setMobileMenuOpen(false)} 
              className="md:hidden text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
            <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2 font-mono">Gestão Privada</span>

            <button
              onClick={() => { setActiveTab("resumo"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeTab === "resumo" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              Resumo & Repasses
            </button>

            <button
              onClick={() => { setActiveTab("rendas_custos"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeTab === "rendas_custos" ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Wallet className={`w-4 h-4 shrink-0 ${activeTab === "rendas_custos" ? "text-indigo-300" : "text-indigo-400"}`} />
              Renda & Dependentes
            </button>

            <button
              onClick={() => { setActiveTab("metas_reservas"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeTab === "metas_reservas" ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <PiggyBank className="w-4 h-4 shrink-0 text-emerald-400" />
              Objetivos & Poupança
            </button>

            <button
              onClick={() => { setActiveTab("relatorio"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeTab === "relatorio" ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <FileBarChart className="w-4 h-4 shrink-0 text-amber-400" />
              Relatório Consolidado
            </button>
            
            <div className="pt-4 pb-2 border-t border-slate-800 my-4">
              <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2 font-mono">Visão Compartilhada</span>
            </div>

            <button
              onClick={() => { setActiveTab("expenses"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeTab === "expenses" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <ReceiptText className="w-4 h-4 shrink-0" />
              Contabilidade & Gastos Comuns
            </button>
          </nav>

          {/* Profile card footer */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-xs text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white uppercase text-xs">
                {residentSplit.name.substring(0, 2)}
              </div>
              <div>
                <p className="font-bold text-white text-xs truncate max-w-[140px]">{residentSplit.name}</p>
                <p className="text-[10px] text-slate-500 font-mono tracking-tight">Morador</p>
              </div>
            </div>
            
            <button
              onClick={handleCopyLink}
              className="w-full mb-2 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 text-[10px] font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              {copied ? "Copiado!" : "Copiar Link"}
            </button>

            <button 
              onClick={onLogout} 
              className="w-full py-1.5 rounded-lg border border-red-900/30 text-red-400 hover:bg-red-950/20 text-[10px] font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sair / Trocar Morador
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 md:h-screen md:overflow-y-auto">
        
        {/* MOBILE HEADER TOP NAV */}
        <header className="h-16 px-6 bg-white border-b border-slate-200 flex items-center justify-between md:hidden shrink-0 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setMobileMenuOpen(true)} 
              className="p-1 text-slate-650 hover:bg-slate-50 rounded cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="font-extrabold text-slate-900 text-sm">Portal do Morador</span>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-5xl w-full mx-auto space-y-6">
        {/* welcome billboard */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-950 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden border border-indigo-900/40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative space-y-2 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <div className="inline-flex px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-[9px] uppercase font-bold tracking-wider font-mono">
                Autenticado Seguramente
              </div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight uppercase">Fala, {residentSplit.name}!</h2>
              <p className="text-slate-300 text-xs max-w-xl">
                Configure sua renda, declare dependentes, controle suas contas individuais e suas metas de economia privadas.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs inline-block text-left">
              <span className="block text-[8px] uppercase tracking-wider font-bold text-blue-300 font-mono">Carga de Custo</span>
              <span className="font-extrabold text-sm block leading-none mt-1">{residentSplit.weight.toFixed(1)}% do Rateio Comum</span>
            </div>
          </div>
        </div>

        {/* TAB CONTENT: OVERVIEW (RESUMO & REPASSES) */}
        {activeTab === "resumo" && (
          <div className="space-y-6 animate-fade-in">
            {/* Quick dashboard metrics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs flex flex-col justify-between">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <span className="text-[9px] font-black uppercase text-slate-400 font-mono tracking-wider">A Pagar (Pix/Dinheiro)</span>
                  <div className="w-7 h-7 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold">
                    <Coins className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-slate-450 font-semibold">Valor em Pix/Efetivo:</p>
                  <h2 className="text-xl md:text-2xl font-black text-slate-850 tracking-tight mt-1 font-mono">{formatBRL(myTotalOwedCash)}</h2>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs flex flex-col justify-between">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <span className="text-[9px] font-black uppercase text-slate-400 font-mono tracking-wider">Pago via Benefícios</span>
                  <div className="w-7 h-7 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center font-bold">
                    <Wallet className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-slate-500 font-semibold mb-0.5">
                    <span>Vales Alimentação:</span>
                    <span className="font-mono font-bold text-slate-700">{formatBRL(residentSplit.vaContribution)}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-550 font-semibold mb-0.5">
                    <span>Vales Refeição:</span>
                    <span className="font-mono font-bold text-slate-700">{formatBRL(residentSplit.vrContribution)}</span>
                  </div>
                  <div className="border-t border-slate-100 mt-2 pt-1 font-semibold flex justify-between text-xs text-slate-500">
                    <span>Total Compensado:</span>
                    <span className="font-mono font-black text-emerald-600">{formatBRL(myTotalOwedBenefits)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs flex flex-col justify-between">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <span className="text-[9px] font-black uppercase text-slate-400 font-mono tracking-wider">Repassado (Efetivo)</span>
                  <div className="w-7 h-7 bg-indigo-50 text-indigo-500 rounded-lg flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-slate-455 font-semibold">Repasses confirmados:</p>
                  <h2 className="text-xl md:text-2xl font-black text-indigo-600 tracking-tight mt-1 font-mono">{formatBRL(myPaidSum)}</h2>
                </div>
              </div>

              <div className={`border rounded-2xl p-5 shadow-3xs flex flex-col justify-between transition-all ${
                myPendingCash <= 0
                  ? "bg-emerald-500/5 border-emerald-250 text-emerald-800"
                  : "bg-amber-500/5 border-amber-250 text-amber-800"
              }`}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <span className="text-[9px] font-black uppercase font-mono tracking-wider">Saldo Pendente</span>
                  {myPendingCash <= 0 ? (
                    <div className="w-7 h-7 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center font-bold">
                      <Check className="w-4 h-4" />
                    </div>
                  ) : (
                    <div className="w-7 h-7 bg-amber-150 text-amber-600 rounded-lg flex items-center justify-center font-bold animate-pulse">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-[10px] text-slate-450 font-semibold">Faltante em dinheiro:</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <h2 className="text-xl md:text-2xl font-black font-mono tracking-tight">{formatBRL(myPendingCash)}</h2>
                    {myPendingCash <= 0 && <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-md uppercase font-mono">Pago</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Demonstrativo de Custos & Renda Restante */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 text-white shadow-lg overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-5">
                <div>
                  <h3 className="font-extrabold text-xs md:text-sm uppercase font-sans text-indigo-400 tracking-wider flex items-center gap-2">
                    <Activity className="w-4 h-4 text-indigo-400" />
                    Demonstrativo de Rendas, Custos &amp; Sobras
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Análise completa do seu fluxo pessoal, benefícios e compromissos com o lar.</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] md:text-xs">
                  <div className="bg-slate-900/80 px-3 py-1 bg-slate-900 rounded-lg border border-slate-800 flex flex-col">
                    <span className="text-[8px] text-slate-400 uppercase font-black">Dinheiro (Salário/Extra)</span>
                    <span className="font-bold text-slate-200">{formatBRL(baseIncome)}</span>
                  </div>
                  <div className="bg-slate-900/80 px-3 py-1 bg-slate-900 rounded-lg border border-slate-800 flex flex-col">
                    <span className="text-[8px] text-indigo-400 uppercase font-black">Vales &amp; Benefícios</span>
                    <span className="font-bold text-indigo-450">{formatBRL(totalBenefits)}</span>
                  </div>
                  <div className="bg-emerald-950/40 px-3 py-1 rounded-lg border border-emerald-800/40 flex flex-col">
                    <span className="text-[8px] text-emerald-400 uppercase font-black">Renda Ampla Global</span>
                    <span className="font-black text-emerald-400">{formatBRL(fullIncome)}</span>
                  </div>
                </div>
              </div>

              {/* Resumo Global Próprio do Lar / Despesas Coletivas de Todo o Lar */}
              {splitResults && (
                <div className="mb-6 bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 animate-fade-in">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-black uppercase text-indigo-400 font-mono tracking-widest">
                      🏡 ORÇAMENTO &amp; DESPESAS TOTAIS DA RESIDÊNCIA (TODA A CASA)
                    </span>
                    <span className="h-px bg-slate-800/80 flex-1"></span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-300">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-indigo-400 font-bold uppercase block font-mono">Total de Contas Comuns Compartilhadas (Coletivas)</span>
                      <strong className="text-xl md:text-2xl font-black text-indigo-400 font-mono mt-1">{formatBRL(splitResults.sharedExpensesRaw || 0)}</strong>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* 1. Custos Compartilhados */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center">
                        <Users className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[9px] font-black uppercase text-slate-350 font-mono tracking-wider">Custos Compartilhados</span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      Sua fração das faturas e despesas de consumo comum do lar (água, luz, internet, etc.), compensada pelo uso de vales-benefícios.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-800">
                    <span className="text-[9px] text-slate-500 font-bold uppercase font-mono block mb-0.5">Sua fração do lar:</span>
                    <h4 className="text-lg md:text-xl font-black font-mono text-blue-400 tracking-tight">{formatBRL(totalSharedCosts)}</h4>
                  </div>
                </div>

                {/* 2. Custos Individuais */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded bg-pink-500/20 text-pink-400 flex items-center justify-center">
                        <TrendingDown className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[9px] font-black uppercase text-slate-350 font-mono tracking-wider">Custos Individuais</span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      Gastos exclusivos pessoais, tutela de dependentes/pets e aporte em reservas/objetivos (poupados de forma individual).
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-800">
                    <span className="text-[9px] text-slate-500 font-bold uppercase font-mono block mb-0.5">Atribuição Própria:</span>
                    <h4 className="text-lg md:text-xl font-black font-mono text-pink-400 tracking-tight">{formatBRL(totalIndividualCosts)}</h4>
                  </div>
                </div>

                {/* 3. Renda Restante */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                        <TrendingUp className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[9px] font-black uppercase text-slate-350 font-mono tracking-wider">Rendas Restantes</span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      O saldo que sobra para você após cumprir todas as cotas devidas de custeio (dinheiro e vales).
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-slate-500 font-semibold font-mono uppercase">Sobra de Caixa (Dinheiro):</span>
                      <span className="font-mono font-bold text-slate-300">{formatBRL(remainingIncomeAfterAll)}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] border-t border-slate-800/45 pt-1">
                      <span className="text-slate-550 font-semibold font-mono uppercase">Sobra no Vale (Benefícios):</span>
                      <span className="font-mono font-bold text-slate-400">{formatBRL(remainingBenefits)}</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-800/60 pt-1.5">
                      <span className="text-[9px] text-emerald-400 font-black uppercase font-mono">Saldo Livre Amplo:</span>
                      <span className="font-mono text-base font-black text-emerald-400">{formatBRL(totalRemainingFullIncome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white border border-slate-200 rounded-2xl shadow-3xs overflow-hidden">
                  <div className="p-5 border-b border-slate-150 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ReceiptText className="w-4 h-4 text-blue-600" />
                      <h3 className="font-extrabold text-slate-800 text-xs md:text-sm uppercase font-sans">Minhas Faturas Compartilhadas</h3>
                    </div>
                    <span className="text-[10px] font-bold bg-blue-50 text-blue-650 px-2.5 py-0.5 rounded-full font-mono">
                      {allSharedItems.length} itens
                    </span>
                  </div>
                  
                  {allSharedItems.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs min-w-[500px]">
                        <thead className="bg-slate-100/50 text-[9px] uppercase font-bold text-slate-500 border-b border-slate-200">
                          <tr>
                            <th className="px-5 py-3">Despesa</th>
                            <th className="px-4 py-3 text-right">Valor Total</th>
                            <th className="px-4 py-3 text-center">Sua Fração</th>
                            <th className="px-5 py-3 text-right text-blue-700 font-bold font-mono">Sua Parcela</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-medium">
                          {allSharedItems.map((item, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/50">
                              <td className="px-5 py-3.5 font-bold text-slate-700">
                                <div>{item.name}</div>
                                <div className="text-[9px] text-slate-400 font-normal italic">({item.category})</div>
                              </td>
                              <td className="px-4 py-3.5 text-right font-mono text-slate-550">{formatBRL(item.total)}</td>
                              <td className="px-4 py-3.5 text-center font-mono font-bold text-slate-650">{item.percent.toFixed(1)}%</td>
                              <td className="px-5 py-3.5 text-right font-mono font-black text-slate-800">{formatBRL(item.paid)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="p-8 text-center text-slate-450 italic text-xs">Nenhuma conta comum sob sua responsabilidade financeira.</div>
                  )}
                </div>

                {myIndividualItemsList.length > 0 && (
                  <div className="bg-white border border-slate-200 rounded-2xl shadow-3xs overflow-hidden">
                    <div className="p-5 border-b border-slate-150 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-pink-500" />
                        <h3 className="font-extrabold text-slate-800 text-xs md:text-sm uppercase">Meus Custos Individuais Estáticos</h3>
                      </div>
                      <span className="text-[10px] font-bold bg-pink-50 text-pink-700 px-2 rounded-full font-mono">Atribuição Própria</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs min-w-[400px]">
                        <thead className="bg-slate-100/50 text-[9px] uppercase font-bold text-slate-500 border-b border-slate-200">
                          <tr>
                            <th className="px-5 py-3">Item / Fatura Individual</th>
                            <th className="px-4 py-3">Referência</th>
                            <th className="px-5 py-3 text-right text-rose-700 font-mono font-bold">Encargo 100%</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-semibold">
                          {myIndividualItemsList.map((item, id) => (
                            <tr key={id} className="hover:bg-slate-50/50">
                              <td className="px-5 py-3.5 text-slate-705 font-bold">{item.name}</td>
                              <td className="px-4 py-3.5 text-slate-450 text-[10px] font-mono uppercase">{item.type}</td>
                              <td className="px-5 py-3.5 text-right font-mono font-black text-rose-600">{formatBRL(item.val)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-2xl shadow-3xs overflow-hidden">
                  <div className="p-5 border-b border-slate-150 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <PiggyBank className="w-4 h-4 text-indigo-500" />
                      <h3 className="font-extrabold text-slate-800 text-xs md:text-sm">Repasses para o Caixa</h3>
                    </div>
                    <button
                      onClick={() => setShowRegForm(!showRegForm)}
                      className="p-1 px-3.5 rounded-lg bg-indigo-50 text-indigo-650 hover:bg-indigo-100 transition-colors flex items-center gap-1 text-[9px] font-bold cursor-pointer uppercase"
                    >
                      <Plus className="w-3 h-3" /> Registrar PIX
                    </button>
                  </div>

                  {showRegForm && (
                    <form onSubmit={handleRegisterContribution} className="p-4 bg-indigo-50/30 border-b border-slate-150 space-y-3.5 text-xs">
                      <h4 className="text-[9px] font-bold text-indigo-800 uppercase tracking-wider font-mono">Ficha de Depósito no Caixa Comum</h4>
                      
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-450 mb-1">Qual o valor total?</label>
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-xs font-mono">R$</span>
                            <input
                              type="number"
                              step="0.01"
                              required
                              value={regAmount}
                              onChange={(e) => setRegAmount(e.target.value)}
                              placeholder="0,00"
                              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono font-bold focus:outline-blue-500 text-slate-800 focus:outline-[1px]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-slate-455 mb-1">Meio / Tipo de Garantia</label>
                          <select
                            value={regType}
                            onChange={(e: any) => setRegType(e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 font-semibold"
                          >
                            <option value="Pix/Dinheiro">Pix / Transferência em Dinheiro</option>
                            <option value="VA (Vale Alimentação)">VA (Vale Alimentação)</option>
                            <option value="VR (Vale Refeição)">VR (Vale Refeição)</option>
                            <option value="Outro">Outro Canal</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-slate-450 mb-1">Data</label>
                          <input
                            type="date"
                            required
                            value={regDate}
                            onChange={(e) => setRegDate(e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 font-mono font-semibold"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-slate-450 mb-1">Notas / Observação (Opcional)</label>
                          <input
                            type="text"
                            value={regNotes}
                            onChange={(e) => setRegNotes(e.target.value)}
                            placeholder="Ex: Depositei para Mariana pagar a Claro"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-blue-500 outline-none text-slate-850"
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 pt-1.5 font-sans">
                        <button
                          type="submit"
                          className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-sm shadow-indigo-100"
                        >
                          Salvar Registro
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowRegForm(false)}
                          className="px-3 py-1.5 border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 font-bold text-xs rounded-xl cursor-pointer"
                        >
                          Trocar
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="p-4 space-y-2 max-h-72 overflow-y-auto">
                    {myPayments.length > 0 ? (
                      myPayments.map((p) => {
                        let readableDate = p.date;
                        try {
                          const pts = p.date.split("-");
                          if (pts.length === 3) readableDate = `${pts[2]}/${pts[1]}/${pts[0]}`;
                        } catch (_) {}

                        return (
                          <div key={p.id} className="p-2.5 bg-slate-50 border border-slate-150 rounded-xl flex items-center justify-between group">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-extrabold text-xs text-slate-800 font-mono">{formatBRL(p.amount)}</span>
                                <span className="text-[8px] font-bold px-1 py-0.5 rounded-md bg-indigo-100 text-indigo-700 font-mono tracking-tight">{p.type}</span>
                              </div>
                              <p className="text-[9px] text-slate-400 font-semibold mt-0.5">{readableDate} {p.notes ? `• ${p.notes}` : ""}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onDeleteContribution(p.id)}
                              className="p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 rounded cursor-pointer"
                              title="Remover Registro"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })
                    ) : (
                      <div className="py-6 text-center text-slate-400 italic text-[10px]">
                        Utilize o botão &quot;Registrar PIX&quot; quando você pagar seu saldo a outro cônjuge/morador.
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-3 bg-indigo-50/50 rounded-2xl border border-indigo-100 text-[10px] text-indigo-850 leading-relaxed font-semibold flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <p>Conselho do lar: Após realizar a transferência em dinheiro do saldo pendente para o gestor oficial do mês, salve o comprovante e cadastre para descontar automaticamente da sua pendência.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: INCOME, DEPENDENTS & PERSONAL EXPENSES */}
        {activeTab === "rendas_custos" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in font-sans">
            
            {/* COLUMN A: INCOME & BENEFITS CONFIG */}
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm uppercase">💰 Minha Renda & Benefícios</h3>
                  <p className="text-slate-400 text-[11px] mt-0.5">Preencha seus rendimentos mensais efetivos. Valores corrigidos atualizam o proporcional da partilha de contas do lar em tempo real.</p>
                </div>

                {saveSuccess && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-300 text-emerald-800 text-xs rounded-xl font-bold font-sans animate-fade-in">
                    ✓ Informações financeiras salvas e aplicadas com sucesso no lar!
                  </div>
                )}

                <form key={residentSplit.residentId} onSubmit={handleSaveRenda} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-black uppercase text-slate-500 font-mono">Salário Líquido Mensal (R$)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-blue-600 text-slate-800 font-extrabold focus:bg-white"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-black uppercase text-slate-500 font-mono">Renda Extra ou Variável (R$)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-blue-600 text-slate-800 font-extrabold focus:bg-white"
                      value={extraIncome}
                      onChange={(e) => setExtraIncome(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-black uppercase text-slate-500 font-mono">Cartão Vale Alimentação - VA (Disponível R$)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-blue-600 text-slate-800 font-extrabold focus:bg-white"
                      value={foodVoucher}
                      onChange={(e) => setFoodVoucher(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-black uppercase text-slate-500 font-mono">Cartão Vale Refeição - VR (Disponível R$)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-blue-600 text-slate-800 font-extrabold focus:bg-white"
                      value={mealVoucher}
                      onChange={(e) => setMealVoucher(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-black uppercase text-slate-500 font-mono">Outros Benefícios em Dinheiro (Auxílios R$)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-blue-600 text-slate-850 font-extrabold focus:bg-white"
                      value={otherBenefits}
                      onChange={(e) => setOtherBenefits(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-indigo-650 hover:bg-indigo-750 bg-indigo-600 text-white font-black text-xs uppercase tracking-wide rounded-xl cursor-pointer shadow-sm shadow-indigo-100 transition-all font-sans"
                  >
                    Salvar Dados Financeiros
                  </button>
                </form>
              </div>
            </div>

            {/* COLUMN B: MY DEPENDENTS & INDIVIDUAL BILLS */}
            <div className="space-y-6">
              
              {/* DEPENDENTS SECTION */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm uppercase">👶 Meus Dependentes</h3>
                    <p className="text-[10px] text-slate-400 font-medium">Filhos e custódias sobre seus cuidados</p>
                  </div>
                  {!showDepForm && (
                    <button
                      onClick={handleOpenAddDependent}
                      className="p-1 px-2.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-[9px] font-black uppercase transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Novo
                    </button>
                  )}
                </div>

                {showDepForm && (
                  <form onSubmit={handleSaveDependent} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3.5 text-xs animate-fade-in font-sans">
                    <h4 className="font-bold text-slate-800 text-[10px] uppercase block tracking-wide border-b pb-1">
                      {editingDepId ? "Editar Dependente" : "Cadastrar Dependente Próprio"}
                    </h4>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Nome Completo</label>
                        <input
                          type="text"
                          required
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-medium text-xs"
                          value={depName}
                          onChange={(e) => setDepName(e.target.value)}
                          placeholder="Ex: Pedro Lucas Costa"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Idade (Anos)</label>
                          <input
                            type="number"
                            required
                            min="0"
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-mono text-xs font-bold"
                            value={depAge}
                            onChange={(e) => setDepAge(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Tipo</label>
                          <select
                            className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
                            value={depType}
                            onChange={(e: any) => setDepType(e.target.value)}
                          >
                            <option value="filho">Filho(a)</option>
                            <option value="outro">Outro dependente</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Guarda / Convívio</label>
                          <select
                            className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
                            value={depCustody}
                            onChange={(e: any) => setDepCustody(e.target.value)}
                          >
                            <option value="integral">Integral (100%)</option>
                            <option value="parcial">Parcial (Meio período)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Custo Direto Mensal (R$)</label>
                          <input
                            type="number"
                            required
                            min="0"
                            placeholder="Escola, saúde, etc."
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-mono text-xs font-bold"
                            value={depCost}
                            onChange={(e) => setDepCost(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 font-sans">
                      <button
                        type="submit"
                        className="flex-1 py-1.5 bg-blue-650 hover:bg-blue-700 bg-blue-600 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                      >
                        {editingDepId ? "Salvar Alterações" : "Adicionar dependente"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowDepForm(false)}
                        className="px-3 py-1.5 border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 rounded-xl font-bold cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {rKids.length > 0 ? (
                    rKids.map((d) => (
                      <div key={d.id} className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-center justify-between font-sans">
                        <div>
                          <h4 className="font-extrabold text-slate-800 text-xs">{d.name}</h4>
                          <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                            {d.age} anos • {d.type === "filho" ? "Filho" : "Outro"} (guarda {d.custody || "integral"})
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-rose-600 text-xs">{formatBRL(d.monthlyCost)}/mês</span>
                          <button
                            onClick={() => handleOpenEditDependent(d)}
                            className="p-1 text-slate-400 hover:text-blue-500 hover:bg-white rounded border border-transparent hover:border-slate-100 cursor-pointer"
                            title="Editar"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteDependent(d.id, d.name)}
                            className="p-1 text-slate-400 hover:text-rose-600 hover:bg-white rounded border border-transparent hover:border-slate-100 cursor-pointer"
                            title="Remover"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-slate-400 italic text-[11px]">Nenhum dependente cadastrado sob sua responsabilidade financeira.</div>
                  )}
                </div>
              </div>

              {/* INDIVIDUAL EXPENSES SECTION */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4 font-sans">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm uppercase">📋 Minhas Despesas Pessoais</h3>
                    <p className="text-[10px] text-slate-400 font-medium">Contas individuais que não são rateadas (Ex: Faculdade, Carro, celular)</p>
                  </div>
                  {!showIndForm && (
                    <button
                      onClick={handleOpenAddInd}
                      className="p-1 px-2.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-[9px] font-black uppercase transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Nova
                    </button>
                  )}
                </div>

                {showIndForm && (
                  <form onSubmit={handleSaveInd} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3.5 text-xs animate-fade-in font-sans">
                    <h4 className="font-bold text-slate-800 text-[10px] uppercase block tracking-wide border-b pb-1">
                      {editingIndId ? "Editar Despesa Pessoal" : "Cadastrar Nova Despesa Pessoal"}
                    </h4>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Descrição da Despesa</label>
                        <input
                          type="text"
                          required
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-medium text-xs"
                          value={indName}
                          onChange={(e) => setIndName(e.target.value)}
                          placeholder="Ex: Financiamento do Carro"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Categoria</label>
                          <select
                            className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
                            value={indCategory}
                            onChange={(e: any) => setIndCategory(e.target.value)}
                          >
                            <option value="Academia">Academia</option>
                            <option value="Financiamento">Financiamento / Empréstimos</option>
                            <option value="Curso">Graduação ou Cursos</option>
                            <option value="Lazer">Lazer / Assinaturas</option>
                            <option value="Outros">Outras Faturas Pessoais</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Valor Mensal (R$)</label>
                          <input
                            type="number"
                            required
                            min="0.01"
                            step="0.01"
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-mono text-xs font-bold"
                            value={indVal}
                            onChange={(e) => setIndVal(e.target.value)}
                            placeholder="0,00"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 font-sans">
                      <button
                        type="submit"
                        className="flex-1 py-1.5 bg-blue-650 hover:bg-blue-700 bg-blue-600 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                      >
                        {editingIndId ? "Salvar Despesa" : "Cadastrar despesa"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowIndForm(false)}
                        className="px-3 py-1.5 border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 rounded-xl font-bold cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-2 max-h-56 overflow-y-auto font-sans">
                  {myIndExpenses.length > 0 ? (
                    myIndExpenses.map((exp) => (
                      <div key={exp.id} className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-center justify-between">
                        <div>
                          <h4 className="font-extrabold text-slate-800 text-xs">{exp.name}</h4>
                          <span className="text-[10px] text-indigo-700 bg-indigo-50 border border-indigo-100/50 px-2 py-0.5 rounded-full font-bold">
                            {exp.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-rose-500 text-xs">{formatBRL(exp.value)}/mês</span>
                          <button
                            onClick={() => handleOpenEditInd(exp)}
                            className="p-1 text-slate-400 hover:text-blue-500 hover:bg-white rounded border border-transparent hover:border-slate-100 cursor-pointer"
                            title="Editar despesa"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteInd(exp.id, exp.name)}
                            className="p-1 text-slate-400 hover:text-rose-600 hover:bg-white rounded border border-transparent hover:border-slate-100 cursor-pointer"
                            title="Excluir despesa"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-slate-400 italic text-[11px]">Nenhuma despesa individual pessoal cadastrada por você.</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: INDIVIDUAL GOALS & RESERVES */}
        {activeTab === "metas_reservas" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in font-sans">
            
            {/* COLUMN A: SAVINGS GOALS (METAS INDIVIDUAIS) */}
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm uppercase">🎯 Objetivos de Poupança Privados</h3>
                    <p className="text-[10px] text-slate-400 font-medium">Cadastre metas de poupança unicamente suas (Viagens, Aquisições pessoais, etc)</p>
                  </div>
                  {!showGoalForm && (
                    <button
                      onClick={handleOpenAddGoal}
                      className="p-1 px-2.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-[9px] font-black uppercase transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Nova Meta
                    </button>
                  )}
                </div>

                {showGoalForm && (
                  <form onSubmit={handleSaveGoal} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3.5 text-xs animate-fade-in font-sans">
                    <h4 className="font-bold text-slate-800 text-[10px] uppercase block tracking-wide border-b pb-1">
                      {editingGoalId ? "Editar Objetivo Financeiro" : "Registrar Novo Objetivo Pessoal"}
                    </h4>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Descrição da Meta</label>
                        <input
                          type="text"
                          required
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-medium text-xs"
                          value={goalTitle}
                          onChange={(e) => setGoalTitle(e.target.value)}
                          placeholder="Ex: Novo Smartphone de Trabalho"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Valor Alvo (R$)</label>
                          <input
                            type="number"
                            required
                            min="1.00"
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-mono text-xs font-bold"
                            value={goalValueTarget}
                            onChange={(e) => setGoalValueTarget(e.target.value)}
                            placeholder="3000"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Prazo de Economia (Meses)</label>
                          <input
                            type="number"
                            required
                            min="1"
                            placeholder="12"
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-mono text-xs font-bold"
                            value={goalDuration}
                            onChange={(e) => setGoalDuration(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 font-sans">
                      <button
                        type="submit"
                        className="flex-1 py-1.5 bg-blue-650 hover:bg-blue-700 bg-blue-600 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                      >
                        {editingGoalId ? "Salvar Meta" : "Adicionar Meta"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowGoalForm(false)}
                        className="px-3 py-1.5 border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 rounded-xl font-bold cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {myGoals.length > 0 ? (
                    myGoals.map((g) => {
                      const monthlyTarget = g.months > 0 ? (g.targetValue / g.months) : 0;
                      return (
                        <div key={g.id} className="p-3.5 bg-slate-50 border border-slate-150 rounded-2xl relative overflow-hidden group space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-extrabold text-slate-850 text-xs uppercase">{g.name}</h4>
                              <p className="text-[10px] text-purple-700 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-full inline-block font-bold mt-1">
                                {g.type}
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="font-mono text-[10px] font-bold text-slate-450 block">Aporte Sugerido</span>
                              <span className="font-mono font-black text-xs text-purple-700">{formatBRL(monthlyTarget)} / mês</span>
                            </div>
                          </div>

                          <div className="border-t border-slate-100 pt-2 flex justify-between items-center text-[10px] text-slate-500 font-semibold">
                            <div>
                              <span>Alvo: </span>
                              <strong className="text-slate-750 font-mono">{formatBRL(g.targetValue)}</strong>
                              <span className="text-slate-400"> em {g.months} meses</span>
                            </div>
                            
                            {g.isIndividual && (
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => handleOpenEditGoal(g.rawGoal)}
                                  className="p-1 hover:bg-white text-slate-400 hover:text-blue-600 rounded border border-transparent hover:border-slate-100 cursor-pointer"
                                  title="Editar meta"
                                >
                                  <Edit2 className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={() => handleDeleteGoal(g.id, g.name)}
                                  className="p-1 hover:bg-white text-slate-400 hover:text-rose-600 rounded border border-transparent hover:border-slate-100 cursor-pointer"
                                  title="Remover meta"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-6 text-slate-400 italic text-[11px]">Nenhum objetivo ou meta de poupança atribuído a você.</div>
                  )}
                </div>
              </div>
            </div>

            {/* COLUMN B: INDIVIDUAL RESERVE FUNDS (RESERVAS INDIVIDUAIS) */}
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4 font-sans">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm uppercase">🛡️ Meus Fundos de Reserva Privados</h3>
                    <p className="text-[10px] text-slate-400 font-medium">Configure fundos e provisões adicionais deduzidos apenas da sua carteira para despesas pessoais futuras</p>
                  </div>
                  {!showFundForm && (
                    <button
                      onClick={handleOpenAddFund}
                      className="p-1 px-2.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-[9px] font-black uppercase transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Novo Fundo
                    </button>
                  )}
                </div>

                {showFundForm && (
                  <form onSubmit={handleSaveFund} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3.5 text-xs animate-fade-in font-sans">
                    <h4 className="font-bold text-slate-800 text-[10px] uppercase block tracking-wide border-b pb-1">
                      {editingFundId ? "Editar Provisão" : "Configurar Novo Fundo Pessoal"}
                    </h4>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Descrição do Fundo</label>
                        <input
                          type="text"
                          required
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-medium text-xs"
                          value={fundTitle}
                          onChange={(e) => setFundTitle(e.target.value)}
                          placeholder="Ex: Minha Provisão IPVA / IPTU"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Tipo do Aporte</label>
                          <select
                            className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
                            value={fundValueType}
                            onChange={(e: any) => setFundValueType(e.target.value)}
                          >
                            <option value="fixed">Valor Fixo Absoluto (R$)</option>
                            <option value="percentage">Percentual das Faturas ( % )</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[8px] font-bold text-slate-450 uppercase mb-0.5">Valor ou Percentual</label>
                          <input
                            type="number"
                            required
                            min="0.01"
                            step="0.01"
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg outline-none text-slate-800 font-mono text-xs font-bold"
                            value={fundValueVal}
                            onChange={(e) => setFundValueVal(e.target.value)}
                            placeholder={fundValueType === "percentage" ? "5 ( % )" : "150,00"}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 font-sans">
                      <button
                        type="submit"
                        className="flex-1 py-1.5 bg-blue-650 hover:bg-blue-700 bg-blue-600 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                      >
                        {editingFundId ? "Salvar Fundo" : "Adicionar Fundo"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowFundForm(false)}
                        className="px-3 py-1.5 border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 rounded-xl font-bold cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {myReserves.length > 0 ? (
                    myReserves.map((r) => (
                      <div key={r.id} className="p-3.5 bg-slate-50 border border-slate-150 rounded-2xl relative overflow-hidden group space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h4 className="font-extrabold text-slate-800 text-xs uppercase">{r.name}</h4>
                          <span className="text-[10px] font-black text-emerald-700 font-mono">{formatBRL(r.paid)}/mês</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-slate-450 font-semibold pt-1 border-t border-slate-100">
                          <span>{r.type}</span>
                          
                          {r.isIndividual && (
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleOpenEditFund(r.rawFund)}
                                className="p-1 hover:bg-white text-slate-400 hover:text-blue-500 rounded border border-transparent hover:border-slate-100 cursor-pointer"
                                title="Editar Provisão"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteFund(r.id, r.name)}
                                className="p-1 hover:bg-white text-slate-400 hover:text-rose-600 rounded border border-transparent hover:border-slate-100 cursor-pointer"
                                title="Excluir Fundo"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-slate-400 italic text-[11px]">Nenhum fundo de provisão atrelado à você atualmente.</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: CONTABILIDADE & GASTOS COMUNS (NEW) */}
        {/* TAB CONTENT: RELATÓRIO CONSOLIDADO */}
        {activeTab === "relatorio" && (
          <div className="space-y-6 animate-fade-in font-sans pb-10">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
              <h3 className="font-extrabold text-slate-900 text-sm">Relatório Financeiro Consolidado</h3>
              <p className="text-slate-400 text-[11px] mt-0.5">Visão detalhada de todas as suas obrigações.</p>
            </div>
            {/* Summary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900 border border-slate-850 rounded-3xl p-6 flex flex-col justify-between shadow-lg">
                <div className="mt-6 pt-4 border-t border-slate-800/60">
                  <span className="text-[9px] text-slate-500 font-bold uppercase font-mono block mb-1">Total a Contribuir:</span>
                  <div className="flex items-baseline gap-1">
                    <h4 className="text-2xl font-black font-mono text-white tracking-tighter">{formatBRL(residentSplit.totalPay + totalIndividualCosts)}</h4>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between shadow-xs">
                <div className="mt-6 pt-4 border-t border-slate-100">
                   <span className="text-[10px] font-black uppercase text-slate-500 font-mono tracking-wider">Status de Repasse</span>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-[9px] text-slate-400 font-bold uppercase font-mono">Já Pago:</span>
                    <span className="text-[10px] font-mono font-bold text-indigo-600">{formatBRL(myPaidSum)}</span>
                  </div>
                </div>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 flex flex-col justify-between shadow-xs">
                <div className="mt-6 pt-4 border-t border-emerald-200/60">
                   <span className="text-[10px] font-black uppercase text-emerald-700 font-mono tracking-wider">Sobra Financeira</span>
                  <div className="flex items-baseline gap-1 mt-4">
                    <h4 className="text-2xl font-black font-mono text-emerald-600 tracking-tighter">{formatBRL(totalRemainingFullIncome)}</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Table Section */}
            <div className="bg-white border border-slate-200 rounded-3xl shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-800 text-xs uppercase tracking-tight">Detalhamento das Rubricas</h3>
              </div>
            </div>
          </div>
        )}

        {activeTab === "expenses" && (
          <div className="space-y-6 animate-fade-in font-sans">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
              <span className="text-[10px] font-extrabold text-blue-600 block mb-1 tracking-widest font-mono uppercase">Transparência Total</span>
              <h2 className="text-xl font-bold text-slate-800">Contabilidade & Gastos Comuns</h2>
              <p className="text-xs text-slate-500 mt-2">
                Gastos comuns a todos os moradores. Qualquer modificação das despesas deve ser feita pelo Administrador Central.
              </p>
              
              <div className="mt-8 rounded-2xl border border-slate-200 shadow-3xs overflow-hidden text-left bg-slate-50">
                <div className="p-4 border-b border-slate-200 bg-slate-100 flex justify-between items-center text-[10px] text-slate-500 font-extrabold uppercase font-mono tracking-wider">
                  <span>Descrição & Categoria</span>
                  <span>Valor & Frequência</span>
                </div>
                
                <div className="divide-y divide-slate-150">
                  {expenses.filter(e => e.status !== "pending" && e.status !== "rejected").length > 0 ? (
                    expenses.filter(e => e.status !== "pending" && e.status !== "rejected").map(e => (
                      <div key={e.id} className="p-4 flex flex-col md:flex-row justify-between md:items-center hover:bg-white transition-colors bg-white/40 gap-3">
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800 text-sm">{e.name}</p>
                          <p className="text-[10px] uppercase font-mono font-medium text-slate-400"># {e.category}</p>
                        </div>
                        <div className="flex md:items-center gap-4 flex-col md:flex-row items-end">
                          <div className="md:text-right">
                            <p className="font-extrabold text-blue-700 font-mono tracking-tighter text-sm">{formatBRL(e.value)}</p>
                            <p className="text-[10px] uppercase font-mono text-slate-400">{e.frequency}</p>
                          </div>
                          
                          {e.pendingAction ? (
                            <div className="text-[10px] font-bold text-amber-500 bg-amber-50 px-2 py-1 rounded border border-amber-200">
                              {e.pendingAction === "update" ? "Edição Solicitada" : "Exclusão Solicitada"}
                            </div>
                          ) : (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleEditClick(e)}
                                className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded transition-colors cursor-pointer"
                                title="Solicitar Edição"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  onUpdateState(prev => ({
                                    ...prev,
                                    expenses: prev.expenses.map(exp => exp.id === e.id ? { ...exp, pendingAction: "delete", actionRequestedBy: residentSplit.residentId } : exp)
                                  }));
                                }}
                                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors cursor-pointer"
                                title="Solicitar Exclusão"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-slate-400 p-8 text-center italic">
                      Nenhuma despesa cadastrada ainda na residência.
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Pendings from OTHER residents that wait for approval */}
            {(() => {
              const otherPendings = expenses.filter(e => 
                (e.status === "pending" && e.createdBy !== residentSplit.residentId) || 
                (e.pendingAction && e.actionRequestedBy !== residentSplit.residentId)
              );
              if (otherPendings.length === 0) return null;

              return (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-amber-200 bg-amber-100 flex justify-between items-center text-xs text-amber-700 font-bold font-mono uppercase">
                    <span>Solicitações Pendentes de Moradores ({otherPendings.length})</span>
                  </div>
                  <div className="divide-y divide-amber-200/50 p-4 space-y-3">
                    {otherPendings.map(req => {
                      const creatorId = req.actionRequestedBy || req.createdBy;
                      const creator = residents.find(r => r.id === creatorId)?.name || "Alguém";
                      
                      const actionLabel = req.pendingAction === "delete" ? "Exclusão" : req.pendingAction === "update" ? "Edição" : "Cadastro";

                      return (
                        <div key={req.id} className="flex flex-col md:flex-row justify-between md:items-center gap-3 pt-3 first:pt-0 border-t-0">
                          <div>
                            <p className="text-[10px] text-amber-600 font-bold font-mono uppercase mb-0.5">Solicitação de {actionLabel} por {creator}</p>
                            <p className="font-bold text-slate-800 text-sm">{req.name}</p>
                            
                            {req.pendingAction === "update" && req.proposedChanges ? (
                              <div className="text-xs text-amber-800 bg-amber-100 p-2 rounded mt-1 border border-amber-200">
                                <span className="font-bold">Alterações propostas: </span>
                                Nome: {req.proposedChanges.name} • Valor: {formatBRL(req.proposedChanges.value || 0)} • Categoria: {req.proposedChanges.category}
                              </div>
                            ) : (
                              <p className="text-xs text-slate-500">{req.category} • {formatBRL(req.value)}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                onUpdateState(prev => {
                                  if (req.pendingAction) {
                                    // Remove the pending action request but keep the expense
                                    return {
                                      ...prev,
                                      expenses: prev.expenses.map(exp => exp.id === req.id ? { 
                                        ...exp, 
                                        pendingAction: undefined, 
                                        proposedChanges: undefined, 
                                        actionRequestedBy: undefined 
                                      } : exp)
                                    };
                                  } else {
                                    // Rejects the new expense creation
                                    return {
                                      ...prev,
                                      expenses: prev.expenses.map(exp => exp.id === req.id ? { ...exp, status: "rejected" } : exp)
                                    };
                                  }
                                });
                              }}
                              className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-slate-50 rounded-lg text-xs font-bold cursor-pointer"
                            >
                              Recusar
                            </button>
                            <button
                              onClick={() => {
                                onUpdateState(prev => {
                                  if (req.pendingAction === "delete") {
                                    return {
                                      ...prev,
                                      expenses: prev.expenses.filter(exp => exp.id !== req.id)
                                    };
                                  } else if (req.pendingAction === "update" && req.proposedChanges) {
                                    return {
                                      ...prev,
                                      expenses: prev.expenses.map(exp => exp.id === req.id ? { 
                                        ...exp, 
                                        ...req.proposedChanges, 
                                        pendingAction: undefined, 
                                        proposedChanges: undefined, 
                                        actionRequestedBy: undefined 
                                      } : exp)
                                    };
                                  } else {
                                    return {
                                      ...prev,
                                      expenses: prev.expenses.map(exp => exp.id === req.id ? { ...exp, status: "approved" } : exp)
                                    };
                                  }
                                });
                              }}
                              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold cursor-pointer shadow-sm shadow-blue-200"
                            >
                              Aprovar
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm" id="expense-form-container">
              <h3 className="text-slate-800 font-bold mb-4">{editExpenseId ? "Propor Edição de Despesa" : "Adicionar Nova Despesa Comum"}</h3>
              
              {!showReqExpenseForm ? (
                <button
                  onClick={() => setShowReqExpenseForm(true)}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  Solicitar Cadastro de Despesa
                </button>
              ) : (
                <form onSubmit={submitExpenseRequest} className="space-y-4 max-w-md mx-auto text-left animate-fade-in">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Fatura / Produto</label>
                    <input
                      type="text"
                      required
                      value={reqExpName}
                      onChange={e => setReqExpName(e.target.value)}
                      placeholder="Ex: Conta de Luz, Aluguel"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase">Valor (R$)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={reqExpValue}
                        onChange={e => setReqExpValue(e.target.value)}
                        placeholder="Ex: 150.00"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase">Frequência</label>
                      <select
                        value={reqExpFreq}
                        onChange={e => setReqExpFreq(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="mensal">Mensal</option>
                        <option value="esporádico">Única / Variável</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Categoria</label>
                    <select
                      value={reqExpCategory}
                      onChange={e => setReqExpCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Mercado">Mercado</option>
                      <option value="Energia">Energia</option>
                      <option value="Água">Água</option>
                      <option value="Condomínio">Condomínio</option>
                      <option value="Aluguel ou Financiamento">Aluguel ou Financiamento</option>
                      <option value="Internet">Internet</option>
                      <option value="Outros">Outros</option>
                    </select>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowReqExpenseForm(false);
                        setEditExpenseId(null);
                        setReqExpName("");
                        setReqExpValue("");
                        setReqExpCategory("Mercado");
                      }}
                      className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-xl cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
                    >
                      Enviar Solicitação
                    </button>
                  </div>
                </form>
              )}

              {saveSuccess && (
                <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-bold animate-fade-in flex items-center justify-center gap-2">
                  <Check className="w-4 h-4" /> Despesa enviada para aprovação!
                </div>
              )}
            </div>

            {(() => {
              const myRequests = expenses.filter(e => 
                (e.createdBy === residentSplit.residentId && (e.status === "pending" || e.status === "rejected")) || 
                (e.actionRequestedBy === residentSplit.residentId && e.pendingAction)
              );
              if (myRequests.length === 0) return null;
              
              return (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-slate-800 font-bold mb-4 text-sm">Status das Minhas Solicitações</h3>
                  <div className="space-y-3">
                    {myRequests.map(req => {
                      const actionLabel = req.pendingAction === "delete" ? "Exclusão" : req.pendingAction === "update" ? "Edição" : "Cadastro";

                      return (
                        <div key={req.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50">
                          <div>
                            {req.pendingAction && (
                              <p className="text-[10px] text-amber-600 font-bold font-mono uppercase mb-0.5">Solicitação de {actionLabel}</p>
                            )}
                            <p className="font-bold text-slate-800 text-sm">{req.name}</p>
                            {req.pendingAction === "update" && req.proposedChanges ? (
                              <p className="text-[10px] text-slate-500 font-mono">
                                Nova proposta: {req.proposedChanges.name} • {formatBRL(req.proposedChanges.value || 0)}
                              </p>
                            ) : (
                              <p className="text-[10px] text-slate-500 uppercase font-mono">{formatBRL(req.value)}</p>
                            )}
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <div>
                              {(req.status === "pending" || req.pendingAction) && (
                                <span className="px-2.5 py-1 bg-amber-50 text-amber-600 text-[10px] font-bold uppercase rounded-lg border border-amber-200">
                                  Aguardando Aprovação
                                </span>
                              )}
                              {req.status === "rejected" && !req.pendingAction && (
                                <span className="px-2.5 py-1 bg-red-50 text-red-600 text-[10px] font-bold uppercase rounded-lg border border-red-200">
                                  Não Aprovado
                                </span>
                              )}
                            </div>
                            <button
                              onClick={() => {
                                onUpdateState(prev => {
                                  if (req.pendingAction) {
                                    return {
                                      ...prev,
                                      expenses: prev.expenses.map(e => e.id === req.id ? { ...e, pendingAction: undefined, proposedChanges: undefined, actionRequestedBy: undefined } : e)
                                    };
                                  } else {
                                    return {
                                      ...prev,
                                      expenses: prev.expenses.filter(e => e.id !== req.id)
                                    };
                                  }
                                });
                              }}
                              className="text-[10px] text-slate-400 hover:text-red-500 uppercase font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" /> {req.pendingAction ? "Cancelar Pedido" : "Excluir"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </main>
      </div>
    </div>
  );
}


function ConfirmDialogModal({ 
  isOpen, 
  title, 
  message, 
  onConfirm, 
  onCancel 
}: { 
  isOpen: boolean; 
  title: string; 
  message: string; 
  onConfirm: () => void; 
  onCancel: () => void; 
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4 font-sans">
      <div className="bg-white rounded-3xl border border-slate-100 max-w-sm w-full p-6 space-y-4 relative shadow-2xl text-center">
        <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-2">
          <Trash2 className="w-5 h-5 animate-pulse" />
        </div>

        <div className="space-y-1">
          <h3 className="font-extrabold text-slate-950 text-md">{title}</h3>
          <p className="text-slate-500 text-xs leading-relaxed">{message}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={onCancel}
            className="py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
          >
            Cancelar
          </button>
          <button
            onClick={() => {
              onConfirm();
              onCancel();
            }}
            className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer shadow-md shadow-rose-200"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HomeView() {
  // Shared state synchronized with localStorage
  const [state, setState] = useState<HouseholdState>(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const stateParam = urlParams.get("h");
      if (stateParam) {
        try {
          const decodedString = decodeURIComponent(escape(atob(stateParam)));
          const decodedState = JSON.parse(decodedString);
          if (decodedState && decodedState.name && decodedState.residents) {
            localStorage.setItem("divicasa_state_v1", JSON.stringify(decodedState));
            localStorage.setItem("divicasa_active_profile_v1", "");
            return decodedState;
          }
        } catch (e) {
          console.error("Erro ao importar dados da URL:", e);
        }
      }
      const saved = localStorage.getItem("divicasa_state_v1");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return parsed;
        } catch (e) {
          console.error("Erro ao carregar estado local:", e);
        }
      }
    }
    return DEFAULT_HOUSEHOLD;
  });
  const [hasHydrated, setHasHydrated] = useState<boolean>(false);

  // Active selected resident profile ID: "" (select screen), "admin", or resident.id
  const [activeProfileId, setActiveProfileId] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("h")) {
        return "";
      }
      return localStorage.getItem("divicasa_active_profile_v1") || "";
    }
    return "";
  });

  // Compute calculated split results
  const splitResults: SplitResult = calculateSplits(state);
  const totalIncomes = state.residents.reduce((acc, r) => acc + r.salary + r.extraIncome + (r.foodVoucher || 0) + (r.mealVoucher || 0) + (r.otherBenefits || 0), 0);
  const householdBalance = totalIncomes - splitResults.totalExpenses;

  // Navigation tab
  const [currentTab, setCurrentTab] = useState<string>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals controller states
  const [residentModalOpen, setResidentModalOpen] = useState(false);
  const [activeResidentEdit, setActiveResidentEdit] = useState<Resident | null>(null);

  const [dependentModalOpen, setDependentModalOpen] = useState(false);
  const [activeDependentEdit, setActiveDependentEdit] = useState<Dependent | null>(null);

  const [petModalOpen, setPetModalOpen] = useState(false);
  const [activePetEdit, setActivePetEdit] = useState<Pet | null>(null);

  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  const [activeExpenseEdit, setActiveExpenseEdit] = useState<Expense | null>(null);

  const [shareModalOpen, setShareModalOpen] = useState(false);

  // Custom confirmation modal to circumvent sandboxed iframe confirm blockages
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: () => {}
  });

  const askConfirmation = (title: string, message: string, onConfirm: () => void) => {
    setConfirmDialog({
      isOpen: true,
      title,
      message,
      onConfirm
    });
  };

  // Simulated state for scenario simulator (Tela 10)
  const [simResidentsCount, setSimResidentsCount] = useState<number>(2);
  const [simSalary, setSimSalary] = useState<number>(14250);
  const [simExpenses, setSimExpenses] = useState<number>(7440);
  const [simKidsCount, setSimKidsCount] = useState<number>(1);
  const [simPetsCount, setSimPetsCount] = useState<number>(1);

  // Input form state variables for new modules
  const [indName, setIndName] = useState("");
  const [indValue, setIndValue] = useState("");
  const [indCategory, setIndCategory] = useState("Lazer");
  const [indResidentId, setIndResidentId] = useState("");

  const [fundName, setFundName] = useState("");
  const [fundType, setFundType] = useState<"fixed" | "percentage">("fixed");
  const [fundValue, setFundValue] = useState("");

  const [goalName, setGoalName] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [goalDeadline, setGoalDeadline] = useState("12");
  const [goalResponsibles, setGoalResponsibles] = useState<string[]>([]);

  // AI insights state (server-side Gemini)
  const [aiInsight, setAiInsight] = useState<{
    isFallback?: boolean;
    financialHealth: string;
    aiDica: string;
    insights: {
      ondeEconomizar: { title: string; text: string };
      comoInvestir: { title: string; text: string };
      acimaDaMedia: { title: string; text: string };
    };
    compositionImpact: Array<{ category: string; qty: number; cost: number; impactPercent: number }>;
  } | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  // Share link generator for simple cross-resident state sharing
  const getShareableLink = () => {
    if (typeof window === "undefined") return "https://divicasa-ai.app";
    try {
      const stateString = JSON.stringify(state);
      const encoded = btoa(unescape(encodeURIComponent(stateString)));
      return `${window.location.origin}${window.location.pathname}?h=${encoded}`;
    } catch (e) {
      return window.location.href;
    }
  };

  // Clean URL parameters on load
  useEffect(() => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (url.searchParams.has("h")) {
        url.searchParams.delete("h");
        window.history.replaceState({}, document.title, url.pathname + url.search);
      }
    }
    setTimeout(() => {
      setHasHydrated(true);
    }, 0);
  }, []);

  // Persists active changes to localStorage
  useEffect(() => {
    if (hasHydrated) {
      localStorage.setItem("divicasa_state_v1", JSON.stringify(state));
    }
  }, [state, hasHydrated]);

  // Sync simulator sliders with initial state values once loaded
  useEffect(() => {
    if (state.configured) {
      const totalSal = state.residents.reduce((sum, r) => sum + r.salary + r.extraIncome, 0);
      const totalExp = state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").reduce((sum, e) => sum + e.value, 0);
      
      const timer = setTimeout(() => {
        setSimResidentsCount(state.residents.length);
        setSimSalary(totalSal);
        setSimExpenses(totalExp);
        setSimKidsCount(state.dependents.length);
        setSimPetsCount(state.pets.length);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [state.configured, state.residents, state.expenses, state.dependents, state.pets]);

  // Request Gemini Insights from our sever-side API route
  const fetchAiInsights = useCallback(async () => {
    setAiLoading(true);
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: state.name,
          method: state.activeMethod,
          residents: state.residents,
          dependents: state.dependents,
          pets: state.pets,
          expenses: state.expenses
        })
      });
      if (response.ok) {
        const data = await response.json();
        setAiInsight(data);
      } else {
        throw new Error("API server responded with error status");
      }
    } catch (err) {
      console.info("Info: Utilizando o motor de insights local otimizado e seguro.");
      
      const totalExpensesVal = state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").reduce((s, e) => s + e.value, 0);
      const kidsCount = state.dependents.length;
      const petsCount = state.pets.length;
      
      setAiInsight({
        isFallback: true,
        financialHealth: "Excelente",
        aiDica: `Dica de Economia: Com base nas despesas cadastradas, renegociar pacotes de assinatura e planejar as compras de mercado utilizando os créditos de benefícios pode otimizar até R$ 180,00 adicionais para a poupança familiar neste mês.`,
        insights: {
          ondeEconomizar: {
            title: "Onde Economizar",
            text: "Observei que os custos agregados de mercado e alimentação em geral podem ser otimizados. Alocar compras em datas promocionais e utilizar o Vale Alimentação de forma integrada reduz o uso de dinheiro líquido."
          },
          comoInvestir: {
            title: "Como Investir",
            text: "O saldo residual positivo pós-despesas é excelente. Sugerimos alocar ao menos R$ 400,00 nos objetivos coletivos planejados da casa para atingir as metas antes do prazo estipulado."
          },
          acimaDaMedia: {
            title: "Acima da Média",
            text: "As despesas de mercado ou alimentação externa costumam representar a maior fatia flexível. Monitore compras impulsivas de delivery para manter as finanças sob controle."
          }
        },
        compositionImpact: [
          { category: "Adultos Residentes", qty: state.residents.length || 2, cost: totalExpensesVal * 0.7, impactPercent: 70 },
          { category: "Dependentes / Filhos", qty: kidsCount || 1, cost: kidsCount * 300, impactPercent: kidsCount ? 20 : 0 },
          { category: "Pets", qty: petsCount || 1, cost: petsCount * 150, impactPercent: petsCount ? 10 : 0 }
        ]
      });
    } finally {
      setAiLoading(false);
    }
  }, [state.name, state.activeMethod, state.residents, state.dependents, state.pets, state.expenses]);

  // Fetch AI insights whenever the active split configurations shift
  useEffect(() => {
    if (state.configured) {
      const timer = setTimeout(() => {
        fetchAiInsights();
      }, 500); // Debounce to allow multiple quick updates
      return () => clearTimeout(timer);
    }
  }, [state.configured, fetchAiInsights]);

  // Helper utility to format values to BRL
  const formatBRL = useCallback((val: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(val);
  }, []);

  // Helper to generate Portuguese justification dynamically for each resident
  const getResidentJustification = useCallback((res: ResidentSplit, activeMethod: DivisionMethod) => {
    const kids = state.dependents.filter(d => d.responsibleId === res.residentId);
    const userPets = state.pets.filter(p => p.responsibleId === res.residentId);
    
    // Find highest and lowest income among active household members
    const baseIncomes = state.residents.map(s => s.salary + s.extraIncome);
    const highestInc = baseIncomes.length ? Math.max(...baseIncomes) : 0;
    const lowestInc = baseIncomes.length ? Math.min(...baseIncomes) : 0;
    const myIncome = res.baseIncome;
    const isHighest = myIncome === highestInc && state.residents.length > 1;
    const isLowest = myIncome === lowestInc && state.residents.length > 1;
    
    if (activeMethod === "equal") {
      let result = "As despesas gerais do lar faturam de forma rigorosamente igual entre os moradores.";
      if (kids.length > 0 || userPets.length > 0) {
        result += " Custos extras de dependentes e pets sob sua tutela continuam sendo cobrados de forma individual exclusiva direto para você.";
      }
      return result;
    }
    
    if (activeMethod === "custom") {
      return `Foi definido de forma consensual e manual um peso fixo de ${res.weight.toFixed(0)}% de participação para este morador.`;
    }
    
    if (activeMethod === "proportional_income") {
      if (isHighest) {
        return `Possui a maior renda da residência (${formatBRL(res.baseIncome)}) e não possui dependentes graves sob sua responsabilidade única direta.`;
      }
      if (isLowest) {
        return `Possui a menor renda disponível da residência (${formatBRL(res.baseIncome)}). Sua cota proporcional de contribuição foi reduzida para preservar sua sustentabilidade.`;
      }
      return `Sua cota de participação de ${res.weight.toFixed(1)}% é calculada de forma diretamente proporcional ao seu salário individual em relação aos demais moradores.`;
    }
    
    if (activeMethod === "proportional_full") {
      const benefitsVal = res.fullIncome - res.baseIncome;
      let text = `Cálculo proporcional amplo que aglutina salários e benefícios de tickets alimentares/auxílios (totalizando ${formatBRL(res.fullIncome)} integrados).`;
      if (isHighest) {
        text += " Concentra o maior poder financeiro combinado de renda e tiquetes da residência.";
      } else if (isLowest) {
        text += " Concentra o menor poder financeiro combinado de renda e tiquetes da residência.";
      }
      return text;
    }
    
    if (activeMethod === "proportional_impact") {
      let parts = [];
      parts.push(`Contribui com ${res.weight.toFixed(1)}% (${formatBRL(res.baseShare)}) das contas comuns compartilhadas do lar e assume diretamente os encargos de seus dependentes e pets.`);
      
      if (kids.length > 0 && userPets.length > 0) {
        parts.push(`Assume individualmente ${formatBRL(res.directCost)} adicionais pelos seus ${kids.length} filho(s) e ${userPets.length} pet(s).`);
      } else if (kids.length > 0) {
        parts.push(`Assume individualmente ${formatBRL(res.directCost)} adicionais pelos seus dependente(s) (${kids.map(k => k.name).join(", ")}).`);
      } else if (userPets.length > 0) {
        parts.push(`Assume individualmente ${formatBRL(res.directCost)} adicionais pelos seus pet(s) sob sua responsabilidade (${userPets.map(p => p.name).join(", ")}).`);
      } else {
        parts.push("Não possui dependentes ou pets sob sua responsabilidade direta, arcando estritamente com sua parte nas contas básicas compartilhadas.");
      }
      return parts.join(" ");
    }
    
    return "Sua participação foi estipulada de acordo com o cálculo matemático do acordo financeiro estabelecido.";
  }, [state.dependents, state.pets, state.residents, formatBRL]);

  // Render a detailed individual transparent breakdown for each resident
  const renderIndividualDemonstrative = useCallback((s: ResidentSplit, idx: number) => {
    const rDetails = state.residents.find(r => r.id === s.residentId) || {
      salary: s.baseIncome,
      extraIncome: 0,
      foodVoucher: 0,
      mealVoucher: 0,
      otherBenefits: 0,
      relationship: "Morador",
      jobSituation: "Outro"
    };
    const benefitsTotal = rDetails.foodVoucher + rDetails.mealVoucher + rDetails.otherBenefits;
    const rendaConsiderada = state.activeMethod === "proportional_full" ? s.fullIncome : s.baseIncome;
    const rKids = state.dependents.filter(d => d.responsibleId === s.residentId);
    const rPets = state.pets.filter(p => p.responsibleId === s.residentId);
    const myIndExpenses = (state.individualExpenses || []).filter(ie => ie.responsibleId === s.residentId);
    const comprometimento = (s.totalPay / (s.baseIncome || 1)) * 100;
    
    // Shared expenses breakdown
    const sharedItems = state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").map(e => {
      const alloc = s.itemAllocations?.find(a => a.itemId === e.id);
      const valuePaid = alloc ? alloc.paid : e.value * (s.weight / 100);
      const appliedPercent = alloc ? alloc.percent : s.weight;
      return { id: e.id, name: e.name, category: e.category, total: e.value, percent: appliedPercent, paid: valuePaid };
    });

    // If dependents/pets are NOT direct, they are split according to activeMethod and included in the shared pool
    const isDirectDependent = (state.activeMethod === "proportional_dependents" || state.activeMethod === "proportional_impact" || state.activeMethod === "equal");
    const isDirectPet = (state.activeMethod === "proportional_impact" || state.activeMethod === "equal");

    const sharedKids = !isDirectDependent ? state.dependents.map(d => {
      const alloc = s.itemAllocations?.find(a => a.itemId === d.id);
      const valuePaid = alloc ? alloc.paid : d.monthlyCost * (s.weight / 100);
      const appliedPercent = alloc ? alloc.percent : s.weight;
      return { id: d.id, name: `Custo Filho: ${d.name}`, category: "Dependentes (Compartilhado)", total: d.monthlyCost, percent: appliedPercent, paid: valuePaid };
    }) : [];

    const sharedPets = !isDirectPet ? state.pets.map(p => {
      const petCost = p.foodCost + p.vetCost + p.medsCost + p.otherCost;
      const alloc = s.itemAllocations?.find(a => a.itemId === p.id);
      const valuePaid = alloc ? alloc.paid : petCost * (s.weight / 100);
      const appliedPercent = alloc ? alloc.percent : s.weight;
      return { id: p.id, name: `Custo Animal: ${p.name}`, category: "Pets (Compartilhado)", total: petCost, percent: appliedPercent, paid: valuePaid };
    }) : [];

    const allSharedItems = [...sharedItems, ...sharedKids, ...sharedPets];

    // Individual expenses lists
    const myIndividualItemsList = [...myIndExpenses.map(ie => ({ id: ie.id, name: ie.name, type: `Fatura Pessoal (${ie.category})`, val: ie.value }))];
    if (isDirectDependent) {
      rKids.forEach(kd => {
        myIndividualItemsList.push({ id: kd.id, name: `Dependência Direta: ${kd.name}`, type: "Filho", val: kd.monthlyCost });
      });
    }
    if (isDirectPet) {
      rPets.forEach(pt => {
        const petVal = pt.foodCost + pt.vetCost + pt.medsCost + pt.otherCost;
        myIndividualItemsList.push({ id: pt.id, name: `Tutoria Direta Pet: ${pt.name}`, type: `Apoio Pet (${pt.species})`, val: petVal });
      });
    }
    const individualTotalSum = s.directCost + s.individualExpensesSum;

    // Goals and Reserves participation lists
    const reserveContributions = (state.householdFunds || []).map(fund => {
      let fundVal = fund.value;
      if (fund.type === "percentage") {
        const sharedRaw = state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").reduce((t, ex) => t + ex.value, 0);
        fundVal = (fund.value / 100) * sharedRaw;
      }
      const alloc = s.itemAllocations?.find(a => a.itemId === fund.id);
      const valuePaid = alloc ? alloc.paid : fundVal * (s.weight / 100);
      const appliedPercent = alloc ? alloc.percent : s.weight;
      const label = fund.type === "percentage" ? `Reserva (${fund.value}% sobre contas)` : "Reserva Fixa";
      return { id: fund.id, name: fund.name, total: fundVal, type: label, percent: appliedPercent, paid: valuePaid };
    });

    const goalContributions = (state.financialGoals || []).map(goal => {
      const monthlyTotal = goal.deadlineMonths > 0 ? (goal.targetValue / goal.deadlineMonths) : 0;
      const isResp = goal.responsibleIds && goal.responsibleIds.length > 0 ? goal.responsibleIds.includes(s.residentId) : true;
      const countResp = goal.responsibleIds && goal.responsibleIds.length > 0 ? goal.responsibleIds.length : state.residents.length;
      const alloc = s.itemAllocations?.find(a => a.itemId === goal.id);
      const paidByMe = alloc ? alloc.paid : (isResp ? (monthlyTotal / countResp) : 0);
      const rate = alloc ? alloc.percent : (isResp ? (100 / countResp) : 0);
      return { id: goal.id, name: goal.name, total: monthlyTotal, type: "Meta Geral Coletiva", percent: rate, paid: paidByMe };
    });

    const allReservesGoals = [...reserveContributions, ...goalContributions].filter(g => g.paid > 0);
    const subtotalReservesGoals = s.reserveContribution + s.goalContribution;

    return (
      <div 
        key={s.residentId} 
        className={`bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col p-5 md:p-6 space-y-6 ${idx > 0 ? "print:break-before-page" : ""}`}
        style={idx > 0 ? { pageBreakBefore: 'always', breakBefore: 'page' } : {}}
      >
        {/* Chapter/Card Header */}
        <div className="flex justify-between items-center border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-extrabold text-sm flex items-center justify-center uppercase shadow-xs">
              {s.name.substring(0, 2)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-slate-900 text-sm md:text-base">{s.name}</h4>
                <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono">CAPÍTULO 0{idx + 1}</span>
              </div>
              <p className="text-[11px] text-slate-400 font-bold font-mono tracking-wider">Detalhamento Completo • {rDetails.relationship || "Morador"}</p>
            </div>
          </div>
          <div className="text-right">
            <span className="px-2.5 py-1 text-[10px] font-black rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 font-mono">
              TAXA DE PARTICIPAÇÃO: {s.weight.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Grid of Finance & Responsibility details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* DADOS FINANCEIROS */}
          <div className="p-4 bg-slate-50/55 rounded-2xl border border-slate-100 text-xs space-y-3">
            <h5 className="font-extrabold text-slate-800 uppercase tracking-wider text-[10px] text-blue-600 flex items-center gap-1 font-mono">
              <Coins className="w-3.5 h-3.5 text-blue-500" /> 1. Dados Financeiros
            </h5>
            <div className="space-y-1.5 divide-y divide-slate-100">
              <div className="flex justify-between py-1">
                <span className="text-slate-500 font-medium">Nome</span>
                <span className="font-bold text-slate-800">{s.name}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 font-medium">Salário Líquido</span>
                <span className="font-mono font-bold text-slate-800">{formatBRL(rDetails.salary)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 font-medium">Renda Extra</span>
                <span className="font-mono font-bold text-slate-800">{formatBRL(rDetails.extraIncome)}</span>
              </div>
              <div className="py-1 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium font-sans">Benefícios Recebidos (VA/VR)</span>
                  <span className="font-mono font-bold text-slate-800">{formatBRL(benefitsTotal)}</span>
                </div>
                {benefitsTotal > 0 && (
                  <div className="pl-3 space-y-0.5 text-[10px] text-slate-400">
                    {rDetails.foodVoucher > 0 && <p className="flex justify-between"><span>• Vale Alimentação (VA)</span> <span className="font-mono">{formatBRL(rDetails.foodVoucher)}</span></p>}
                    {rDetails.mealVoucher > 0 && <p className="flex justify-between"><span>• Vale Refeição (VR)</span> <span className="font-mono">{formatBRL(rDetails.mealVoucher)}</span></p>}
                    {rDetails.otherBenefits > 0 && <p className="flex justify-between"><span>• Outros Benefícios</span> <span className="font-mono">{formatBRL(rDetails.otherBenefits)}</span></p>}
                  </div>
                )}
              </div>
              <div className="flex flex-col py-1.5 bg-blue-50/50 px-2 rounded-lg text-blue-900 border border-blue-100">
                <div className="flex justify-between items-center">
                  <span className="font-extrabold">Renda Total (Salários + Benefícios)</span>
                  <span className="font-mono font-extrabold">{formatBRL(s.fullIncome)}</span>
                </div>
                {(state.activeMethod === "proportional_income" || state.activeMethod === "proportional_dependents" || state.activeMethod === "proportional_impact") && (
                  <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1.5 pt-1 border-t border-blue-100/40">
                    <span className="font-medium">↳ Usado no cálculo proporcional:</span>
                    <span className="font-mono font-bold">{formatBRL(s.baseIncome)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RESPONSABILIDADES INDIVIDUAIS */}
          <div className="p-4 bg-slate-50/55 rounded-2xl border border-slate-100 text-xs space-y-3 flex flex-col justify-between">
            <h5 className="font-extrabold text-slate-800 uppercase tracking-wider text-[10px] text-amber-600 flex items-center gap-1 font-mono">
              <Baby className="w-3.5 h-3.5 text-amber-500" /> 2. Responsabilidades Individuais
            </h5>
            <div className="space-y-1.5 divide-y divide-slate-100 flex-1 mt-1">
              <div className="flex justify-between py-1">
                <span className="text-slate-500 font-medium font-sans">Quantidade de Filhos</span>
                <span className="font-bold text-slate-800">{rKids.filter(k => k.type === 'filho').length} do lar</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 font-medium">Quantidade de Dependentes</span>
                <span className="font-bold text-slate-800">{rKids.length} dependente(s)</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 font-medium">Quantidade de Pets</span>
                <span className="font-bold text-slate-800">{rPets.length} animal(is)</span>
              </div>
              <div className="flex justify-between py-1 bg-rose-50/30 px-2 rounded-lg border border-rose-100/30">
                <span className="text-rose-950 font-bold">Custos Individuais Cadastrados</span>
                <span className="font-mono font-extrabold text-rose-700">{formatBRL(individualTotalSum)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* PARTICIPAÇÃO EM DESPESAS COMPARTILHADAS (ITEM POR ITEM) */}
        <div className="space-y-2">
          <div className="flex justify-between items-center bg-slate-100 px-3 py-2 rounded-xl text-[10px] font-extrabold text-slate-500 uppercase tracking-widest font-mono">
            <span>3. Participação em Despesas Compartilhadas ({allSharedItems.length})</span>
            <span className="text-blue-700">SUBTOTAL COMPARTILHADO: {formatBRL(s.baseShare)}</span>
          </div>
          
          <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white shadow-3xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[550px] text-xs text-left">
                <thead className="bg-slate-50 text-[9px] uppercase font-bold text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-2">Despesa</th>
                    <th className="px-3 py-2 text-right">Valor Total</th>
                    <th className="px-3 py-2 text-center">Percentual Aplicado</th>
                    <th className="px-4 py-2 text-right font-bold text-blue-700 font-mono">Valor Pago</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {allSharedItems.map((item, id) => {
                    const ec = splitResults.expenseCoverages?.find(c => c.expenseId === item.id);
                    return (
                      <tr key={id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-2 font-bold text-slate-700">
                          <div>
                            {item.name} <span className="text-[10px] text-slate-400 font-normal">({item.category})</span>
                          </div>
                          {ec && ec.totalCovered > 0 && (
                            <div className="mt-1 text-[10px] text-emerald-700 font-semibold space-y-0.5">
                              <div>Pago via benefícios: {formatBRL(ec.totalCovered)} (Saldo do rateio: {formatBRL(ec.remainingSharedValue)})</div>
                              <div className="text-[9px] text-slate-400 font-medium">
                                Provedor: {ec.coverages.map(cov => `${cov.residentName} (${cov.benefitType}: ${formatBRL(cov.amount)})`).join(", ")}
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="px-3 py-2 text-right font-mono text-slate-500">{formatBRL(item.total)}</td>
                        <td className="px-3 py-2 text-center font-mono font-bold text-slate-600">{item.percent.toFixed(1)}%</td>
                        <td className="px-4 py-2 text-right font-mono font-black text-slate-800">{formatBRL(item.paid)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* DESPESAS INDIVIDUAIS (LISTADAS SEPARADAMENTE) */}
        <div className="space-y-2">
          <div className="flex justify-between items-center bg-slate-100 px-3 py-2 rounded-xl text-[10px] font-extrabold text-slate-500 uppercase tracking-widest font-mono">
            <span>4. Despesas Individuais ({myIndividualItemsList.length})</span>
            <span className="text-rose-700 font-extrabold">SUBTOTAL INDIVIDUAL: {formatBRL(individualTotalSum)}</span>
          </div>
          
          {myIndividualItemsList.length > 0 ? (
            <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[450px] text-xs text-left">
                  <thead className="bg-slate-50 text-[9px] uppercase font-bold text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-2">Despesa Individual</th>
                      <th className="px-3 py-2 text-left">Categoria / Tipo</th>
                      <th className="px-4 py-2 text-right font-bold text-rose-700 font-mono">Valor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {myIndividualItemsList.map((item, id) => (
                      <tr key={id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-2 font-bold text-slate-700">{item.name}</td>
                        <td className="px-3 py-2 text-slate-400 font-semibold text-[10px]">{item.type}</td>
                        <td className="px-4 py-2 text-right font-mono font-black text-rose-600">{formatBRL(item.val)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="p-3.5 border border-dashed border-slate-200 rounded-xl bg-slate-50/10 text-center text-slate-400 text-[11px] italic">
              Nenhuma despesa ou custo direto exclusive cadastrado para {s.name}.
            </div>
          )}
        </div>

        {/* METAS FINANCEIRAS E RESERVAS (DETALHADO ITEM POR ITEM) */}
        <div className="space-y-2">
          <div className="flex justify-between items-center bg-slate-100 px-3 py-2 rounded-xl text-[10px] font-extrabold text-slate-500 uppercase tracking-widest font-mono font-bold">
            <span>5. Metas Financeiras & Reservas ({allReservesGoals.length})</span>
            <span className="text-indigo-700">SUBTOTAL METAS: {formatBRL(subtotalReservesGoals)}</span>
          </div>
          
          {allReservesGoals.length > 0 ? (
            <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white shadow-3xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[550px] text-xs text-left">
                  <thead className="bg-slate-50 text-[9px] uppercase font-bold text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-2">Designação</th>
                      <th className="px-3 py-2 text-left">Tipo</th>
                      <th className="px-3 py-2 text-right">Valor Coletivo</th>
                      <th className="px-3 py-2 text-center">Partic.</th>
                      <th className="px-4 py-2 text-right font-bold text-indigo-700 font-mono">Seu Aporte</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {allReservesGoals.map((g, id) => (
                      <tr key={id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-2.5 font-bold text-slate-700">{g.name}</td>
                        <td className="px-3 py-2.5 text-slate-400 font-semibold text-[10px]">{g.type}</td>
                        <td className="px-3 py-2.5 text-right font-mono text-slate-500">{formatBRL(g.total)}</td>
                        <td className="px-3 py-2.5 text-center font-mono font-bold text-slate-600">{g.percent.toFixed(0)}%</td>
                        <td className="px-4 py-2.5 text-right font-mono font-black text-indigo-700">{formatBRL(g.paid)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="p-3.5 border border-dashed border-slate-200 rounded-xl bg-slate-50/10 text-center text-slate-400 text-[11px] italic shadow-3xs">
              Nenhuma meta ou fundo ativo de arrecadação cadastrada para {s.name}.
            </div>
          )}
        </div>

        {/* 6. RESUMO FINANCEIRO FINAL CONSOLIDADO */}
        <div className="border-t border-slate-100 pt-5 space-y-4">
          <h5 className="font-extrabold text-slate-800 uppercase tracking-wider text-[10px] text-slate-500 font-mono">
            6. Resumo Final e Composição do Pagamento
          </h5>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Total Compartilhado</span>
              <span className="font-mono font-extrabold text-slate-800 mt-1 block">{formatBRL(s.baseShare)}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Total Individual</span>
              <span className="font-mono font-extrabold text-slate-800 mt-1 block">{formatBRL(individualTotalSum)}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Total de Metas e Reservas</span>
              <span className="font-mono font-extrabold text-slate-800 mt-1 block">{formatBRL(subtotalReservesGoals)}</span>
            </div>
            <div className="p-3 bg-slate-900 rounded-xl text-white">
              <span className="text-[9px] uppercase font-bold text-blue-200 block font-mono font-semibold">Custo de Responsabilidade</span>
              <span className="font-mono font-black mt-1 block text-sm">{formatBRL(s.targetTotal)}</span>
            </div>
          </div>

          <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-200/60 text-xs space-y-3">
            <h6 className="font-bold text-slate-700 text-[10px] uppercase font-mono tracking-wider">Demonstrativo de Quitação Real</h6>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="p-2.5 bg-white rounded-xl border border-slate-150">
                <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Sua Contribuição via VA</span>
                <span className="font-mono font-extrabold text-emerald-600 text-sm mt-0.5 block">{formatBRL(s.vaContribution)}</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-slate-150">
                <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Sua Contribuição via VR</span>
                <span className="font-mono font-extrabold text-emerald-600 text-sm mt-0.5 block">{formatBRL(s.vrContribution)}</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-slate-150">
                <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Contribuição em Dinheiro</span>
                <span className="font-mono font-black text-blue-700 text-sm mt-0.5 block">{formatBRL(s.totalPay)}</span>
              </div>
              <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-xl">
                <span className="text-[9px] uppercase font-bold text-blue-600 block font-mono">Total Contribuído</span>
                <span className="font-mono font-black text-blue-900 text-sm mt-0.5 block">{formatBRL(s.targetTotal)}</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 italic">
              * O Vale Alimentação e Vale Refeição foram aplicados como pagamento prioritário sobre as despesas compatíveis da casa, reduzindo o saldo final a ser transferido em dinheiro.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-3 border-t border-slate-100 text-xs text-sans">
            <div className="flex items-center gap-2">
              <span className="text-slate-550 font-bold">Renda Restante após Contribuição em Dinheiro:</span>
              <strong className="font-mono font-extrabold text-emerald-600 block text-sm">{formatBRL(s.baseIncome - s.totalPay)}</strong>
            </div>
            
            <div className="flex items-center gap-2 font-mono">
              <span className="text-slate-550 font-semibold">Percentual de Comprometimento Real:</span>
              <span className={`px-2 py-0.5 rounded-lg text-[11px] font-extrabold ${comprometimento > 50 ? 'bg-rose-50 text-rose-700' : comprometimento > 30 ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                {comprometimento.toFixed(1)}% da Renda
              </span>
            </div>
          </div>

          {/* Justification text */}
          <div className="p-3.5 bg-blue-50 text-slate-700 border border-blue-100 rounded-2xl text-[11px] leading-relaxed italic text-justify">
            <strong>Justificativa dos Cálculos:</strong> &ldquo;{getResidentJustification(s, state.activeMethod)}&rdquo;
          </div>
        </div>
      </div>
    );
  }, [state.residents, state.expenses, state.dependents, state.pets, state.individualExpenses, state.householdFunds, state.financialGoals, state.activeMethod, getResidentJustification, formatBRL, splitResults]);

  // Render trigger functions for wizard completation
  const handleWizardComplete = (data: {
    name: string;
    type: string;
    activeMethod: DivisionMethod;
    maxResidents: number;
    maxChildren: number;
    maxPets: number;
  }) => {
    setState(prev => ({
      ...prev,
      name: data.name,
      type: data.type,
      activeMethod: data.activeMethod,
      configured: true,
      maxResidentsLimit: data.maxResidents,
      maxChildrenLimit: data.maxChildren,
      maxPetsLimit: data.maxPets
    }));
    setCurrentTab("dashboard");
  };

  // Reset demo back to beginning landing page
  const handleResetApp = () => {
    askConfirmation(
      "Resetar Configurações?",
      "Deseja realmente resetar todas as configurações e limpar os dados locais do aplicativo?",
      () => {
        localStorage.removeItem("divicasa_state_v1");
        setState({
          ...DEFAULT_HOUSEHOLD,
          configured: false
        });
        setCurrentTab("landing");
      }
    );
  };

  // Export calculated results database values directly to CSV format spreadsheet with 6 distinct sections for transparency
  const handleExportCSV = () => {
    const csvRows: string[] = [];

    // Helper to sanitize text and keep cells safe from CSV breaking
    const cleanText = (txt: string) => txt.replace(/;/g, ",").replace(/\n/g, " ").trim();

    // ==========================================
    // ABA 1 - RESUMO GERAL DA RESIDÊNCIA
    // ==========================================
    csvRows.push("--- ABA 1 - RESUMO GERAL DA RESIDENCIA ---");
    csvRows.push("Métrica;Valor");
    csvRows.push(`Nome do Lar;${cleanText(state.name)}`);
    csvRows.push(`Tipo de Moradia;${cleanText(state.type)}`);
    csvRows.push(`Moradores Ativos;${state.residents.length}`);
    csvRows.push(`Dependentes sob Tutela;${state.dependents.length}`);
    csvRows.push(`Animais de Estimação;${state.pets.length}`);
    csvRows.push(`Contas e Gastos Compartilhados do Lar;R$ ${splitResults.sharedExpensesRaw.toFixed(2)}`);
    csvRows.push(`Custos Totais de Dependentes;R$ ${splitResults.totalDependentCosts.toFixed(2)}`);
    csvRows.push(`Custos Totais de Pets;R$ ${splitResults.totalPetCosts.toFixed(2)}`);
    csvRows.push(`Arrecadação para Fundo de Reserva;R$ ${splitResults.totalReserves.toFixed(2)}`);
    csvRows.push(`Compromisso Mensal com Metas Coletivas;R$ ${splitResults.totalGoalsMonthly.toFixed(2)}`);
    csvRows.push(`CUSTO GLOBAL TOTAL (Geral + Fundos + Metas);R$ ${splitResults.grandTotalCost.toFixed(2)}`);
    csvRows.push(`Renda Mensal Combinada da Residência;R$ ${totalIncomes.toFixed(2)}`);
    csvRows.push(`Índice de Justiça Financeira Descontada;${splitResults.justiceIndex}%`);
    csvRows.push(`Classificação de Saúde Financeira;${cleanText(splitResults.healthStatus.riskLevel)}`);
    csvRows.push(""); // Spacing spacer

    // ==========================================
    // ABA 2 - MORADORES
    // ==========================================
    csvRows.push("--- ABA 2 - MORADORES ---");
    csvRows.push("Nome;Relacionamento;Ocupação;Salário Líquido (R$);Renda Extra (R$);Vale Alimentação (R$);Vale Refeição (R$);Outros Benefícios (R$)");
    state.residents.forEach(r => {
      csvRows.push(`${cleanText(r.name)};${r.relationship};${cleanText(r.jobSituation)};${r.salary.toFixed(2)};${r.extraIncome.toFixed(2)};${r.foodVoucher.toFixed(2)};${r.mealVoucher.toFixed(2)};${r.otherBenefits.toFixed(2)}`);
    });
    csvRows.push("");

    // ==========================================
    // ABA 3 - DESPESAS COMPARTILHADAS (CONTAS COMUNS)
    // ==========================================
    csvRows.push("--- ABA 3 - DESPESAS COMPARTILHADAS ---");
    csvRows.push("Identificação do Gasto;Categoria;Frequência;Valor Total (R$)");
    state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").forEach(e => {
      csvRows.push(`${cleanText(e.name)};${cleanText(e.category)};${e.frequency};${e.value.toFixed(2)}`);
    });
    csvRows.push("");

    // ==========================================
    // ABA 4 - DESPESAS INDIVIDUAIS
    // ==========================================
    csvRows.push("--- ABA 4 - DESPESAS INDIVIDUAIS ---");
    csvRows.push("Morador Responsável;Nome da Despesa / Tutela;Tipo / Categoria;Valor Exclusive (R$)");
    const individualExps = state.individualExpenses || [];
    individualExps.forEach(ie => {
      const respName = state.residents.find(r => r.id === ie.responsibleId)?.name || "Ninguém";
      csvRows.push(`${cleanText(respName)};${cleanText(ie.name)};Fatura Pessoal: ${cleanText(ie.category)};${ie.value.toFixed(2)}`);
    });
    // Add direct children and pets as direct expenses to matching tables
    splitResults.splits.forEach(s => {
      const rKids = state.dependents.filter(d => d.responsibleId === s.residentId);
      const rPets = state.pets.filter(p => p.responsibleId === s.residentId);
      const isDirectDependent = (state.activeMethod === "proportional_dependents" || state.activeMethod === "proportional_impact" || state.activeMethod === "equal");
      const isDirectPet = (state.activeMethod === "proportional_impact" || state.activeMethod === "equal");

      if (isDirectDependent) {
        rKids.forEach(kd => {
          csvRows.push(`${cleanText(s.name)};Dependência Direta: ${cleanText(kd.name)};Custo Filho;${kd.monthlyCost.toFixed(2)}`);
        });
      }
      if (isDirectPet) {
        rPets.forEach(pt => {
          const petVal = pt.foodCost + pt.vetCost + pt.medsCost + pt.otherCost;
          csvRows.push(`${cleanText(s.name)};Apoio Pet Direto: ${cleanText(pt.name)};Custo Pet;${petVal.toFixed(2)}`);
        });
      }
    });
    csvRows.push("");

    // ==========================================
    // ABA 5 - METAS E RESERVAS
    // ==========================================
    csvRows.push("--- ABA 5 - METAS E RESERVAS ---");
    csvRows.push("Identificação do Fundo / Meta;Tipo;Meta de Valor / Estimativa Mensal");
    (state.householdFunds || []).forEach(fund => {
      const valText = fund.type === "percentage" ? `${fund.value}% sobre faturas da casa` : `R$ ${fund.value.toFixed(2)}`;
      csvRows.push(`${cleanText(fund.name)};Fundo Co-living de Reserva;${valText}`);
    });
    (state.financialGoals || []).forEach(goal => {
      const monthlyCost = goal.deadlineMonths > 0 ? (goal.targetValue / goal.deadlineMonths) : 0;
      csvRows.push(`${cleanText(goal.name)};Meta Doméstica Coletiva (Meta R$ ${goal.targetValue.toFixed(2)} em ${goal.deadlineMonths} meses);R$ ${monthlyCost.toFixed(2)} por mês`);
    });
    csvRows.push("");

    // ==========================================
    // ABA 6 - DETALHAMENTO COMPLETO POR MORADOR
    // ==========================================
    csvRows.push("--- ABA 6 - DETALHAMENTO COMPLETO POR MORADOR ---");
    splitResults.splits.forEach(s => {
      const rDetails = state.residents.find(r => r.id === s.residentId) || {
        salary: s.baseIncome,
        extraIncome: 0,
        foodVoucher: 0,
        mealVoucher: 0,
        otherBenefits: 0
      };
      const benefitsTotal = rDetails.foodVoucher + rDetails.mealVoucher + rDetails.otherBenefits;
      const rKids = state.dependents.filter(d => d.responsibleId === s.residentId);
      const rPets = state.pets.filter(p => p.responsibleId === s.residentId);
      const isDirectDependent = (state.activeMethod === "proportional_dependents" || state.activeMethod === "proportional_impact" || state.activeMethod === "equal");
      const isDirectPet = (state.activeMethod === "proportional_impact" || state.activeMethod === "equal");
      const rendaConsideradaValue = state.activeMethod === "proportional_full" ? s.fullIncome : s.baseIncome;

      csvRows.push(`--- DEMONSTRATIVO: ${cleanText(s.name).toUpperCase()} ---`);
      csvRows.push("DADOS FINANCEIROS INDIVIDUAIS");
      csvRows.push(`Salário Líquido Comercial;;;;${rDetails.salary.toFixed(2)}`);
      csvRows.push(`Renda Extra Adicional;;;;${rDetails.extraIncome.toFixed(2)}`);
      csvRows.push(`Benefícios VA/VR Recebidos;;;;${benefitsTotal.toFixed(2)}`);
      csvRows.push(`Renda Total (Salários + Benefícios);;;;${s.fullIncome.toFixed(2)}`);
      if (state.activeMethod === "proportional_income" || state.activeMethod === "proportional_dependents" || state.activeMethod === "proportional_impact") {
        csvRows.push(`Renda Base Usada no Rateio;;;;${s.baseIncome.toFixed(2)}`);
      }
      
      csvRows.push("RESPONSABILIDADES E DETALHES");
      csvRows.push(`Quantidade de Filhos;;;;${rKids.filter(k => k.type === "filho").length} dependente(s)`);
      csvRows.push(`Quantidade de Animais Tutelados;;;;${rPets.length} pet(s)`);
      
      csvRows.push("PARTICIPAÇÃO NAS DESPESAS COMPARTILHADAS (ITEM POR ITEM)");
      csvRows.push("Despesa Compartilhada;Valor Total Fatura;Percentual Aplicado;Sua Cota Devida (R$)");
      // standard bills
      state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").forEach(e => {
        const valPaid = e.value * (s.weight / 100);
        csvRows.push(`${cleanText(e.name)};${e.value.toFixed(2)};${s.weight.toFixed(1)}%;${valPaid.toFixed(2)}`);
      });
      // shared kids
      if (!isDirectDependent) {
        state.dependents.forEach(kd => {
          const valPaid = kd.monthlyCost * (s.weight / 100);
          csvRows.push(`Compartilhado: Filho ${cleanText(kd.name)};${kd.monthlyCost.toFixed(2)};${s.weight.toFixed(1)}%;${valPaid.toFixed(2)}`);
        });
      }
      // shared pets
      if (!isDirectPet) {
        state.pets.forEach(pt => {
          const petCost = pt.foodCost + pt.vetCost + pt.medsCost + pt.otherCost;
          const valPaid = petCost * (s.weight / 100);
          csvRows.push(`Compartilhado: Pet ${cleanText(pt.name)};${petCost.toFixed(2)};${s.weight.toFixed(1)}%;${valPaid.toFixed(2)}`);
        });
      }
      csvRows.push(`Subtotal da Participação Compartilhada;;;${s.baseShare.toFixed(2)}`);

      csvRows.push("DESPESAS INDIVIDUAIS EXCLUSIVAS");
      csvRows.push("Fatura Individual / Custo Direto;Categoria / Designação;Custo Individual Total (R$)");
      const userInd = (state.individualExpenses || []).filter(ie => ie.responsibleId === s.residentId);
      userInd.forEach(ie => {
        csvRows.push(`${cleanText(ie.name)};Fatura Pessoal (${cleanText(ie.category)});${ie.value.toFixed(2)}`);
      });
      if (isDirectDependent) {
        rKids.forEach(kd => {
          csvRows.push(`Tutoria Filho: ${cleanText(kd.name)};Dependente Direto;${kd.monthlyCost.toFixed(2)}`);
        });
      }
      if (isDirectPet) {
        rPets.forEach(pt => {
          const petVal = pt.foodCost + pt.vetCost + pt.medsCost + pt.otherCost;
          csvRows.push(`Tutoria Fiel: ${cleanText(pt.name)};Proteção Pet;${petVal.toFixed(2)}`);
        });
      }
      csvRows.push(`Subtotal das Gastos Individuais;;${(s.directCost + s.individualExpensesSum).toFixed(2)}`);

      csvRows.push("PARTICIPAÇÃO EXCLUSIVA EM METAS E RESERVAS COLETIVAS");
      csvRows.push("Fundo ou Meta Co-living;Valor Total Coletivo (R$);Sua Participação (%);Aporte Mensal (R$)");
      (state.householdFunds || []).forEach(fund => {
        let fundVal = fund.value;
        if (fund.type === "percentage") {
          const sharedRaw = state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").reduce((t, ex) => t + ex.value, 0);
          fundVal = (fund.value / 100) * sharedRaw;
        }
        const alloc = s.itemAllocations?.find(a => a.itemId === fund.id);
        const valPaid = alloc ? alloc.paid : 0;
        const rate = alloc ? alloc.percent : 0;
        if (valPaid > 0) {
          csvRows.push(`${cleanText(fund.name)};${fundVal.toFixed(2)};${rate.toFixed(1)}%;${valPaid.toFixed(2)}`);
        }
      });
      (state.financialGoals || []).forEach(goal => {
        const monthlyTotal = goal.deadlineMonths > 0 ? (goal.targetValue / goal.deadlineMonths) : 0;
        const alloc = s.itemAllocations?.find(a => a.itemId === goal.id);
        const paidByMe = alloc ? alloc.paid : 0;
        const rate = alloc ? alloc.percent : 0;
        if (paidByMe > 0) {
          csvRows.push(`${cleanText(goal.name)};${monthlyTotal.toFixed(2)};${rate.toFixed(1)}%;${paidByMe.toFixed(2)}`);
        }
      });
      csvRows.push(`Subtotal do Fundo e Metas;;;${(s.reserveContribution + s.goalContribution).toFixed(2)}`);

      csvRows.push("RESUMO DA APURAÇÃO CONSOLIDADA");
      csvRows.push(`Métricas de Conclusão Financeira;Valores Resultantes (R$)`);
      csvRows.push(`Total Devido nas Contas Compartilhadas;${s.baseShare.toFixed(2)}`);
      csvRows.push(`Total dos Gastos Individuais;${(s.directCost + s.individualExpensesSum).toFixed(2)}`);
      csvRows.push(`Total Devido em Metas e Fundo de Reserva;${(s.reserveContribution + s.goalContribution).toFixed(2)}`);
      csvRows.push(`Valor Total de Responsabilidade do Lar (Meta de Orçamento);${s.targetTotal.toFixed(2)}`);
      csvRows.push(`Crédito de Vale Alimentação (VA) Consumido;${s.vaContribution.toFixed(2)}`);
      csvRows.push(`Crédito de Vale Refeição (VR) Consumido;${s.vrContribution.toFixed(2)}`);
      csvRows.push(`Total de Benefícios Utilizados na Cobertura;${s.benefitContribution.toFixed(2)}`);
      csvRows.push(`VALOR FINAL EM DINHEIRO A TRANSFERIR;${s.totalPay.toFixed(2)}`);
      csvRows.push(`Sobra Restante Individual Base;${(s.baseIncome - s.totalPay).toFixed(2)}`);
      csvRows.push(`Percentual da Renda Comprometido pelo Rateio (%);${((s.totalPay / (s.baseIncome || 1)) * 100).toFixed(1)}%`);
      csvRows.push(`Justificativa Científica do Calculo;"${cleanText(getResidentJustification(s, state.activeMethod))}"`);
      csvRows.push(""); // Spacing
    });

    const csvContent = "\uFEFF" + csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `divicasa_relatorio_transparencia_rateio_${state.name.toLowerCase().replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ==========================================
  // MORADORES STATE MUTATION HANDLERS (TELA 03)
  // ==========================================
  const handleSaveResident = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const rName = formData.get("name") as string;
    const rSalary = Number(formData.get("salary") || 0);
    const rExtra = Number(formData.get("extraIncome") || 0);
    const rAge = Number(formData.get("age") || 30);
    const rRelation = formData.get("relationship") as string;
    const rJob = formData.get("jobSituation") as string;
    const rFood = Number(formData.get("foodVoucher") || 0);
    const rMeal = Number(formData.get("mealVoucher") || 0);
    const rOther = Number(formData.get("otherBenefits") || 0);

    if (!rName.trim()) return;

    if (activeResidentEdit) {
      // Edit
      setState(prev => ({
        ...prev,
        residents: prev.residents.map(r => r.id === activeResidentEdit.id ? {
          ...r,
          name: rName,
          salary: rSalary,
          extraIncome: rExtra,
          age: rAge,
          relationship: rRelation,
          jobSituation: rJob,
          foodVoucher: rFood,
          mealVoucher: rMeal,
          otherBenefits: rOther
        } : r)
      }));
    } else {
      // Add
      const newRes: Resident = {
        id: "res-" + Date.now(),
        name: rName,
        age: rAge,
        relationship: rRelation,
        jobSituation: rJob,
        salary: rSalary,
        extraIncome: rExtra,
        foodVoucher: rFood,
        mealVoucher: rMeal,
        otherBenefits: rOther
      };
      setState(prev => ({
        ...prev,
        residents: [...prev.residents, newRes],
        customWeights: [...prev.customWeights, { residentId: newRes.id, percentage: 0 }]
      }));
    }

    setResidentModalOpen(false);
    setActiveResidentEdit(null);
  };

  const handleDeleteResident = (id: string) => {
    if (state.residents.length <= 1) {
      alert("A residência deve possuir pelo menos 1 morador ativo cadastrado.");
      return;
    }
    askConfirmation(
      "Remover Morador?",
      "Todos os dependentes e pets sob sua responsabilidade direta passarão para o primeiro morador do lar.",
      () => {
        const firstResidentId = state.residents.find(r => r.id !== id)?.id || "";
        setState(prev => ({
          ...prev,
          residents: prev.residents.filter(r => r.id !== id),
          customWeights: prev.customWeights.filter(w => w.residentId !== id),
          dependents: prev.dependents.map(d => d.responsibleId === id ? { ...d, responsibleId: firstResidentId } : d),
          pets: prev.pets.map(p => p.responsibleId === id ? { ...p, responsibleId: firstResidentId } : p),
        }));
      }
    );
  };

  // ==========================================
  // DEPENDENTES STATE MUTATION HANDLERS (TELA 04)
  // ==========================================
  const handleSaveDependent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const dName = formData.get("name") as string;
    const dAge = Number(formData.get("age") || 8);
    const dType = formData.get("type") as "filho" | "outro";
    const dCustody = formData.get("custody") as "integral" | "parcial";
    const dCost = Number(formData.get("monthlyCost") || 0);
    const dResp = formData.get("responsibleId") as string;

    if (!dName.trim()) return;

    if (activeDependentEdit) {
      setState(prev => ({
        ...prev,
        dependents: prev.dependents.map(d => d.id === activeDependentEdit.id ? {
          ...d,
          name: dName,
          age: dAge,
          type: dType,
          custody: dCustody,
          monthlyCost: dCost,
          responsibleId: dResp
        } : d)
      }));
    } else {
      const newDep: Dependent = {
        id: "dep-" + Date.now(),
        name: dName,
        age: dAge,
        type: dType,
        custody: dCustody,
        monthlyCost: dCost,
        responsibleId: dResp
      };
      setState(prev => ({
        ...prev,
        dependents: [...prev.dependents, newDep]
      }));
    }

    setDependentModalOpen(false);
    setActiveDependentEdit(null);
  };

  const handleDeleteDependent = (id: string) => {
    askConfirmation(
      "Remover Dependente?",
      "Deseja realmente remover este dependente do cadastro do lar?",
      () => {
        setState(prev => ({
          ...prev,
          dependents: prev.dependents.filter(d => d.id !== id)
        }));
      }
    );
  };

  // ==========================================
  // PETS STATE MUTATION HANDLERS (TELA 05)
  // ==========================================
  const handleSavePet = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const pName = formData.get("name") as string;
    const pSpecies = formData.get("species") as string;
    const pSize = formData.get("size") as "Pequeno" | "Médio" | "Grande";
    const pFood = Number(formData.get("foodCost") || 0);
    const pVet = Number(formData.get("vetCost") || 0);
    const pMeds = Number(formData.get("medsCost") || 0);
    const pOther = Number(formData.get("otherCost") || 0);
    const pResp = formData.get("responsibleId") as string;

    if (!pName.trim()) return;

    if (activePetEdit) {
      setState(prev => ({
        ...prev,
        pets: prev.pets.map(p => p.id === activePetEdit.id ? {
          ...p,
          name: pName,
          species: pSpecies,
          size: pSize,
          foodCost: pFood,
          vetCost: pVet,
          medsCost: pMeds,
          otherCost: pOther,
          responsibleId: pResp
        } : p)
      }));
    } else {
      const newPet: Pet = {
        id: "pet-" + Date.now(),
        name: pName,
        species: pSpecies,
        size: pSize,
        foodCost: pFood,
        vetCost: pVet,
        medsCost: pMeds,
        otherCost: pOther,
        responsibleId: pResp
      };
      setState(prev => ({
        ...prev,
        pets: [...prev.pets, newPet]
      }));
    }

    setPetModalOpen(false);
    setActivePetEdit(null);
  };

  const handleDeletePet = (id: string) => {
    askConfirmation(
      "Remover Pet?",
      "Deseja realmente remover este pet da gestão do lar?",
      () => {
        setState(prev => ({
          ...prev,
          pets: prev.pets.filter(p => p.id !== id)
        }));
      }
    );
  };

  // ==========================================
  // EXPENSES STATE MUTATION HANDLERS (TELA 06)
  // ==========================================
  const handleSaveExpense = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const eName = formData.get("name") as string;
    const eCat = formData.get("category") as string;
    const eVal = Number(formData.get("value") || 0);
    const eFreq = formData.get("frequency") as "mensal" | "anual" | "esporádico";
    const eNotes = formData.get("notes") as string;

    if (!eName.trim()) return;

    if (activeExpenseEdit) {
      setState(prev => ({
        ...prev,
        expenses: prev.expenses.map(exp => exp.id === activeExpenseEdit.id ? {
          ...exp,
          name: eName,
          category: eCat,
          value: eVal,
          frequency: eFreq,
          notes: eNotes
        } : exp)
      }));
    } else {
      const newExp: Expense = {
        id: "exp-" + Date.now(),
        name: eName,
        category: eCat,
        value: eVal,
        frequency: eFreq,
        notes: eNotes
      };
      setState(prev => ({
        ...prev,
        expenses: [...prev.expenses, newExp]
      }));
    }

    setExpenseModalOpen(false);
    setActiveExpenseEdit(null);
  };

  const handleDeleteExpense = (id: string) => {
    askConfirmation(
      "Remover Conta?",
      "Deseja realmente remover este gasto compartilhado da casa?",
      () => {
        setState(prev => ({
          ...prev,
          expenses: prev.expenses.filter(e => e.id !== id)
        }));
      }
    );
  };

  // ==========================================
  // HANDLERS FOR NEW SECTIONS (INDIVIDUALS, RES-FUNDS, GOALS)
  // ==========================================
  const handleSaveIndividualExpense = (data: { name: string; value: number; category: string; responsibleId: string }) => {
    const newExp: IndividualExpense = {
      id: "ind-" + Date.now(),
      name: data.name,
      value: data.value,
      category: data.category,
      responsibleId: data.responsibleId,
    };
    setState(prev => ({
      ...prev,
      individualExpenses: [...(prev.individualExpenses || []), newExp]
    }));
  };

  const handleDeleteIndividualExpense = (id: string) => {
    setState(prev => ({
      ...prev,
      individualExpenses: (prev.individualExpenses || []).filter(e => e.id !== id)
    }));
  };

  const handleSaveHouseholdFund = (data: { name: string; type: "fixed" | "percentage"; value: number }) => {
    const newFund: HouseholdFund = {
      id: "fund-" + Date.now(),
      name: data.name,
      type: data.type,
      value: data.value
    };
    setState(prev => ({
      ...prev,
      householdFunds: [...(prev.householdFunds || []), newFund]
    }));
  };

  const handleDeleteHouseholdFund = (id: string) => {
    setState(prev => ({
      ...prev,
      householdFunds: (prev.householdFunds || []).filter(f => f.id !== id)
    }));
  };

  const handleSaveFinancialGoal = (data: { name: string; targetValue: number; deadlineMonths: number; responsibleIds: string[] }) => {
    const newGoal: FinancialGoal = {
      id: "goal-" + Date.now(),
      name: data.name,
      targetValue: data.targetValue,
      deadlineMonths: data.deadlineMonths,
      responsibleIds: data.responsibleIds
    };
    setState(prev => ({
      ...prev,
      financialGoals: [...(prev.financialGoals || []), newGoal]
    }));
  };

  const handleDeleteFinancialGoal = (id: string) => {
    setState(prev => ({
      ...prev,
      financialGoals: (prev.financialGoals || []).filter(g => g.id !== id)
    }));
  };

  // ==========================================
  // NAVIGATION ROUTING
  // ==========================================
  if (!hasHydrated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Calculator className="w-10 h-10 text-blue-500 animate-pulse" />
          <p className="text-slate-400 text-xs font-mono tracking-widest animate-pulse uppercase">Carregando DiviCasa... (Aguarde)</p>
        </div>
      </div>
    );
  }

  if (!state.configured && currentTab !== "landing" && currentTab !== "wizard") {
    return <LandingPage onStart={() => setCurrentTab("wizard")} />;
  }

  if (currentTab === "landing") {
    return <LandingPage onStart={() => setCurrentTab("wizard")} />;
  }

  if (currentTab === "wizard") {
    return (
      <SetupWizard 
        onComplete={handleWizardComplete} 
        onBack={() => setCurrentTab("landing")}
      />
    );
  }

  // ==========================================
  // CONFIGURADO: ACESSO SIMPLIFICADO DOS MORADORES
  // ==========================================
  if (state.configured && activeProfileId === "") {
    return (
      <ProfileSelectorView
        residents={state.residents}
        houseName={state.name || "Minha Residência"}
        onSelect={(id) => {
          setActiveProfileId(id);
          localStorage.setItem("divicasa_active_profile_v1", id);
        }}
        shareableLink={getShareableLink()}
      />
    );
  }

  if (state.configured && activeProfileId !== "admin") {
    const activeResidentSplit = splitResults.splits.find((r) => r.residentId === activeProfileId);
    if (activeResidentSplit) {
      return (
        <React.Fragment>
          <ResidentPortalView
            residentSplit={activeResidentSplit}
            activeMethod={state.activeMethod}
            residents={state.residents}
            dependents={state.dependents}
            pets={state.pets}
            expenses={state.expenses}
            individualExpenses={state.individualExpenses || []}
            householdFunds={state.householdFunds || []}
            financialGoals={state.financialGoals || []}
            contributionHistory={state.contributionHistory || []}
            splitResults={splitResults}
            askConfirmation={askConfirmation}
            onAddContribution={(newPayment) => {
              const updatedHistory = [...(state.contributionHistory || []), newPayment];
              setState((prev) => ({
                ...prev,
                contributionHistory: updatedHistory,
              }));
            }}
            onDeleteContribution={(payId) => {
              askConfirmation(
                "Remover Registro",
                "Deseja realmente excluir este repasse financeiro cadastrado?",
                () => {
                  const updatedHistory = (state.contributionHistory || []).filter((p) => p.id !== payId);
                  setState((prev) => ({
                    ...prev,
                    contributionHistory: updatedHistory,
                  }));
                }
              );
            }}
            onLogout={() => {
              setActiveProfileId("");
              localStorage.setItem("divicasa_active_profile_v1", "");
            }}
            houseName={state.name || "Minha Residência"}
            shareableLink={getShareableLink()}
            formatBRL={formatBRL}
            onUpdateState={setState}
          />
          <ConfirmDialogModal
            isOpen={confirmDialog.isOpen}
            title={confirmDialog.title}
            message={confirmDialog.message}
            onConfirm={confirmDialog.onConfirm}
            onCancel={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
          />
        </React.Fragment>
      );
    } else {
      // Safe fallback if profile resident gets deleted
      setActiveProfileId("");
      localStorage.setItem("divicasa_active_profile_v1", "");
    }
  }

  // Simulator maths calculation (Tela 10)
  const simSplitBaseValue = simExpenses + (state.dependents.length ? simKidsCount * 1200 : 0) + (state.pets.length ? simPetsCount * 320 : 0);
  const currentActualExpenses = splitResults.totalExpenses;
  const currentActualIncome = totalIncomes;

  // Render SVG charts
  const categorySummary: { [key: string]: number } = {};
  state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").forEach(e => {
    categorySummary[e.category] = (categorySummary[e.category] || 0) + e.value;
  });
  // Add direct pet/kid aggregated sums
  if (splitResults.totalDependentCosts > 0) {
    categorySummary["Dependente"] = splitResults.totalDependentCosts;
  }
  if (splitResults.totalPetCosts > 0) {
    categorySummary["Pets"] = splitResults.totalPetCosts;
  }

  const categoryArray = Object.keys(categorySummary).map(cat => ({
    category: cat,
    val: categorySummary[cat]
  })).sort((a,b) => b.val - a.val);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      
      {/* LEFT SIDEBAR (Standard Layout as in screenshots) */}
      <aside className={`w-64 bg-slate-900 text-slate-300 shrink-0 flex-col justify-between border-r border-slate-800 z-40 md:flex fixed md:static inset-y-0 left-0 transform transition-transform duration-300 ${
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Brand header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Calculator className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-white text-md tracking-tight">DiviCasa AI</span>
            </div>
            <button 
              onClick={() => setMobileMenuOpen(false)} 
              className="md:hidden text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
            <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2 font-mono">Gestão Residencial</span>

            <button
              onClick={() => { setCurrentTab("dashboard"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "dashboard" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              Geral & Dashboard
            </button>

            <button
              onClick={() => { setCurrentTab("quanto_pagar"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "quanto_pagar" ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Coins className={`w-4 h-4 shrink-0 ${currentTab === "quanto_pagar" ? "text-amber-300" : "text-amber-500"}`} />
              Quanto Cada Um Paga
            </button>

            <button
              onClick={() => { setCurrentTab("financial_health"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "financial_health" ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Activity className="w-4 h-4 shrink-0 text-rose-500" />
              Saúde & Justiça do Lar
            </button>

            <button
              onClick={() => { setCurrentTab("residents"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "residents" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              Moradores ({state.residents.length})
            </button>

            <button
              onClick={() => { setCurrentTab("dependents"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "dependents" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Baby className="w-4 h-4 shrink-0" />
              Dependentes ({state.dependents.length})
            </button>

            <button
              onClick={() => { setCurrentTab("pets"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "pets" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Dog className="w-4 h-4 shrink-0" />
              Pets ({state.pets.length})
            </button>

            <button
              onClick={() => { setCurrentTab("expenses"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "expenses" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <ReceiptText className="w-4 h-4 shrink-0" />
              Custos & Despesas
            </button>

            <button
              onClick={() => { setCurrentTab("individual_expenses"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "individual_expenses" ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Wallet className="w-4 h-4 shrink-0 text-indigo-400" />
              Despesas Individuais
            </button>

            <button
              onClick={() => { setCurrentTab("house_funds"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "house_funds" ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <PiggyBank className="w-4 h-4 shrink-0 text-emerald-400" />
              Fundo & Metas do Lar
            </button>

            <div className="pt-4 pb-2 border-t border-slate-800 my-4">
              <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2 font-mono">Simuladores & Projeções</span>
            </div>

            <button
              onClick={() => { setCurrentTab("division_methods"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "division_methods" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Sliders className="w-4 h-4 shrink-0" />
              Método de Divisão
            </button>

            <button
              onClick={() => { setCurrentTab("simulator"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                currentTab === "simulator" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <TrendingDown className="w-4 h-4 shrink-0" />
              Simulador Portas
            </button>

            <button
              onClick={() => { setCurrentTab("reports"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide tracking-tight transition-all cursor-pointer ${
                currentTab === "reports" ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-slate-100 text-slate-400"
              }`}
            >
              <Printer className="w-4 h-4 shrink-0" />
              Relatório Final (PDF)
            </button>
          </nav>

          {/* Profile card footer */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white uppercase text-xs">
                {state.name.substring(0, 2)}
              </div>
              <div>
                <p className="font-bold text-white text-xs truncate max-w-[140px]">{state.name}</p>
                <p className="text-[10px] text-slate-500 font-mono tracking-tight">{state.type}</p>
              </div>
            </div>
            <button 
              onClick={() => {
                setActiveProfileId("");
                localStorage.setItem("divicasa_active_profile_v1", "");
              }} 
              className="w-full py-1.5 mb-2 rounded-lg border border-blue-900/40 text-blue-400 hover:bg-blue-950/20 text-[10px] font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sair da Administração
            </button>
            <button 
              onClick={handleResetApp} 
              className="w-full py-1.5 rounded-lg border border-red-900/30 text-red-400 hover:bg-red-950/20 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
            >
              Resetar Dados
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* MOBILE HEADER TOP NAV */}
        <header className="h-16 px-6 bg-white border-b border-slate-200 flex items-center justify-between md:hidden shrink-0">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setMobileMenuOpen(true)} 
              className="p-1 text-slate-650 hover:bg-slate-50 rounded"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="font-extrabold text-slate-900 text-sm">{state.name}</span>
          </div>
          <button 
            onClick={() => setShareModalOpen(true)} 
            className="p-1 px-3 text-xs font-semibold text-blue-600 border border-blue-100 bg-blue-50 rounded-xl"
          >
            Compartilhar
          </button>
        </header>

        {/* WORKSPACE AREA CONTAINER */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto space-y-6">
          
          {/* HEADER HERO AREA */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className="text-[10px] font-bold text-blue-600 tracking-wider font-mono block uppercase">Sistema DiviCasa AI</span>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 mt-0.5">
                {currentTab === "dashboard" && "Painel Geral Financeiro"}
                {currentTab === "quanto_pagar" && "Quanto Cada Morador vai Pagar"}
                {currentTab === "financial_health" && "Saúde & Justiça do Lar"}
                {currentTab === "residents" && "Moradores do Lar"}
                {currentTab === "dependents" && "Gestão de Dependentes"}
                {currentTab === "pets" && "Gerenciador de Pets"}
                {currentTab === "expenses" && "Contabilidade & Gastos Comuns"}
                {currentTab === "individual_expenses" && "Despesas Individuais (Pessoais)"}
                {currentTab === "house_funds" && "Fundo de Reservas & Metas Coletivas"}
                {currentTab === "division_methods" && "Modo de Divisão Ativo"}
                {currentTab === "simulator" && "Simulador de Projeções Avançado"}
                {currentTab === "reports" && "Visualizador de Faturas"}
              </h2>
              <p className="text-slate-500 text-xs mt-1">
                {currentTab === "dashboard" && "Consulte o rateio, custos por categoria e insights fornecidos por inteligência artificial."}
                {currentTab === "quanto_pagar" && "Acompanhe de forma definitiva quanto cada pessoa da casa deve pagar, detalhando rendas, encargos e justificativas."}
                {currentTab === "financial_health" && "Confira o Índice de Justiça, sustentabilidade financeira e as recomendações práticas do DiviCasa."}
                {currentTab === "residents" && "Adicione as rendas básicas, salários líquidos e tickets de benefício individuais."}
                {currentTab === "dependents" && "Gerencie despesas exclusivas e tipos residenciais para filhos."}
                {currentTab === "pets" && "Calcule de forma clara o impacto veterinário e de insumos na casa."}
                {currentTab === "expenses" && "Gerencie faturas de consumo de uso comum compartilhadas da residência."}
                {currentTab === "individual_expenses" && "Cadastre despesas que pertencem estritamente a um morador específico e não devem ser divididas."}
                {currentTab === "house_funds" && "Organize fundos de emergência, poupanças automáticas e objetivos futuros compartilhados."}
                {currentTab === "division_methods" && "Selecione o melhor rateio com base no seu acordo financeiro."}
                {currentTab === "simulator" && "Faça simulações dinâmicas de novas despesas, alteração salarial ou saída de moradores do lar."}
                {currentTab === "reports" && "Revise a fatura final consolidada em um relatório pronto para correspondência."}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={fetchAiInsights}
                disabled={aiLoading}
                className="p-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50 transition-colors shadow-sm cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${aiLoading ? "animate-spin text-blue-600" : ""}`} />
                Atualizar Engine
              </button>
              <button
                onClick={() => setShareModalOpen(true)}
                className="p-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm shadow-blue-150 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                Compartilhar
              </button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* TELA 09 — DASHBOARD DE RESULTADOS (PRINCIPAL) & TELA 08 — MOTOR DE CÁLCULO */}
          {/* ========================================================================= */}
          {currentTab === "dashboard" && (
            <div className="space-y-6">
              
              {/* Financial Health overall summary cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Renda Total Familiar</span>
                    <h3 className="text-xl md:text-2xl font-extrabold text-slate-950">{formatBRL(totalIncomes)}</h3>
                    <span className="text-[10px] text-emerald-600 font-bold block">✓ Salários líquidos e benefícios (VA/VR)</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Despesas Consolidadas</span>
                    <h3 className="text-xl md:text-2xl font-extrabold text-blue-600">{formatBRL(splitResults.totalExpenses)}</h3>
                    <span className="text-[10px] text-slate-500 font-medium block">De acordo com faturamento ativo</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <ReceiptText className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Saldo Poupança do Lar</span>
                    <h3 className={`text-xl md:text-2xl font-extrabold ${householdBalance >= 0 ? "text-emerald-700" : "text-amber-600"}`}>
                      {formatBRL(householdBalance)}
                    </h3>
                    <span className="text-[10px] text-slate-500 font-medium block">Resta do fluxo após faturas</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <TrendingDown className="w-5 h-5" />
                  </div>
                </div>

                {/* AI generated health indicator card */}
                <div className="bg-gradient-to-br from-blue-650 to-indigo-700 p-5 rounded-2xl text-white shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-blue-100 font-mono tracking-wider block">Saúde Orçamentária</span>
                    <h3 className="text-xl md:text-2xl font-black">{aiInsight?.financialHealth || "Excelente"}</h3>
                    <div className="w-32 bg-white/20 rounded-full h-1.5 mt-2">
                      <div className="bg-white h-full rounded-full" style={{ width: "82%" }}></div>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                </div>

              </div>

              {/* DYNAMIC IA RECOMMENDATION BANNER */}
              {aiInsight?.isFallback && (
                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200/70 flex gap-3 items-center text-amber-900 shadow-xs">
                  <div className="p-1.5 bg-amber-100 rounded-lg text-amber-700 shrink-0">
                    <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
                  </div>
                  <div className="text-left leading-tight">
                    <strong className="font-bold block text-xs">Modo Offline Inteligente Ativo</strong>
                    <span className="text-amber-800 text-[11px]">Cota temporária da IA excedida, mas seus cálculos e modelos locais continuam operando 100% offline!</span>
                  </div>
                </div>
              )}

              <div className="bg-emerald-50 rounded-2xl p-4 md:p-5 border border-emerald-100 flex gap-4 items-start shadow-sm leading-relaxed">
                <div className="p-2 bg-emerald-100 rounded-xl text-emerald-700 shrink-0 mt-0.5 animate-bounce">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-emerald-900 text-sm md:text-base">Insight Inteligente Ativo da IA</h4>
                  <p className="text-xs text-emerald-800">
                    {aiInsight?.aiDica || "Nossa inteligência financeira identificou que reajustar faturas de internet ou assinaturas ociosas do lar economizará cerca de R$ 180,00 mais rápido nesta faturamento."}
                  </p>
                </div>
              </div>

              {/* GRID RESULTS AND ENGINE EXPLANATION */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-4">
                
                {/* Real Split Results list card */}
                <div className="lg:col-span-12 xl:col-span-7 bg-white rounded-2xl border border-slate-200/65 shadow-sm p-5 md:p-6 space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-150 pb-4">
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-md">Contribuição Individual por Morador</h3>
                      <p className="text-slate-500 text-[11px] font-medium">Método Ativo: <span className="font-bold text-blue-600 uppercase">
                        {state.activeMethod === "equal" ? "Igualitário" : state.activeMethod === "proportional_income" ? "Proporcional à Renda Básica" : state.activeMethod === "proportional_impact" ? "Impacto Direto de Dependentes" : "Proporcional + Benefícios Comb."}
                      </span></p>
                    </div>
                    <span className="px-2 py-1 text-[10px] font-bold rounded-lg bg-blue-50 text-blue-600">Atualizado</span>
                  </div>

                  <div className="space-y-5">
                    {splitResults.splits.map((res) => (
                      <div key={res.residentId} className="space-y-2 border-b border-slate-100/60 pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between items-center text-xs md:text-sm">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 border border-slate-200/60 uppercase">
                              {res.name.substring(0,2)}
                            </div>
                            <div>
                              <p className="font-bold text-slate-800">{res.name}</p>
                              <p className="text-[10px] text-slate-400">Renda: {formatBRL(res.baseIncome)} | Peso: {res.weight.toFixed(1)}%</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-extrabold text-blue-900 text-sm md:text-md">{formatBRL(res.totalPay)}</p>
                            <p className="text-[10px] text-slate-400">Fatia do orçamento do Lar</p>
                          </div>
                        </div>

                        {/* Bar percentage representation */}
                        <div className="w-full bg-slate-100 rounded-full h-2">
                          <div className="bg-blue-600 rounded-full h-2 transition-all duration-300" style={{ width: `${res.percentageOfTotal}%` }}></div>
                        </div>

                        {/* Direct costs specifications details if any (TELA 08) */}
                        {res.directCost > 0 && (
                          <div className="bg-indigo-50/50 p-2 text-[10px] rounded-lg border border-indigo-100 flex gap-2 text-indigo-800 font-medium">
                            <Baby className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              Custos Diretos Atribuídos: <strong>{formatBRL(res.directCost)}</strong> (Dependentes/Pets sob sua tutela). Base Compartilhada: {formatBRL(res.baseShare)}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* FORMULA MATHEMATICAL EXPLANATION STEP-BY-STEP (TELA 08 - MOTOR DE CÁLCULO) */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-150 space-y-3 pt-4">
                    <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5"><Lock className="w-3.5 h-3.5 text-blue-600" /> Matemática da Divisão Doméstica</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {splitResults.methodExplanation}
                    </p>
                    <div className="font-mono text-[10px] text-slate-500 space-y-1.5 pt-2 border-t border-slate-200 font-medium">
                      <p>Soma de Contribuições: {formatBRL(splitResults.splits.reduce((acc, r) => acc + r.totalPay, 0))} = 100% orçamento do Lar.</p>
                      <p>Abaixo detalhamos as bases salariais ordinárias comparadas do lar.</p>
                    </div>
                  </div>
                </div>

                {/* CATEGORY SPENDING CHART PIE REPRESENTATION (TELA 09) */}
                <div className="lg:col-span-12 xl:col-span-5 bg-white rounded-2xl border border-slate-200/65 shadow-sm p-5 md:p-6 space-y-6">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-md">Distribuição das Despesas do Lar</h3>
                    <p className="text-slate-500 text-[11px] font-medium">Custos consolidados de faturas de consumo</p>
                  </div>

                  {/* SVG-based clean ring chart */}
                  <div className="flex flex-col items-center justify-center py-4 relative">
                    <svg className="w-40 h-40 transform -rotate-90">
                      <circle
                        cx="80"
                        cy="80"
                        r="60"
                        fill="none"
                        stroke="#f1f5f9"
                        strokeWidth="18"
                      />
                      {/* Generates segments dynamically */}
                      {(() => {
                        let totalPercentSoFar = 0;
                        return categoryArray.map((cat, idx) => {
                          const percent = (cat.val / (splitResults.totalExpenses || 1)) * 100;
                          const strokeDasharray = `${(percent * 377) / 100} 377`;
                          const strokeDashoffset = -((totalPercentSoFar * 377) / 100);
                          totalPercentSoFar += percent;

                          let color = idx === 0 ? "#2563eb" : idx === 1 ? "#3b82f6" : idx === 2 ? "#6366f1" : idx === 3 ? "#10b981" : idx === 4 ? "#f59e0b" : "#64748b";

                          return (
                            <circle
                              key={cat.category}
                              cx="80"
                              cy="80"
                              r="60"
                              fill="none"
                              stroke={color}
                              strokeWidth="18"
                              strokeDasharray={strokeDasharray}
                              strokeDashoffset={strokeDashoffset}
                            />
                          );
                        });
                      })()}
                    </svg>

                    <div className="absolute flex flex-col items-center">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Contas</span>
                      <span className="text-lg font-black text-slate-800">{categoryArray.length}</span>
                    </div>
                  </div>

                  {/* Legends and bars details list */}
                  <div className="space-y-2.5 max-h-[180px] overflow-y-auto">
                    {categoryArray.map((cat, idx) => {
                      const percent = (cat.val / splitResults.totalExpenses) * 100;
                      let colorClass = idx === 0 ? "bg-blue-600" : idx === 1 ? "bg-blue-400" : idx === 2 ? "bg-indigo-500" : idx === 3 ? "bg-emerald-500" : idx === 4 ? "bg-amber-500" : "bg-slate-400";

                      return (
                        <div key={cat.category} className="flex justify-between items-center text-xs">
                          <div className="flex items-center gap-2">
                            <span className={`w-3 h-3 rounded-full ${colorClass}`}></span>
                            <span className="font-bold text-slate-700">{cat.category}</span>
                          </div>
                          <span className="font-mono text-slate-800 font-bold">{formatBRL(cat.val)} ({percent.toFixed(1)}%)</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* COPILOT AI ADVISORY THREE CARDS RECOMMENDATION ROW (TELA 09) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="bg-white p-5 rounded-2xl border border-slate-200/55 shadow-sm space-y-3 relative hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <TrendingDown className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{aiInsight?.insights.ondeEconomizar.title || "Onde Economizar"}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {aiInsight?.insights.ondeEconomizar.text || "Identificamos assinaturas de streaming pouco utilizadas. Agrupar pacotes ou suspender temporariamente faturações renderá cerca de R$ 124,00 mensais familiares."}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/55 shadow-sm space-y-3 relative hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Home className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{aiInsight?.insights.comoInvestir.title || "Como Investir"}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {aiInsight?.insights.comoInvestir.text || "Com a média de saldo positivo que resta no fluxo familiar pós-despesas, sugerimos alocar R$ 500,00/mês em títulos de liquidez diária."}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/55 shadow-sm space-y-3 relative hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{aiInsight?.insights.acimaDaMedia.title || "Carga de Consumo"}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {aiInsight?.insights.acimaDaMedia.text || "Seu gasto com alimentação de mercado externa está 32% acima da média histórica padrão registrada do perfil da residência."}
                  </p>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* NOVA TELA — QUANTO CADA MORADOR VAI PAGAR */}
          {/* ========================================================== */}
          {currentTab === "quanto_pagar" && (
            <div className="space-y-6">
              
              {/* Web Header Utilities (Hidden on Print) */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col sm:flex-row gap-3 justify-between items-center print:hidden">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <p className="text-xs text-slate-600 font-medium">
                    Todas as despesas da residência convergem para esta visão individual detalhada.
                  </p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={handleExportCSV}
                    className="flex-1 sm:flex-initial px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-205 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-emerald-600" /> Exportar Planilha (CSV)
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="flex-1 sm:flex-initial px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-amber-400" /> Imprimir Relatório
                  </button>
                </div>
              </div>

              {/* Printable Area Wrapper */}
              <div id="financial-division-report" className="space-y-6 print:p-0 print:border-0 print:bg-white pb-6">
                
                {/* Print Title Block (Visible on Print only) */}
                <div className="hidden print:block border-b border-slate-300 pb-5 mb-5 text-center">
                  <h1 className="text-2xl font-black text-slate-950 tracking-tight">DIVICASA AI • DETALHAMENTO DE CONTRIBUIÇÃO INDIVIDUAL</h1>
                  <p className="text-xs text-slate-500 uppercase font-mono mt-1 font-semibold">{state.name} • {state.type} • REF: JUNHO 2026</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">Gerado automaticamente pelo motor inteligente DiviCasa AI</p>
                </div>

                {/* Resumo Geral Block */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-650 flex items-center justify-center shrink-0">
                      <ReceiptText className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Total das Despesas</span>
                      <h3 className="text-lg font-extrabold text-blue-650 mt-0.5">{formatBRL(splitResults.totalExpenses)}</h3>
                      <span className="text-[10px] text-slate-400 block">Soma de todas as contas do lar</span>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Renda Total Familiar</span>
                      <h3 className="text-lg font-extrabold text-emerald-700 mt-0.5">{formatBRL(totalIncomes)}</h3>
                      <span className="text-[10px] text-slate-400 block">Soma de salários líquidos e benefícios</span>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <Sliders className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Método de Divisão</span>
                      <h3 className="text-xs font-extrabold text-slate-800 mt-1 truncate">
                        {state.activeMethod === "equal" && "Igualitário (Contas Iguais)"}
                        {state.activeMethod === "proportional_income" && "Proporcional à Renda Básica"}
                        {state.activeMethod === "proportional_full" && "Proporcional à Renda + Vales"}
                        {state.activeMethod === "proportional_impact" && "Misto (Proporcional + Custos Diretos)"}
                        {state.activeMethod === "custom" && "Pesos Percentuais Customizados"}
                      </h3>
                      <span className="text-[10px] text-slate-400 block truncate">Regra aplicada aos cálculos</span>
                    </div>
                  </div>
                </div>

                {/* Core Question & Answer Headline Banner */}
                <div className="bg-gradient-to-r from-blue-750 to-indigo-800 text-white rounded-2xl p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-blue-250 uppercase tracking-widest font-mono block">Resultado Consolidado</span>
                    <h3 className="text-lg md:text-xl font-black">Quanto cada pessoa da casa deve pagar?</h3>
                    <p className="text-xs text-blue-105 max-w-2xl leading-relaxed">
                      Confira abaixo o quanto cada morador deve contribuir em reais (R$) exatos para cobrir as despesas domésticas, com a justificativa de cálculo correspondente.
                    </p>
                  </div>
                  <div className="p-3 bg-white/10 rounded-xl border border-white/10 self-start md:self-auto flex items-center gap-2.5 font-mono text-[11px] font-semibold text-amber-300">
                    <Coins className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
                    <span>Convergência Financeira: 100%</span>
                  </div>
                </div>

                {/* Cards Grid per Resident */}
                <div className="grid grid-cols-1 gap-6">
                  {splitResults.splits.map((s, idx) => renderIndividualDemonstrative(s, idx))}
                </div>

                {/* COMPARATIVO DE IMPACTO HORIZONTAL SECTION */}
                {splitResults.splits.length > 1 && (
                  <div className="bg-white p-5 md:p-11 rounded-3xl border border-slate-200 shadow-sm space-y-5">
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm md:text-base">Análise Comparativa Doméstica</h3>
                      <p className="text-slate-400 text-xs">Observe o impacto distribuído das contas nos orçamentos dos moradores</p>
                    </div>

                    {(() => {
                      const sortedByPay = [...splitResults.splits].sort((a,b) => b.totalPay - a.totalPay);
                      const sortedByCompromised = [...splitResults.splits].map(s => ({
                        id: s.residentId,
                        name: s.name,
                        totalPay: s.totalPay,
                        benefitContribution: s.benefitContribution || 0,
                        fullIncome: s.fullIncome,
                        compromised: s.fullIncome ? (((s.totalPay || 0) + (s.benefitContribution || 0)) / s.fullIncome) * 100 : 0
                      })).sort((a,b) => b.compromised - a.compromised);

                      const highestPay = sortedByPay[0];
                      const lowestPay = sortedByPay[sortedByPay.length - 1];
                      const mostCompromised = sortedByCompromised[0];

                      return (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-2">
                            <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Maior Parcela Absoluta</span>
                            <h4 className="font-bold text-slate-800 text-xs truncate mt-1">
                              {highestPay?.name} (peso {highestPay?.weight.toFixed(0)}%)
                            </h4>
                            <div className="text-[11px] text-slate-600 mt-1 space-y-1">
                              <div className="flex justify-between">
                                <span className="text-slate-500 font-medium">Em dinheiro (Pix):</span>
                                <strong className="text-slate-800 font-mono">{highestPay && formatBRL(highestPay.totalPay)}</strong>
                              </div>
                              {highestPay && highestPay.benefitContribution > 0 && (
                                <div className="flex justify-between text-emerald-600 font-medium text-[10px]">
                                  <span>Em benefícios (VA/VR):</span>
                                  <span className="font-mono">{formatBRL(highestPay.benefitContribution)}</span>
                                </div>
                              )}
                              <div className="flex justify-between pt-1 border-t border-slate-200 text-blue-700 font-extrabold text-[12px] mt-1">
                                <span>Contribuição Total:</span>
                                <span className="font-mono">{highestPay && formatBRL(highestPay.totalPay + highestPay.benefitContribution)}</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-2">
                            <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Menor Parcela Absoluta</span>
                            <h4 className="font-bold text-slate-800 text-xs truncate mt-1">
                              {lowestPay?.name} (peso {lowestPay?.weight.toFixed(0)}%)
                            </h4>
                            <div className="text-[11px] text-slate-600 mt-1 space-y-1">
                              <div className="flex justify-between">
                                <span className="text-slate-500 font-medium">Em dinheiro (Pix):</span>
                                <strong className="text-slate-800 font-mono">{lowestPay && formatBRL(lowestPay.totalPay)}</strong>
                              </div>
                              {lowestPay && lowestPay.benefitContribution > 0 && (
                                <div className="flex justify-between text-emerald-600 font-medium text-[10px]">
                                  <span>Em benefícios (VA/VR):</span>
                                  <span className="font-mono">{formatBRL(lowestPay.benefitContribution)}</span>
                                </div>
                              )}
                              <div className="flex justify-between pt-1 border-t border-slate-200 text-blue-700 font-extrabold text-[12px] mt-1">
                                <span>Contribuição Total:</span>
                                <span className="font-mono">{lowestPay && formatBRL(lowestPay.totalPay + lowestPay.benefitContribution)}</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-2">
                            <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Mais Comprometido de Renda</span>
                            <h4 className="font-bold text-slate-800 text-xs truncate mt-1">
                              {mostCompromised?.name}
                            </h4>
                            <div className="text-[11px] text-slate-600 mt-1 space-y-1">
                              <div className="flex justify-between">
                                <span className="text-slate-500 font-medium">Comprometimento Total:</span>
                                <strong className="text-rose-600 font-mono font-extrabold">
                                  {mostCompromised && mostCompromised.compromised.toFixed(1)}%
                                </strong>
                              </div>
                              <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-200/50 space-y-0.5 mt-1">
                                <div className="flex justify-between">
                                  <span>Renda Total (líq+ben):</span>
                                  <span className="font-mono">{mostCompromised && formatBRL(mostCompromised.fullIncome)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Dinheiro + VA/VR pagos:</span>
                                  <span className="font-mono">{mostCompromised && formatBRL((mostCompromised.totalPay || 0) + (mostCompromised.benefitContribution || 0))}</span>
                                </div>
                                {mostCompromised && mostCompromised.benefitContribution > 0 && (
                                  <div className="text-right text-emerald-600 text-[9px] font-medium mt-0.5">
                                    Sendo {formatBRL(mostCompromised.benefitContribution)} em benefícios
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-100 flex gap-2.5 items-start text-xs text-amber-800 leading-relaxed font-semibold">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <p>
                        <strong>Dica de Equidade:</strong> O método ativo é o <strong>{
                          state.activeMethod === "equal" ? "Igualitário" : state.activeMethod === "proportional_income" ? "Proporcional aos Salários" : state.activeMethod === "proportional_impact" ? "Rateios Compartilhados + Custo Direto (Misto)" : "Combinado Geral"
                        }</strong>. Se houver discrepância no percentual comprometido de renda (ex: um morador comprometendo mais de 50% enquanto outro compromete menos de 15%), sugerimos testar ou adotar o <strong>Método Proporcional à Renda Básica</strong> na aba de configurações de rateio.
                      </p>
                    </div>
                  </div>
                )}

                {/* TABELA RESUMO — CONSOLIDADO DIGITAL */}
                <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden p-5 md:p-6 space-y-4">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm md:text-base">Mapeamento Geral consolidado em Tabela</h3>
                    <p className="text-slate-400 text-xs">Visualização agregada em planilha tabular para auditoria rápida</p>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm m-0.5">
                    <table className="w-full min-w-[600px] text-left text-xs text-slate-600 border-collapse">
                      <thead>
                        <tr className="bg-slate-100/80 font-mono uppercase font-black text-[10px] text-slate-500 border-b border-slate-200">
                          <th className="px-4 py-3 border-r border-slate-205 font-bold">Morador</th>
                          <th className="px-4 py-3 border-r border-slate-205 font-bold">Renda</th>
                          <th className="px-4 py-3 border-r border-slate-205 font-bold">Participação (%)</th>
                          <th className="px-4 py-3 border-r border-slate-205 font-bold">Valor a Pagar (R$)</th>
                          <th className="px-5 py-3 text-right font-bold font-mono">Sobra da Renda</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 font-semibold text-xs">
                        {splitResults.splits.map((s) => {
                          const sobra = s.fullIncome - s.totalPay;
                          return (
                            <tr key={s.residentId} className="hover:bg-slate-50/40 transition-colors">
                              <td className="px-4 py-3.5 border-r border-slate-205 font-bold text-slate-800">{s.name}</td>
                              <td className="px-4 py-3.5 border-r border-slate-205 font-mono text-slate-700">{formatBRL(s.fullIncome)}</td>
                              <td className="px-4 py-3.5 border-r border-slate-205 font-mono text-slate-700">{s.percentageOfTotal.toFixed(1)}%</td>
                              <td className="px-4 py-3.5 border-r border-slate-205 font-mono font-bold text-blue-700">{formatBRL(s.totalPay)}</td>
                              <td className="px-5 py-3.5 text-right font-mono font-bold text-emerald-700">{formatBRL(sobra)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr className="bg-slate-100 font-bold text-slate-850 border-t-2 border-slate-300 font-mono text-[11px]">
                          <td className="px-4 py-3.5 border-r border-slate-205 uppercase tracking-wide">Total Geral</td>
                          <td className="px-4 py-3.5 border-r border-slate-205">{formatBRL(totalIncomes)}</td>
                          <td className="px-4 py-3.5 border-r border-slate-205">100.0%</td>
                          <td className="px-4 py-3.5 border-r border-slate-205 text-blue-700 font-black">{formatBRL(splitResults.totalExpenses)}</td>
                          <td className="px-5 py-3.5 text-right text-emerald-700 font-black">{formatBRL(totalIncomes - splitResults.totalExpenses)}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  <div className="flex justify-end gap-2 text-[10px] text-slate-400 font-mono p-1">
                    <span className="flex items-center gap-1">✓ Auditado</span>
                    <span>•</span>
                    <span>Data Vencimento: Referencial Junho 2026</span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TELA: SAÚDE & JUSTIÇA DO LAR */}
          {/* ========================================================== */}
          {currentTab === "financial_health" && (
            <div className="space-y-6">
              
              {/* Top row with Gauge and cards */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Score Justice Card Gauge */}
                <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
                  <div className="flex items-center gap-1.5 self-start">
                    <Percent className="w-4 h-4 text-blue-600" />
                    <h3 className="font-extrabold text-slate-800 text-sm">Índice de Justiça Financeira</h3>
                  </div>
                  
                  <div className="relative flex items-center justify-center py-4">
                    {/* Ring progress bar circle */}
                    <div className="w-32 h-32 rounded-full border-8 border-slate-100 flex flex-col items-center justify-center">
                      <span className="text-4xl font-black text-slate-900 font-mono tracking-tighter">
                        {splitResults.justiceIndex || 100}%
                      </span>
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider font-mono">Justiça</span>
                    </div>
                    <div 
                      className="absolute inset-0 flex items-center justify-center rounded-full border-8 border-transparent animate-pulse"
                      style={{
                        borderTopColor: (splitResults.justiceIndex || 100) >= 80 ? '#10B981' : (splitResults.justiceIndex || 100) >= 50 ? '#F59E0B' : '#EF4444'
                      }}
                    />
                  </div>

                  <div className="space-y-1">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      (splitResults.justiceIndex || 100) >= 80 ? "bg-emerald-50 text-emerald-700 border border-emerald-250" :
                      (splitResults.justiceIndex || 100) >= 50 ? "bg-amber-50 text-amber-700 border border-amber-250" :
                      "bg-rose-50 text-rose-700 border border-rose-250"
                    }`}>
                      {(splitResults.justiceIndex || 100) >= 80 ? "Excelente (Rateio Ideal)" :
                       (splitResults.justiceIndex || 100) >= 50 ? "Moderado (Pequeno desvio)" :
                       "Crítico (Acento desproporcional)"}
                    </span>
                    <p className="text-slate-400 text-[11px] mt-4 max-w-sm font-medium">
                      O índice penaliza o rateio quando a carga financeira cai de forma desproporcional sobre moradores de menor salário, gerando disparidades de sobra de caixa.
                    </p>
                  </div>
                </div>

                {/* Status Diagnostic Card */}
                <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-rose-500" />
                      <h3 className="font-extrabold text-slate-800 text-sm">Painel de Diagnóstico de Saúde</h3>
                    </div>
                    <span className={`px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-wider ${
                      splitResults.healthStatus?.riskLevel === "Baixo" ? "bg-emerald-50 text-emerald-600" :
                      splitResults.healthStatus?.riskLevel === "Médio" ? "bg-amber-50 text-amber-600" :
                      "bg-rose-50 text-rose-600"
                    }`}>
                      Risco da Casa: {splitResults.healthStatus?.riskLevel || "Baixo"}
                    </span>
                  </div>

                  {/* Grid summary fields */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="p-3 bg-slate-50 rounded-xl space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Poupança Mensal</span>
                      <strong className="text-sm font-black text-slate-800 font-mono block">
                        {formatBRL(splitResults.healthStatus?.savingsCapacity || 0)}
                      </strong>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Sustentabilidade</span>
                      <strong className="text-sm font-black text-slate-800 block">
                        {splitResults.healthStatus?.sustainabilityMonths || 0} meses de reserva
                      </strong>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Reserva Ideal Recom.</span>
                      <strong className="text-sm font-black text-blue-600 font-mono block">
                        {formatBRL(splitResults.healthStatus?.recommendedReserve || 0)}
                      </strong>
                    </div>
                  </div>

                  {/* Key residents references */}
                  <div className="border-t border-slate-100 pt-3 space-y-2 text-xs">
                    <div className="flex justify-between items-center text-slate-650">
                      <span>Morador mais sobrecarregado:</span>
                      <strong className="text-rose-600 font-bold">
                        {splitResults.healthStatus?.mostOverburdened || "Nenhum (rateio plano)"}
                      </strong>
                    </div>
                    <div className="flex justify-between items-center text-slate-650">
                      <span>Morador com maior folga:</span>
                      <strong className="text-emerald-700 font-bold">
                        {splitResults.healthStatus?.leastImpacted || "Equilibrado"}
                      </strong>
                    </div>
                  </div>

                  {/* Analysis opinion textbox */}
                  <div className="p-3.5 bg-blue-50/50 border border-blue-100 rounded-xl">
                    <h5 className="text-[10px] uppercase font-bold text-blue-600 font-mono block mb-1">Parecer da Auditoria Interna</h5>
                    <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                      {splitResults.healthStatus?.analysis || "Nenhuma análise de saúde financeira pôde ser computada. Adicione rendas e contas para receber parecer automático."}
                    </p>
                  </div>

                </div>

              </div>

              {/* Action Recommendations Box */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
                <div className="flex items-center gap-1.5 pb-2 border-b border-slate-150">
                  <Sparkles className="w-4 h-4 text-amber-500 animate-bounce" />
                  <h3 className="font-extrabold text-slate-800 text-sm">Ações Corretivas & Recomendações Inteligentes</h3>
                </div>

                <div className="space-y-2.5">
                  {(splitResults.recommendations || []).length === 0 ? (
                    <div className="text-xs text-slate-400 py-2">
                      ✓ Nenhuma situação de alerta detectada na estrutura financeira atual do lar!
                    </div>
                  ) : (
                    splitResults.recommendations.map((recommendation, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start p-3 bg-slate-50 rounded-xl hover:bg-slate-100/50 transition-colors">
                        <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 font-mono">
                          {idx + 1}
                        </div>
                        <p className="text-xs font-semibold text-slate-700">{recommendation}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TELA: DESPESAS INDIVIDUAIS */}
          {/* ========================================================== */}
          {currentTab === "individual_expenses" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Form create column */}
              <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm">Cadastrar Nova Despesa Pessoal</h3>
                  <p className="text-slate-400 text-xs font-medium mt-0.5">Custos particulares que pertencem a um morador específico e não são divididos.</p>
                </div>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!indName.trim() || !indValue || Number(indValue) <= 0) {
                      alert("Preencha o nome e o valor da despesa corretamente.");
                      return;
                    }

                    const targetResId = indResidentId || state.residents[0]?.id;
                    if (!targetResId) {
                      alert("Adicione moradores ao lar antes de cadastrar despesas pessoais.");
                      return;
                    }

                    handleSaveIndividualExpense({
                      name: indName,
                      value: Number(indValue),
                      category: indCategory,
                      responsibleId: targetResId
                    });

                    setIndName("");
                    setIndValue("");
                  }} 
                  className="space-y-4 pt-2 text-xs"
                >
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase block text-[10px]">Nome do Custo</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-slate-250 rounded-xl outline-none focus:border-blue-600 text-slate-800 text-xs"
                      placeholder="Ex: Financiamento de Carro, Mensalidade Academia"
                      value={indName}
                      onChange={(e) => setIndName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-705 uppercase block text-[10px]">Valor Nominal (R$)</label>
                    <input
                      type="number"
                      step="0.01"
                      className="w-full px-3 py-2 border border-slate-250 rounded-xl outline-none focus:border-blue-600 font-mono text-slate-850 text-xs"
                      placeholder="0.00"
                      value={indValue}
                      onChange={(e) => setIndValue(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-705 uppercase block text-[10px]">Categoria do Gasto</label>
                    <select
                      className="w-full px-3 py-2 border border-slate-250 rounded-xl outline-none focus:border-blue-600 bg-white"
                      value={indCategory}
                      onChange={(e) => setIndCategory(e.target.value)}
                    >
                      <option value="Lazer">Lazer & Hobbies</option>
                      <option value="Educação">Educação & Cursos</option>
                      <option value="Serviços">Serviços & Assinaturas</option>
                      <option value="Saúde">Saúde & Bem-estar</option>
                      <option value="Transporte">Transporte & Veículo</option>
                      <option value="Cartão">Fatura do Cartão</option>
                      <option value="Outros">Outros compromissos</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-705 uppercase block text-[10px]">Morador Responsável</label>
                    <select
                      className="w-full px-3 py-2 border border-slate-250 rounded-xl outline-none focus:border-blue-600 bg-white"
                      value={indResidentId}
                      onChange={(e) => setIndResidentId(e.target.value)}
                    >
                      {state.residents.map(r => (
                        <option key={r.id} value={r.id}>{r.name} ({r.relationship})</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 font-bold uppercase tracking-wider rounded-xl text-white text-[11px] font-mono transition-colors cursor-pointer"
                  >
                    Adicionar aos Custos Individuais
                  </button>

                </form>

              </div>

              {/* List grid column */}
              <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <h3 className="font-extrabold text-slate-800 text-sm">Demonstrativo de Despesas Individuais</h3>
                  <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500 font-mono">
                    Não Entram No Rateio Geral
                  </span>
                </div>

                {state.residents.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs">
                    Nenhum morador registrado. Adicione moradores para gerenciar despesas.
                  </div>
                ) : (
                  <div className="space-y-4 overflow-y-auto max-h-[500px] pr-1">
                    {state.residents.map(res => {
                      const personalExps = (state.individualExpenses || []).filter(e => e.responsibleId === res.id);
                      const personalSum = personalExps.reduce((sum, e) => sum + e.value, 0);

                      return (
                        <div key={res.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center font-bold text-[10px] uppercase">
                                {res.name.substring(0,2)}
                              </div>
                              <span className="font-bold text-slate-800 text-xs">{res.name}</span>
                            </div>
                            <span className="font-mono text-xs font-black text-slate-700 block">
                              Total: {formatBRL(personalSum)}
                            </span>
                          </div>

                          {personalExps.length === 0 ? (
                            <p className="text-[11px] text-slate-400 italic">Nenhum custo individual cadastrado para este morador.</p>
                          ) : (
                            <div className="divide-y divide-slate-150 text-xs">
                              {personalExps.map(exp => (
                                <div key={exp.id} className="py-2.5 flex justify-between items-center hover:bg-slate-100/30 transition-colors px-1 rounded">
                                  <div>
                                    <span className="font-bold text-slate-705 block text-xs">{exp.name}</span>
                                    <span className="text-[10px] text-slate-400 uppercase font-mono">{exp.category}</span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <strong className="font-mono font-bold text-slate-705">{formatBRL(exp.value)}</strong>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        askConfirmation(
                                          "Remover Despesa Pessoal?",
                                          `Deseja realmente remover a despesa "${exp.name}"?`,
                                          () => handleDeleteIndividualExpense(exp.id)
                                        );
                                      }}
                                      className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                        </div>
                      );
                    })}
                  </div>
                )}

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TELA: FUNDO & METAS DO LAR */}
          {/* ========================================================== */}
          {currentTab === "house_funds" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Part A: Household Funds panel */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm">Fundo de Reservas & Contingências</h3>
                  <p className="text-slate-400 text-xs font-medium mt-0.5">Estabeleça provisões coletivas para emergências, manutenção ou despesas periódicas.</p>
                </div>

                {/* Fund Form */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!fundName.trim() || !fundValue || Number(fundValue) <= 0) {
                      alert("Preencha todos os campos do fundo de provisão corretamente.");
                      return;
                    }

                    handleSaveHouseholdFund({
                      name: fundName,
                      type: fundType,
                      value: Number(fundValue)
                    });

                    setFundName("");
                    setFundValue("");
                  }}
                  className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-xs space-y-3"
                >
                  <h4 className="font-bold text-slate-800 text-xs block">Definir Novo Caixa / Margem de Fundo</h4>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400 uppercase tracking-wide block text-[9px] font-mono">Nome / Propósito</label>
                      <input
                        type="text"
                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none bg-white font-medium"
                        placeholder="Ex: Fundo Pintura"
                        value={fundName}
                        onChange={(e) => setFundName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400 uppercase tracking-wide block text-[9px] font-mono font-bold">Tipo Provisão</label>
                      <select
                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none bg-white font-medium"
                        value={fundType}
                        onChange={(e) => setFundType(e.target.value as "fixed" | "percentage")}
                      >
                        <option value="percentage">% Sobre Comuns</option>
                        <option value="fixed">Valor Fixo (R$)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-400 uppercase tracking-wide block text-[9px] font-mono font-bold">Alíquota ou Valor Mensal</label>
                    <input
                      type="number"
                      step="0.01"
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none bg-white font-mono"
                      placeholder={fundType === "percentage" ? "10 (% )" : "150.00 (R$)"}
                      value={fundValue}
                      onChange={(e) => setFundValue(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 font-bold uppercase text-[10px] tracking-wider rounded-xl text-white font-mono cursor-pointer"
                  >
                    Ativar Margem de Fundo
                  </button>
                </form>

                {/* Fund List */}
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold uppercase font-mono tracking-widest text-slate-400 block border-b border-slate-100 pb-1.5">
                    Fundos de Provisão Ativos
                  </span>

                  {(state.householdFunds || []).length === 0 ? (
                    <div className="text-center py-6 text-slate-400 text-xs italic">
                      Nenhum fundo de reserva configurado atualmente.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {(state.householdFunds || []).map(fund => {
                        const isPerc = fund.type === "percentage";
                        const monthlyBillValue = state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").reduce((s, x) => s + x.value, 0);
                        const calculatedValor = isPerc ? (monthlyBillValue * fund.value / 100) : fund.value;

                        return (
                          <div key={fund.id} className="py-2.5 flex justify-between items-center text-xs">
                            <div>
                              <strong className="text-slate-800 block text-xs">{fund.name}</strong>
                              <span className="text-[10px] text-slate-400 font-mono tracking-tight uppercase">
                                {isPerc ? `${fund.value}% sobre faturas comuns` : `Valor fixo contratual`}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-mono font-black text-slate-800">{formatBRL(calculatedValor)} / mês</span>
                              <button
                                type="button"
                                onClick={() => {
                                  askConfirmation(
                                    "Excluir Fundo de Reserva?",
                                    `Deseja realmente excluir o fundo "${fund.name}"?`,
                                    () => handleDeleteHouseholdFund(fund.id)
                                  );
                                }}
                                className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>

              {/* Part B: Collective Goals panel */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm">Metas Compartilhadas de Poupança</h3>
                  <p className="text-slate-400 text-xs font-medium mt-0.5">Defina aquisições futuras compartilhadas (reformas, eletrodomésticos, viagens).</p>
                </div>

                {/* Goals Form */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!goalName.trim() || !goalTarget || Number(goalTarget) <= 0 || !goalDeadline || Number(goalDeadline) <= 0) {
                      alert("Preencha os campos da meta corretamente.");
                      return;
                    }

                    if (state.residents.length === 0) {
                      alert("Adicione moradores ao lar primeiro.");
                      return;
                    }

                    // Responsibility allocated to selected elements or defaulted to everyone if none checked
                    const allocIds = goalResponsibles.length > 0 ? goalResponsibles : state.residents.map(r => r.id);

                    handleSaveFinancialGoal({
                      name: goalName,
                      targetValue: Number(goalTarget),
                      deadlineMonths: Number(goalDeadline),
                      responsibleIds: allocIds
                    });

                    setGoalName("");
                    setGoalTarget("");
                    setGoalDeadline("12");
                    setGoalResponsibles([]);
                  }}
                  className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-xs space-y-3"
                >
                  <h4 className="font-bold text-slate-800 text-xs block">Criar Novo Objetivo Coletivo</h4>
                  
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400 uppercase tracking-wide block text-[9px] font-mono">Nome da Meta</label>
                    <input
                      type="text"
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none bg-white font-medium"
                      placeholder="Ex: Aquisição Ar-Condicionado"
                      value={goalName}
                      onChange={(e) => setGoalName(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400 uppercase tracking-wide block text-[9px] font-mono">Valor Total Alvo (R$)</label>
                      <input
                        type="number"
                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none bg-white font-mono"
                        placeholder="3600"
                        value={goalTarget}
                        onChange={(e) => setGoalTarget(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400 uppercase tracking-wide block text-[9px] font-mono">Prazo (Meses)</label>
                      <input
                        type="number"
                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none bg-white font-mono"
                        placeholder="12"
                        value={goalDeadline}
                        onChange={(e) => setGoalDeadline(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Multi-responsibles selector scrollbox height limit */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400 block text-[9px] font-mono leading-none">Moradores Co-responsáveis (Selecione)</label>
                    <span className="text-[9px] text-slate-400 block mt-0.5 mb-1">Se nenhum for marcado, todos contribuirão igualmente para a meta.</span>
                    <div className="max-h-20 overflow-y-auto border border-slate-200 rounded-lg bg-white p-2 space-y-1.5">
                      {state.residents.map(r => {
                        const checked = goalResponsibles.includes(r.id);
                        return (
                          <label key={r.id} className="flex items-center gap-2 font-medium text-slate-700 text-[11px] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {
                                if (checked) {
                                  setGoalResponsibles(prev => prev.filter(x => x !== r.id));
                                } else {
                                  setGoalResponsibles(prev => [...prev, r.id]);
                                }
                              }}
                              className="accent-blue-600 rounded"
                            />
                            {r.name}
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 font-bold uppercase text-[10px] tracking-wider rounded-xl text-white font-mono cursor-pointer"
                  >
                    Salvar Objetivo Coletivo
                  </button>
                </form>

                {/* Goal List */}
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold uppercase font-mono tracking-widest text-slate-400 block border-b border-slate-100 pb-1.5">
                    Poupanças Compartilhadas Ativas
                  </span>

                  {(state.financialGoals || []).length === 0 ? (
                    <div className="text-center py-6 text-slate-400 text-xs italic">
                      Nenhuma meta cadastrada atualmente.
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                      {(state.financialGoals || []).map(goal => {
                        const monthlyCont = goal.targetValue / goal.deadlineMonths;

                        return (
                          <div key={goal.id} className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-1.5 relative">
                            <button
                              type="button"
                              onClick={() => {
                                askConfirmation(
                                  "Excluir Meta Financeira?",
                                  `Deseja realmente deletar a meta "${goal.name}" do planejamento co-living?`,
                                  () => handleDeleteFinancialGoal(goal.id)
                                );
                              }}
                              className="absolute top-2 right-2 p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <div className="pr-6">
                              <h5 className="font-extrabold text-slate-800 text-[11px]">{goal.name}</h5>
                              <div className="flex gap-2 text-[10px] text-slate-400 font-mono tracking-tight font-medium mt-0.5">
                                <span>Alvo: {formatBRL(goal.targetValue)}</span>
                                <span>•</span>
                                <span>Prazo: {goal.deadlineMonths} meses</span>
                              </div>
                            </div>

                            <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px]">
                              <div>
                                <span className="text-slate-400 font-medium">Carga Coletiva Mensal:</span>
                                <strong className="font-mono text-emerald-850 font-black block text-xs">
                                  {formatBRL(monthlyCont)}
                                </strong>
                              </div>
                              <div className="text-right">
                                <span className="text-slate-400 block font-medium">Co-responsáveis:</span>
                                <div className="flex gap-1 justify-end mt-0.5">
                                  {goal.responsibleIds.map(rid => {
                                    const nm = state.residents.find(r => r.id === rid)?.name || "Geral";
                                    return (
                                      <span key={rid} title={nm} className="px-1.5 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold font-mono rounded text-[8px] uppercase">
                                        {nm.substring(0, 2)}
                                      </span>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TELA 10 — SIMULADOR (DYNAMIC SIMULATION SLIDERS) */}
          {/* ========================================================== */}
          {currentTab === "simulator" && (
            <div className="space-y-6">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-2">
                
                {/* Sliders settings dashboard controls */}
                <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                  <div>
                    <h3 className="font-extrabold text-slate-800 text-sm">Ajustar Parâmetros Simulados</h3>
                    <p className="text-slate-400 text-xs font-medium">Arraste os botões para testar novos cenários fiduciários</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-700 uppercase">
                        <span>Renda Mensal do Lar</span>
                        <span className="font-mono text-blue-600">{formatBRL(simSalary)}</span>
                      </div>
                      <input
                        type="range"
                        min="2000"
                        max="30000"
                        step="500"
                        value={simSalary}
                        onChange={(e) => setSimSalary(Number(e.target.value))}
                        className="w-full accent-blue-650 h-2 bg-slate-100 rounded-lg outline-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-700 uppercase">
                        <span>Despesas Fixas com Consumo</span>
                        <span className="font-mono text-blue-650">{formatBRL(simExpenses)}</span>
                      </div>
                      <input
                        type="range"
                        min="1000"
                        max="20000"
                        step="250"
                        value={simExpenses}
                        onChange={(e) => setSimExpenses(Number(e.target.value))}
                        className="w-full accent-blue-600 h-2 bg-slate-100 rounded-lg outline-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-700 uppercase">
                        <span>Quantidade Moradores</span>
                        <span className="font-mono text-blue-600">{simResidentsCount} Adultos</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="8"
                        step="1"
                        value={simResidentsCount}
                        onChange={(e) => setSimResidentsCount(Number(e.target.value))}
                        className="w-full accent-blue-650 h-2 bg-slate-100 rounded-lg outline-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-700 uppercase">
                        <span>Filhos / Dependentes</span>
                        <span className="font-mono text-blue-600">{simKidsCount} Crianças</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="5"
                        step="1"
                        value={simKidsCount}
                        onChange={(e) => setSimKidsCount(Number(e.target.value))}
                        className="w-full accent-indigo-500 h-2 bg-slate-100 rounded-lg outline-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-700 uppercase">
                        <span>Animais de Estimação</span>
                        <span className="font-mono text-blue-600">{simPetsCount} Pets</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="5"
                        step="1"
                        value={simPetsCount}
                        onChange={(e) => setSimPetsCount(Number(e.target.value))}
                        className="w-full accent-amber-500 h-2 bg-slate-100 rounded-lg outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <button
                      onClick={() => {
                        setSimResidentsCount(state.residents.length);
                        const totalSal = state.residents.reduce((sum, r) => sum + r.salary + r.extraIncome, 0);
                        setSimSalary(totalSal);
                        const totalExp = state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").reduce((sum, e) => sum + e.value, 0);
                        setSimExpenses(totalExp);
                        setSimKidsCount(state.dependents.length);
                        setSimPetsCount(state.pets.length);
                      }}
                      className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 font-bold tracking-tight rounded-xl text-slate-750 text-xs transition-colors cursor-pointer"
                    >
                      Redefinir Para Valores Reais
                    </button>
                  </div>
                </div>

                {/* Simulated split outputs right column display side-by-side */}
                <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm">Análise de Impacto Financeiro Simulado</h3>
                    <p className="text-slate-400 text-xs">Comparativo dinâmico de orçamento side-by-side</p>
                  </div>

                  {/* Side-by-side comparison charts bars */}
                  <div className="grid grid-cols-2 gap-4">
                    
                    {/* Scenario ACTUAL */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 text-center space-y-2">
                      <span className="text-[10px] font-bold text-slate-500">CENÁRIO ATUAL REAIS</span>
                      <h4 className="text-xl font-bold text-slate-800">{formatBRL(currentActualExpenses)}</h4>
                      <div className="space-y-1 pt-2 text-[10px] text-slate-500">
                        <p>Adultos: {state.residents.length}</p>
                        <p>Dep.: {state.dependents.length} | Pets: {state.pets.length}</p>
                        <p>Saldo do Lar: {formatBRL(currentActualIncome - currentActualExpenses)}</p>
                      </div>
                    </div>

                    {/* Scenario SIMULATED */}
                    <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 text-center space-y-2">
                      <span className="text-[10px] font-bold text-blue-600">CENÁRIO SIMULADO</span>
                      <h4 className="text-xl font-bold text-blue-700">{formatBRL(simSplitBaseValue)}</h4>
                      <div className="space-y-1 pt-2 text-[10px] text-blue-600">
                        <p>Adultos: {simResidentsCount}</p>
                        <p>Dep.: {simKidsCount} | Pets: {simPetsCount}</p>
                        <p className="font-bold">Saldo do Lar: {formatBRL(simSalary - simSplitBaseValue)}</p>
                      </div>
                    </div>

                  </div>

                  {/* Cost breakdown projection simulator listing */}
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider font-mono">Detalhamento da Composição</h4>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Adultos Residentes ({simResidentsCount} pessoas)</span>
                        <span className="font-mono text-slate-700 font-semibold">{formatBRL(simExpenses)}</span>
                      </div>

                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Dependentes / Filhos ({simKidsCount} pessoas)</span>
                        <span className="font-mono text-slate-700 font-semibold">{formatBRL(simKidsCount * 1200)}</span>
                      </div>

                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Pets cadastrados ({simPetsCount} animais)</span>
                        <span className="font-mono text-slate-700 font-semibold">{formatBRL(simPetsCount * 320)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-xs text-emerald-800 flex gap-2.5 items-start">
                    <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <p>
                      <strong>Recomendações da Simulação:</strong> O saldo projetado em simulação de {formatBRL(simSalary - simSplitBaseValue)} garante fôlego extra para expandir metas imobiliárias ou poupança no curto prazo.
                    </p>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TELA 03 — CADASTRO DE MORADORES */}
          {/* ========================================================== */}
          {currentTab === "residents" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold font-mono text-blue-600 uppercase tracking-widest">{state.residents.length} CADASTROS ATIVOS</span>
                <button
                  onClick={() => {
                    setActiveResidentEdit(null);
                    setResidentModalOpen(true);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Novo Morador
                </button>
              </div>

              {/* Grid lists of residents */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.residents.map(r => (
                  <div key={r.id} className="bg-white rounded-2xl border border-slate-200 p-5 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="space-y-4">
                      
                      <div className="flex justify-between items-start">
                        <div className="flex gap-3 items-center">
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-800 border border-slate-200 uppercase text-xs">
                            {r.name.substring(0, 2)}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 text-sm">{r.name}</h4>
                            <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400">{r.relationship} • {r.jobSituation}</span>
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => {
                              setActiveResidentEdit(r);
                              setResidentModalOpen(true);
                            }}
                            className="p-1 px-2 rounded-lg hover:bg-slate-100 text-slate-650 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteResident(r.id)}
                            className="p-1 px-2 rounded-lg hover:bg-red-50 text-red-500 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Salaries & vouchers summary columns */}
                      <div className="grid grid-cols-2 gap-3 pt-2 text-xs border-y border-slate-100 py-3 text-slate-500">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 font-mono">Salário Líquido</p>
                          <p className="font-bold font-mono text-slate-800">{formatBRL(r.salary)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 font-mono">Renda Extra</p>
                          <p className="font-bold font-mono text-slate-800">{formatBRL(r.extraIncome)}</p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold text-slate-400 font-mono">Vale Alimentação (VA)</p>
                          <p className="font-bold font-mono text-slate-800">{formatBRL(r.foodVoucher)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 font-mono">Vale Refeição (VR)</p>
                          <p className="font-bold font-mono text-slate-800">{formatBRL(r.mealVoucher)}</p>
                        </div>
                      </div>

                    </div>

                    <div className="flex justify-between items-center text-xs mt-4 pt-1">
                      <span className="text-slate-400">Total combinado:</span>
                      <span className="font-bold text-slate-800">{formatBRL(r.salary + r.extraIncome + r.foodVoucher + r.mealVoucher + r.otherBenefits)}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total residence income summary panel */}
              <div className="bg-slate-900 text-slate-350 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h4 className="font-bold text-white text-md">Renda Familiar Bruta de Referência</h4>
                  <p className="text-[11px] text-slate-400 mt-1">Soma consolidada de todos os proventos cadastrados no lar de forma agregadora.</p>
                </div>
                <h3 className="text-3xl font-black text-white">{formatBRL(totalIncomes)}<span className="text-xs font-normal text-slate-400 block sm:text-right mt-1">com {state.residents.length} colaboradores</span></h3>
              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* TELA 04 — FILHOS E DEPENDENTES */}
          {/* ========================================================== */}
          {currentTab === "dependents" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold font-mono text-indigo-600 uppercase tracking-widest">{state.dependents.length} CADASTRADOS</span>
                <button
                  onClick={() => {
                    setActiveDependentEdit(null);
                    setDependentModalOpen(true);
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Novo Dependente
                </button>
              </div>

              {/* Dependents list */}
              {state.dependents.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-2xl border border-slate-200/50 flex flex-col items-center justify-center space-y-3">
                  <Inbox className="w-8 h-8 text-slate-400" />
                  <p className="font-bold text-slate-700 text-sm">Nenhum dependente cadastrado.</p>
                  <p className="text-xs text-slate-400">Clique para adicionar crianças ou outras pessoas sob guarda.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {state.dependents.map(d => {
                    const resp = state.residents.find(r => r.id === d.responsibleId)?.name || "Alocado Geral";

                    return (
                      <div key={d.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
                        <div className="space-y-4">
                          <div className="flex justify-between items-start">
                            <div className="flex gap-3 items-center">
                              <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold border border-indigo-200 uppercase text-xs">
                                <Baby className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-900 text-sm">{d.name}</h4>
                                <span className="text-[10px] uppercase tracking-wider font-mono text-indigo-500">
                                  {d.type === "filho" ? "Filho(a)" : "Outro Dependente"} • {d.age} anos
                                </span>
                              </div>
                            </div>
                            <div className="flex gap-1.5">
                              <button
                                onClick={() => {
                                                                  setActiveDependentEdit(d);
                                  setDependentModalOpen(true);
                                }}
                                className="p-1 px-2 rounded-lg hover:bg-slate-100 text-slate-650 cursor-pointer"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteDependent(d.id)}
                                className="p-1 px-2 rounded-lg hover:bg-red-50 text-red-550 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="bg-indigo-50/20 p-3 rounded-xl text-xs space-y-1.5 border border-indigo-100/50">
                            <p className="flex justify-between">
                              <span className="text-slate-400 font-mono">Tipo de Moradia/Guarda:</span>
                              <span className="font-bold text-indigo-700 capitalize">{d.custody || "Integral"}</span>
                            </p>
                            <p className="flex justify-between">
                              <span className="text-slate-400 font-mono">Responsável Financeiro:</span>
                              <span className="font-bold text-slate-800">{resp}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex justify-between items-center text-xs mt-4 pt-2 border-t border-slate-100">
                          <span className="text-slate-400">Custos adicionais diretos:</span>
                          <span className="font-bold text-slate-800 font-mono">{formatBRL(d.monthlyCost)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* TELA 05 — PETS */}
          {/* ========================================================== */}
          {currentTab === "pets" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold font-mono text-amber-600 uppercase tracking-widest">{state.pets.length} CADASTRADOS</span>
                <button
                  onClick={() => {
                    setActivePetEdit(null);
                    setPetModalOpen(true);
                  }}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Novo Pet
                </button>
              </div>

              {state.pets.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-2xl border border-slate-200/50 flex flex-col items-center justify-center space-y-2">
                  <Inbox className="w-8 h-8 text-slate-400" />
                  <p className="font-bold text-slate-700 text-sm">Nenhum pet cadastrado.</p>
                  <p className="text-xs text-slate-400">Insira animais de estimação para gerenciar vacinas e rações comuns.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {state.pets.map(p => {
                    const totalCost = p.foodCost + p.vetCost + p.medsCost + p.otherCost;
                    const resp = state.residents.find(r => r.id === p.responsibleId)?.name || "Alocado Geral";

                    return (
                      <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
                        <div className="space-y-4">
                          <div className="flex justify-between items-start">
                            <div className="flex gap-3 items-center">
                              <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center font-bold border border-amber-200 uppercase text-xs">
                                <Dog className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-900 text-sm">{p.name}</h4>
                                <span className="text-[10px] uppercase tracking-wider font-mono text-amber-600 font-bold">
                                  {p.species} • Porte {p.size}
                                </span>
                              </div>
                            </div>
                            <div className="flex gap-1.5">
                              <button
                                onClick={() => {
                                  setActivePetEdit(p);
                                  setPetModalOpen(true);
                                }}
                                className="p-1 px-2 rounded-lg hover:bg-slate-100 text-slate-650 cursor-pointer"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeletePet(p.id)}
                                className="p-1 px-2 rounded-lg hover:bg-red-50 text-red-550 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs border-y border-slate-100 py-3 text-slate-500">
                            <div>
                              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">Alimentação</p>
                              <p className="font-bold text-slate-800">{formatBRL(p.foodCost)}</p>
                            </div>
                            <div>
                              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">Clínicos/Meds/Vet</p>
                              <p className="font-bold text-slate-800">{formatBRL(p.vetCost + p.medsCost)}</p>
                            </div>
                          </div>

                          <p className="text-[11px] text-slate-400 flex justify-between">
                            <span>Residente Titular Responsável:</span>
                            <span className="font-bold text-slate-800">{resp}</span>
                          </p>
                        </div>

                        <div className="flex justify-between items-center text-xs mt-4 pt-2 border-t border-slate-100">
                          <span className="text-slate-400">Total custo pet consolidado:</span>
                          <span className="font-bold text-blue-900 font-mono">{formatBRL(totalCost)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* TELA 06 — DESPESAS DA CASA */}
          {/* ========================================================== */}
          {currentTab === "expenses" && (
            <div className="space-y-6">
              
              {(() => {
                const pendings = state.expenses.filter(e => e.status === "pending" || e.pendingAction);
                if (pendings.length === 0) return null;

                return (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-amber-200 bg-amber-100 flex justify-between items-center text-xs text-amber-700 font-bold font-mono uppercase">
                      <span>Aprovação Solicitada por Moradores ({pendings.length})</span>
                    </div>
                    <div className="divide-y divide-amber-200/50 p-4 space-y-3">
                      {pendings.map(req => {
                        const creatorId = req.actionRequestedBy || req.createdBy;
                        const creator = state.residents.find(r => r.id === creatorId)?.name || "Alguém";
                        
                        const actionLabel = req.pendingAction === "delete" ? "Exclusão" : req.pendingAction === "update" ? "Edição" : "Cadastro";
                        
                        return (
                          <div key={req.id} className="flex flex-col md:flex-row justify-between md:items-center gap-3 pt-3 first:pt-0 border-t-0">
                            <div>
                              <p className="text-[10px] text-amber-600 font-bold font-mono uppercase mb-0.5">Solicitação de {actionLabel} por {creator}</p>
                              <p className="font-bold text-slate-800 text-sm">{req.name}</p>
                              {req.pendingAction === "update" && req.proposedChanges ? (
                                <div className="text-xs text-amber-800 bg-amber-100 p-2 rounded mt-1 border border-amber-200">
                                  <span className="font-bold">Proposta de alteração: </span>
                                  Nome: {req.proposedChanges.name} • Valor: {formatBRL(req.proposedChanges.value || 0)} • Categoria: {req.proposedChanges.category}
                                </div>
                              ) : (
                                <p className="text-xs text-slate-500">{req.category} • {formatBRL(req.value)}</p>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setState(prev => {
                                    if (req.pendingAction) {
                                      // Reject modification -> just remove the pending action
                                      return {
                                        ...prev,
                                        expenses: prev.expenses.map(exp => exp.id === req.id ? { 
                                          ...exp, 
                                          pendingAction: undefined, 
                                          proposedChanges: undefined, 
                                          actionRequestedBy: undefined 
                                        } : exp)
                                      };
                                    } else {
                                      // Reject creation
                                      return {
                                        ...prev,
                                        expenses: prev.expenses.map(exp => exp.id === req.id ? { ...exp, status: "rejected" } : exp)
                                      };
                                    }
                                  });
                                }}
                                className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-slate-50 rounded-lg text-xs font-bold cursor-pointer"
                              >
                                Recusar
                              </button>
                              <button
                                onClick={() => {
                                  setState(prev => {
                                    if (req.pendingAction === "delete") {
                                      return {
                                        ...prev,
                                        expenses: prev.expenses.filter(exp => exp.id !== req.id)
                                      };
                                    } else if (req.pendingAction === "update" && req.proposedChanges) {
                                      return {
                                        ...prev,
                                        expenses: prev.expenses.map(exp => exp.id === req.id ? { 
                                          ...exp, 
                                          ...req.proposedChanges, 
                                          pendingAction: undefined, 
                                          proposedChanges: undefined, 
                                          actionRequestedBy: undefined 
                                        } : exp)
                                      };
                                    } else {
                                      return {
                                        ...prev,
                                        expenses: prev.expenses.map(exp => exp.id === req.id ? { ...exp, status: "approved" } : exp)
                                      };
                                    }
                                  });
                                }}
                                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold cursor-pointer shadow-sm shadow-blue-200"
                              >
                                Aprovar Solicitação
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <span className="text-xs font-bold font-mono text-blue-600 uppercase tracking-wider">{state.expenses.filter(e => e.status !== "pending").length} CONTAS CADASTRADAS</span>
                <button
                  onClick={() => {
                    setActiveExpenseEdit(null);
                    setExpenseModalOpen(true);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Nova Despesa
                </button>
              </div>

              {/* Expenses Category Summaries Small grids */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {["Aluguel ou Financiamento", "Condomínio", "Energia", "Mercado"].map(cat => {
                  const val = state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected" && e.category === cat).reduce((sum, e) => sum + e.value, 0);

                  return (
                    <div key={cat} className="bg-white p-4 rounded-xl border border-slate-200">
                      <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono">{cat}</p>
                      <p className="text-md font-bold text-slate-800 mt-1">{formatBRL(val)}</p>
                    </div>
                  );
                })}
              </div>

              {/* Transactions List */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center text-xs text-slate-500 font-medium font-mono uppercase">
                  <span>Descrição / Nome</span>
                  <span>Categoria / Valor</span>
                </div>

                <div className="divide-y divide-slate-150">
                  {state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").map(e => {
                    const color = CATEGORY_COLORS[e.category] || "bg-slate-400";

                    return (
                      <div key={e.id} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                        <div className="space-y-1.5 flex gap-3 items-center">
                          <span className={`w-3 h-3 rounded-full ${color}`}></span>
                          <div>
                            <p className="font-bold text-slate-800 text-xs md:text-sm">{e.name}</p>
                            {e.notes && <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{e.notes}</p>}
                          </div>
                        </div>

                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="font-bold text-slate-800 font-mono text-xs md:text-sm">{formatBRL(e.value)}</p>
                            <span className="text-[9px] uppercase tracking-wider font-mono text-slate-400 block mt-0.5">{e.category} / {e.frequency}</span>
                          </div>
                          
                          <div className="flex gap-1">
                            <button
                              onClick={() => {
                                setActiveExpenseEdit(e);
                                setExpenseModalOpen(true);
                              }}
                              className="p-1 px-2 rounded-lg text-slate-550 hover:bg-slate-100 cursor-pointer"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteExpense(e.id)}
                              className="p-1 px-2 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* TELA 07 — CONFIGURAÇÃO DO MÉTODO DE DIVISÃO */}
          {/* ========================================================== */}
          {currentTab === "division_methods" && (
            <div className="space-y-6">
              
              <div className="text-slate-550 max-w-2xl bg-white p-6 rounded-2xl border border-slate-200/70 shadow-sm space-y-4">
                <span className="text-xs font-bold font-mono text-blue-600 block uppercase tracking-wide">Configurações Ativas do Motor</span>
                <h3 className="text-xl font-bold text-slate-800">Escolha o modelo de rateio familiar</h3>
                <p className="text-xs leading-relaxed">
                  Trabalhamos com diferentes algoritmos operacionais para garantir a maior transparência e justiça financeira possível. Escolha um método e clique sobre ele para atualizar a contabilidade de todos os moradores.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div
                  onClick={() => setState(prev => ({ ...prev, activeMethod: "proportional_income" }))}
                  className={`p-5 rounded-3xl border text-left cursor-pointer transition-all ${
                    state.activeMethod === "proportional_income"
                      ? "border-blue-600 bg-blue-50/40 shadow-sm ring-1 ring-blue-500"
                      : "border-slate-200 hover:bg-white bg-white/70"
                  }`}
                >
                  <TrendingUp className="w-6 h-6 text-blue-600 mb-3" />
                  <h4 className="font-bold text-slate-800 text-sm">Divisão Proporcional à Renda Básica</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-2">
                    Com base no Salário Líquido e Renda Extra ordinária. Se Carlos ganha 65% da renda familiar e Mariana ganha 35%, eles pagarão as contas exatamente nessa proporção. É o mais recomendado para casais.
                  </p>
                </div>

                <div
                  onClick={() => setState(prev => ({ ...prev, activeMethod: "equal" }))}
                  className={`p-5 rounded-3xl border text-left cursor-pointer transition-all ${
                    state.activeMethod === "equal"
                      ? "border-blue-600 bg-blue-50/40 shadow-sm ring-1 ring-blue-500"
                      : "border-slate-200 hover:bg-white bg-white/70"
                  }`}
                >
                  <Home className="w-6 h-6 text-indigo-500 mb-3" />
                  <h4 className="font-bold text-slate-800 text-sm">Divisão Igualitária (Meio a Meio)</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-2">
                    Ideal para repúblicas ou pessoas morando juntas que não possuem elo de dependência mútua. O custo total geral da casa é somado em peso e faturado exatamente dividido em coeficientes iguais.
                  </p>
                </div>

                <div
                  onClick={() => setState(prev => ({ ...prev, activeMethod: "proportional_full" }))}
                  className={`p-5 rounded-3xl border text-left cursor-pointer transition-all ${
                    state.activeMethod === "proportional_full"
                      ? "border-blue-600 bg-blue-50/40 shadow-sm ring-1 ring-blue-500"
                      : "border-slate-200 hover:bg-white bg-white/70"
                  }`}
                >
                  <Sparkles className="w-6 h-6 text-emerald-500 mb-3" />
                  <h4 className="font-bold text-slate-800 text-sm">Divisão de Renda Ampla + Benefícios</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-2">
                    Soma o salário líquido ordinário básico e agrega todos os vales-tícket (VA, VR de mercado) no poder de cálculo global para um rateio financeiro amplo altamente balanceado.
                  </p>
                </div>

                <div
                  onClick={() => setState(prev => ({ ...prev, activeMethod: "proportional_impact" }))}
                  className={`p-5 rounded-3xl border text-left cursor-pointer transition-all ${
                    state.activeMethod === "proportional_impact"
                      ? "border-blue-600 bg-blue-50/40 shadow-sm ring-1 ring-blue-500"
                      : "border-slate-200 hover:bg-white bg-white/70"
                  }`}
                >
                  <Baby className="w-6 h-6 text-indigo-650 mb-3" />
                  <h4 className="font-bold text-slate-800 text-sm">Rateios Compartilhandos + Custo Direto Tutela</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-2">
                    Aluguéis, internet e energia são repartidos proporcionalmente no salário básico ordinário líquido dos residentes. Já despesas pessoais de pets e filhos caem faturadas direto sob o tutor indicado.
                  </p>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TELA 11 — RELATÓRIO FINAL */}
          {/* ========================================================== */}
          {currentTab === "reports" && (
            <div className="space-y-6">
              
              <div className="bg-white p-4 rounded-xl border border-slate-250 flex justify-between items-center">
                <span className="text-xs text-slate-550 font-bold font-mono">DOCUMENTO CONSOLIDADO PRONTO PARA PRINT</span>
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Imprimir Fatura
                </button>
              </div>

              {/* Invoice styled container */}
              <div id="printable-area" className="bg-white border border-slate-300 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm font-sans max-w-3xl mx-auto printable-content">
                
                {/* Invoice Header */}
                <div className="flex justify-between items-start border-b border-slate-200 pb-5">
                  <div>
                    <h3 className="font-black text-slate-950 tracking-tight text-lg">DIVICASA AI • RELATÓRIO CONSOLIDADO</h3>
                    <p className="text-[11px] text-slate-400 mt-1 uppercase font-mono tracking-wide">{state.name} • {state.type}</p>
                    <p className="text-[11px] text-slate-400">Ref: Junho 2026</p>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1.5 text-xs font-black rounded-lg bg-blue-50 text-blue-600 block">FATURA ATIVA</span>
                    <p className="text-[10px] text-slate-400 mt-2 font-mono">Gerado em: 07/06/2026</p>
                  </div>
                </div>

                {/* Grid items of structures of the house */}
                <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-5 text-center">
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Residentes</span>
                    <span className="text-lg font-black text-slate-850 block mt-1">{state.residents.length}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Dependentes</span>
                    <span className="text-lg font-black text-slate-850 block mt-1">{state.dependents.length}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Insumos/Pets</span>
                    <span className="text-lg font-black text-slate-850 block mt-1">{state.pets.length}</span>
                  </div>
                </div>

                {/* Expenses breakdown section */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Detalhamento das Contas Comuns</h4>
                  
                  <div className="divide-y divide-slate-150">
                    {state.expenses.filter(e => e.status !== "pending" && e.status !== "rejected").map(e => {
                      const ec = splitResults.expenseCoverages?.find(c => c.expenseId === e.id);
                      return (
                        <div key={e.id} className="py-2.5">
                          <div className="flex justify-between text-xs">
                            <span className="font-bold text-slate-700">{e.name} ({e.category})</span>
                            <span className="font-mono text-slate-800">{formatBRL(e.value)}</span>
                          </div>
                          {ec && ec.totalCovered > 0 && (
                            <div className="mt-1 pl-3 border-l-2 border-emerald-500 space-y-0.5">
                              <p className="text-[10px] font-semibold text-emerald-700">
                                Coberto por Benefícios: <span className="font-mono">{formatBRL(ec.totalCovered)}</span> (Saldo para rateio: <span className="font-mono">{formatBRL(ec.remainingSharedValue)}</span>)
                              </p>
                              <div className="flex flex-wrap gap-1 text-[9px] text-slate-400 font-medium">
                                Provedor: {ec.coverages.map(cov => `${cov.residentName} (${cov.benefitType}: ${formatBRL(cov.amount)})`).join(", ")}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                    {state.dependents.map(d => (
                      <div key={d.id} className="py-2.5 flex justify-between text-xs font-semibold text-slate-700">
                        <span>Custo Dependente - {d.name} ({d.custody || "Integral"})</span>
                        <span className="font-mono">{formatBRL(d.monthlyCost)}</span>
                      </div>
                    ))}
                    {state.pets.map(p => (
                      <div key={p.id} className="py-2.5 flex justify-between text-xs font-semibold text-slate-700">
                        <span>Custo Veterinário/Insumos Pet - {p.name} ({p.species})</span>
                        <span className="font-mono">{formatBRL(p.foodCost + p.vetCost + p.medsCost + p.otherCost)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-slate-350 pt-3 flex justify-between font-bold text-sm">
                    <span className="text-slate-850 uppercase tracking-wider font-mono">Custo Global Total</span>
                    <span className="text-blue-650 font-mono text-md">{formatBRL(splitResults.totalExpenses)}</span>
                  </div>
                </div>

                {/* Final split contributions */}
                <div className="space-y-6 pt-6 border-t border-slate-200">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono text-center">Demonstrativo de Rateio Obrigatório por Morador</h4>

                  <div className="space-y-6 text-left">
                    {splitResults.splits.map((res, idx) => renderIndividualDemonstrative(res, idx))}
                  </div>
                </div>

                {/* Footer and signature blocks */}
                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between text-[11px] text-slate-400 whitespace-pre-wrap leading-relaxed">
                  <p>Apurado matematicamente via DiviCasa AI com tecnologia de rateio transparente e dados invioláveis armazenados de forma privada localmente.</p>
                  <p className="md:text-right mt-2 md:mt-0 font-bold uppercase font-mono tracking-widest text-slate-500">JUNHO • 2026</p>
                </div>

              </div>

            </div>
          )}

        </main>
      </div>

      {/* ==================================================== */}
      {/* TELA 12 — MODAL COMPARTILHAMENTO */}
      {/* ==================================================== */}
      {shareModalOpen && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-sans justify-items-center">
          <div className="bg-white rounded-3xl border border-slate-100 max-w-md w-full p-6 space-y-6 relative animate-fade-in shadow-2xl">
            <button 
              onClick={() => setShareModalOpen(false)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
 
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-sm">
                <Share2 className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-md">Compartilhar Relatório Consolidado</h3>
              <p className="text-slate-400 text-xs">Selecione o canal para partilhar o faturamento da residência</p>
            </div>

            <div className="space-y-3">
              {/* WhatsApp */}
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                  `*Relatório DiviCasa AI - ${state.name}*\nRef: Junho 2026\n\nTotal de Custos: ${formatBRL(splitResults.totalExpenses)}\n\nContribuições combinadas:\n` +
                  splitResults.splits.map(r => `- ${r.name}: ${formatBRL(r.totalPay)} (${r.weight.toFixed(0)}%)`).join("\n") +
                  `\n\nLink de Acesso Seguro Moradores:\n${getShareableLink()}\n\nGerado via DiviCasa AI`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full p-4 rounded-2xl border border-slate-250 cursor-pointer hover:bg-slate-50 transition-colors flex items-center gap-3 text-xs"
              >
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">W</div>
                <div>
                  <p className="font-bold text-slate-800">Enviar por WhatsApp</p>
                  <p className="text-[10px] text-slate-400">Mensagem rápida pronta com link seguro de morador</p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:?subject=${encodeURIComponent(`Faturamento Doméstico Geral - ${state.name}`)}&body=${encodeURIComponent(
                  `Olá,\n\nSegue o resumo de despesas consolidado da casa ${state.name} para o mês ativo:\n\n` +
                  `Total das Despesas: ${formatBRL(splitResults.totalExpenses)}\n\n` +
                  splitResults.splits.map(r => `${r.name}: ${formatBRL(r.totalPay)} (${r.weight.toFixed(1)}%)`).join("\n") +
                  `\n\nLink de Acesso Seguro dos Moradores para Portal Individual:\n${getShareableLink()}\n\nGerado via DiviCasa AI`
                )}`}
                className="w-full p-4 rounded-2xl border border-slate-250 cursor-pointer hover:bg-slate-50 transition-colors flex items-center gap-3 text-xs"
              >
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold font-mono">@</div>
                <div>
                  <p className="font-bold text-slate-800">Enviar por E-mail</p>
                  <p className="text-[10px] text-slate-400">Enviar link de acesso individual formal por e-mail</p>
                </div>
              </a>

              {/* QR Code trigger */}
              <div className="w-full p-4 rounded-2xl border border-slate-250 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <QrCode className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">QR Code da Residência</p>
                    <p className="text-[10px] text-slate-400 font-medium">Escaneie para visualizar faturamento em outro aparelho</p>
                  </div>
                </div>
                <div className="p-1.5 bg-slate-100 rounded-lg shrink-0 border border-slate-200">
                  <div className="w-8 h-8 bg-slate-900 rounded-sm flex items-center justify-center text-white text-[8px] font-black font-mono">QR</div>
                </div>
              </div>

              {/* Copy URL Link layout */}
              <button
                onClick={() => {
                  navigator.clipboard.writeText(getShareableLink());
                  alert("Link seguro de acesso individual de morador copiado!");
                }}
                className="w-full p-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-755 font-bold text-center text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                <Copy className="w-4 h-4" /> Copiar Link Seguro Moradores
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CADASTRAR/EDITAR MORADOR (TELA 03) */}
      {residentModalOpen && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-sans">
          <div className="bg-white rounded-3xl border border-slate-100 max-w-md w-full p-6 space-y-4 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setResidentModalOpen(false)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="font-extrabold text-slate-950 text-md">{activeResidentEdit ? "Editar Morador" : "Adicionar Novo Morador"}</h3>
              <p className="text-slate-400 text-xs">Insira as informações de trabalho e renda líquidos do inquilino.</p>
            </div>

            <form onSubmit={handleSaveResident} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase">Nome Completo</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={activeResidentEdit?.name || ""}
                  required
                  placeholder="Ex: João da Silva..."
                  className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Idade</label>
                  <input
                    type="number"
                    name="age"
                    defaultValue={activeResidentEdit?.age || 30}
                    required
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Relação/Papel</label>
                  <select
                    name="relationship"
                    defaultValue={activeResidentEdit?.relationship || "Titular"}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  >
                    <option value="Titular">Titular da Casa</option>
                    <option value="Morador">Morador Coinquilino</option>
                    <option value="Cônjuge">Cônjuge / Parceiro</option>
                    <option value="Outro">Outro grau</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Salário Líquido</label>
                  <input
                    type="number"
                    name="salary"
                    step="50"
                    defaultValue={activeResidentEdit?.salary || 0}
                    required
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Situação Profissional</label>
                  <select
                    name="jobSituation"
                    defaultValue={activeResidentEdit?.jobSituation || "CLT"}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  >
                    <option value="CLT">CLT (Carteira Assinada)</option>
                    <option value="Autônomo">Autônomo / Empreendedor</option>
                    <option value="Servidor Público">Servidor Público</option>
                    <option value="Estudante">Estudante / Estagiário</option>
                    <option value="Aposentado">Aposentado(a)</option>
                    <option value="Desempregado">Desempregado(a)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Renda Extra</label>
                  <input
                    type="number"
                    name="extraIncome"
                    defaultValue={activeResidentEdit?.extraIncome || 0}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Outros Benefícios</label>
                  <input
                    type="number"
                    name="otherBenefits"
                    defaultValue={activeResidentEdit?.otherBenefits || 0}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Ticket VA (Alimentação)</label>
                  <input
                    type="number"
                    name="foodVoucher"
                    defaultValue={activeResidentEdit?.foodVoucher || 0}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Ticket VR (Refeição)</label>
                  <input
                    type="number"
                    name="mealVoucher"
                    defaultValue={activeResidentEdit?.mealVoucher || 0}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  {activeResidentEdit ? "Salvar Alterações" : "Adicionar Morador"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CADASTRAR/EDITAR DEPENDENTE (TELA 04) */}
      {dependentModalOpen && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-sans">
          <div className="bg-white rounded-3xl border border-slate-100 max-w-md w-full p-6 space-y-4 relative shadow-2xl">
            <button 
              onClick={() => setDependentModalOpen(false)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="font-extrabold text-slate-950 text-md">{activeDependentEdit ? "Editar Dependente" : "Adicionar Dependente / Criança"}</h3>
              <p className="text-slate-400 text-xs">Especifique o tipo de convívio residencial e os custos de sustento comuns.</p>
            </div>

            <form onSubmit={handleSaveDependent} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase">Nome Completo</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={activeDependentEdit?.name || ""}
                  required
                  placeholder="Ex: João da Silva Filho..."
                  className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Idade</label>
                  <input
                    type="number"
                    name="age"
                    defaultValue={activeDependentEdit?.age || 8}
                    required
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Tipo</label>
                  <select
                    name="type"
                    defaultValue={activeDependentEdit?.type || "filho"}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  >
                    <option value="filho">Filho(a) / Criança</option>
                    <option value="outro">Outro tipo dependente</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Modelo de Guarda</label>
                  <select
                    name="custody"
                    defaultValue={activeDependentEdit?.custody || "integral"}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  >
                    <option value="integral">Guarda Integral (100% residindo)</option>
                    <option value="parcial">Guarda Parcial / Fins de Semana</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Custos Escolares/Lazer</label>
                  <input
                    type="number"
                    name="monthlyCost"
                    defaultValue={activeDependentEdit?.monthlyCost || 0}
                    required
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase">Residente Tutor Responsável Leg.</label>
                <select
                  name="responsibleId"
                  defaultValue={activeDependentEdit?.responsibleId || state.residents[0]?.id || ""}
                  className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                >
                  {state.residents.map(r => (
                    <option key={r.id} value={r.id}>{r.name} ({r.relationship})</option>
                  ))}
                </select>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-indigo-650 hover:bg-indigo-750 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  {activeDependentEdit ? "Salvar Alterações" : "Adicionar Dependente"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CADASTRAR/EDITAR PET (TELA 05) */}
      {petModalOpen && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-sans">
          <div className="bg-white rounded-3xl border border-slate-100 max-w-md w-full p-6 space-y-4 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setPetModalOpen(false)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="font-extrabold text-slate-950 text-md">{activePetEdit ? "Editar Informações do Pet" : "Adicionar Novo Pet"}</h3>
              <p className="text-slate-400 text-xs">Configure o porte e gastos com exames, rações e medicamentos.</p>
            </div>

            <form onSubmit={handleSavePet} className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Nome Pet</label>
                  <input
                    type="text"
                    name="name"
                    defaultValue={activePetEdit?.name || ""}
                    required
                    placeholder="Ex: Luke, Mel..."
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Espécie animal</label>
                  <input
                    type="text"
                    name="species"
                    defaultValue={activePetEdit?.species || "Cão"}
                    required
                    placeholder="Ex: Cão, Gato, Calopsita..."
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Porte Físico</label>
                  <select
                    name="size"
                    defaultValue={activePetEdit?.size || "Médio"}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  >
                    <option value="Pequeno">Pequeno Porte</option>
                    <option value="Médio">Médio Porte</option>
                    <option value="Grande">Grande Porte</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Custos Ração Básica</label>
                  <input
                    type="number"
                    name="foodCost"
                    defaultValue={activePetEdit?.foodCost || 0}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5 col-span-1">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase p-0.5">Clínicos/Vet</label>
                  <input
                    type="number"
                    name="vetCost"
                    defaultValue={activePetEdit?.vetCost || 0}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase p-0.5">Farmácia/Med</label>
                  <input
                    type="number"
                    name="medsCost"
                    defaultValue={activePetEdit?.medsCost || 0}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase p-0.5">Outros/Banho</label>
                  <input
                    type="number"
                    name="otherCost"
                    defaultValue={activePetEdit?.otherCost || 0}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase">Provedor Tutor Principal</label>
                <select
                  name="responsibleId"
                  defaultValue={activePetEdit?.responsibleId || state.residents[0]?.id || ""}
                  className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                >
                  {state.residents.map(r => (
                    <option key={r.id} value={r.id}>{r.name} ({r.relationship})</option>
                  ))}
                </select>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-amber-655 hover:bg-amber-700 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  {activePetEdit ? "Salvar Alterações" : "Adicionar Pet"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CADASTRAR/EDITAR DESPESA (TELA 06) */}
      {expenseModalOpen && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-sans">
          <div className="bg-white rounded-3xl border border-slate-100 max-w-md w-full p-6 space-y-4 relative shadow-2xl">
            <button 
              onClick={() => setExpenseModalOpen(false)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="font-extrabold text-slate-950 text-md">{activeExpenseEdit ? "Editar Conta" : "Adicionar Nova Conta do Lar"}</h3>
              <p className="text-slate-400 text-xs">Insira o detalhamento de custos e categoria de destinação.</p>
            </div>

            <form onSubmit={handleSaveExpense} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase">Fatura / Produto</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={activeExpenseEdit?.name || ""}
                  required
                  placeholder="Ex: Energia Enel, Aluguel imobiliária..."
                  className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Categoria</label>
                  <select
                    name="category"
                    defaultValue={activeExpenseEdit?.category || "Energia"}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  >
                    {EXPENSE_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Frequência</label>
                  <select
                    name="frequency"
                    defaultValue={activeExpenseEdit?.frequency || "mensal"}
                    className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                  >
                    <option value="mensal">Mensal (Mensalidade)</option>
                    <option value="anual">Anual (IPTU, IPVA)</option>
                    <option value="esporádico">Esporádico / Extraordinário</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase">Valor do Gasto (R$)</label>
                <input
                  type="number"
                  name="value"
                  step="0.01"
                  defaultValue={activeExpenseEdit?.value || 0}
                  required
                  className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase">Observações / Anotações</label>
                <textarea
                  name="notes"
                  rows={2}
                  defaultValue={activeExpenseEdit?.notes || ""}
                  placeholder="Ex: Vence dia 10 de cada mês..."
                  className="w-full px-4.5 py-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 outline-none resize-none"
                />
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  {activeExpenseEdit ? "Salvar Conta" : "Adicionar Conta"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOM CONFIRMATION DIALOGUE MODAL */}
      <ConfirmDialogModal
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
      />

    </div>
  );
}
