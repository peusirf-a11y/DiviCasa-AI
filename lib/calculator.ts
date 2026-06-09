import { HouseholdState, Resident, IndividualExpense, HouseholdFund, FinancialGoal } from "./types";

export interface ResidentSplit {
  residentId: string;
  name: string;
  baseIncome: number;
  fullIncome: number;
  weight: number; // Percent weight 0 - 100
  baseShare: number; // Regular shared expenses division
  directCost: number; // Direct assigned dependent/pet costs
  reserveContribution: number; // Share of household funds
  goalContribution: number; // Share of financial goals
  individualExpensesSum: number; // Sum of their personal individual expenses
  totalPay: number; // Amount they contribute to shared + direct costs + reserves + goals
  totalCompromised: number; // totalPay + individualExpensesSum (Ultimate money committed)
  percentageOfTotal: number; // actual % of all expenses (divided by grand total cost)
  vaContribution: number;
  vrContribution: number;
  benefitContribution: number;
  targetTotal: number;
  grandTotalContribution: number;
  itemAllocations?: {
    itemId: string;
    paid: number;
    percent: number;
  }[];
}

export interface ExpenseCoverage {
  expenseId: string;
  name: string;
  category: string;
  value: number;
  coveredByVA: number;
  coveredByVR: number;
  remaining: number;
  totalCovered: number;
  remainingSharedValue: number;
  coverages: {
    residentId: string;
    residentName: string;
    benefitType: "VA" | "VR";
    amount: number;
  }[];
  allocations?: {
    residentId: string;
    residentName: string;
    benefitAmount: number;
    cashAmount: number;
    totalAmount: number;
  }[];
}

export interface SplitResult {
  sharedExpensesRaw: number;
  totalReserves: number;
  totalGoalsMonthly: number;
  totalDependentCosts: number;
  totalPetCosts: number;
  grandTotalCost: number; // shared + reserves + goals + dependents + pets
  totalExpenses: number; // Legacy total expenses support
  totalIncome: number;
  splits: ResidentSplit[];
  methodExplanation: string;
  justiceIndex: number;
  healthStatus: {
    justiceIndex: number;
    mostOverburdened: string;
    leastImpacted: string;
    riskLevel: "Baixo" | "Médio" | "Alto";
    recommendedReserve: number;
    savingsCapacity: number;
    sustainabilityMonths: number;
    analysis: string;
  };
  recommendations: string[];
  expenseCoverages: ExpenseCoverage[];
}

function getVAPriority(name: string, category: string): number | null {
  const n = name.toLowerCase().trim();
  const c = category.toLowerCase().trim();
  
  if (n.includes("mercado") || c.includes("mercado") || n.includes("supermercado") || n.includes("compra")) {
    return 1;
  }
  if (n.includes("hortifruti") || n.includes("sacolão") || n.includes("sacolao") || n.includes("barraca") || n.includes("fruta") || n.includes("verdura") || n.includes("legume") || c.includes("hortifruti") || c.includes("fruta") || c.includes("legume")) {
    return 2;
  }
  if (n.includes("açougue") || n.includes("acougue") || n.includes("boutique de carne") || n.includes("carnes") || n.includes("peixaria") || c.includes("açougue") || c.includes("acougue")) {
    return 3;
  }
  if (n.includes("padaria") || n.includes("pão") || n.includes("pao") || n.includes("panificadora") || n.includes("confeitaria") || c.includes("padaria")) {
    return 4;
  }
  return null;
}

function getVRPriority(name: string, category: string): number | null {
  const n = name.toLowerCase().trim();
  const c = category.toLowerCase().trim();

  if (n.includes("alimentação externa") || n.includes("alimentacao externa") || n.includes("alimentação fora") || n.includes("ifood") || n.includes("delivery") || n.includes("lanche") || c.includes("alimentação externa") || c.includes("alimentacao externa")) {
    return 1;
  }
  if (n.includes("restaurante") || n.includes("restaurant") || n.includes("pizzaria") || n.includes("lanchonete") || n.includes("jantar") || n.includes("almoço") || n.includes("almoco") || n.includes("japas") || n.includes("bar") || c.includes("restaurante") || c.includes("restaurantes")) {
    return 2;
  }
  if (n.includes("refeições prontas") || n.includes("refeicoes prontas") || n.includes("marmita") || n.includes("comida pronta") || n.includes("refeição pronta") || n.includes("refeicao pronta") || c.includes("refeições prontas") || c.includes("refeicoes prontas")) {
    return 3;
  }
  return null;
}

export function calculateSplits(state: HouseholdState): SplitResult {
  const { residents, dependents, pets, expenses: rawExpenses, activeMethod, customWeights } = state;

  const rawIndividualExpenses: IndividualExpense[] = state.individualExpenses || [];
  const rawHouseholdFunds: HouseholdFund[] = state.householdFunds || [];
  const rawFinancialGoals: FinancialGoal[] = state.financialGoals || [];

  const expenses = rawExpenses.filter(e => e.status !== "pending" && e.status !== "rejected");

  // Pre-allocation of benefit points to compatible expenses
  const benefitPools: { [id: string]: { vaAvailable: number; vaSpent: number; vrAvailable: number; vrSpent: number } } = {};
  residents.forEach(r => {
    benefitPools[r.id] = {
      vaAvailable: r.foodVoucher || 0,
      vaSpent: 0,
      vrAvailable: r.mealVoucher || 0,
      vrSpent: 0,
    };
  });

  const expenseCoverages: ExpenseCoverage[] = expenses.map(e => {
    const vaPriority = getVAPriority(e.name, e.category);
    const vrPriority = getVRPriority(e.name, e.category);
    return {
      expenseId: e.id,
      name: e.name,
      category: e.category,
      value: e.value,
      coveredByVA: 0,
      coveredByVR: 0,
      remaining: e.value,
      totalCovered: 0,
      remainingSharedValue: e.value,
      coverages: [],
      vaPriority,
      vrPriority,
    } as any;
  });

  // Sort out VA priorities 1 to 4
  for (let prio = 1; prio <= 4; prio++) {
    const group = expenseCoverages.filter((e: any) => e.vaPriority === prio && e.remaining > 0);
    for (const exp of group) {
      const totalAvailableVA = Object.values(benefitPools).reduce((sum, b) => sum + b.vaAvailable, 0);
      if (totalAvailableVA <= 0) break;

      const toCover = Math.min(exp.remaining, totalAvailableVA);
      if (toCover > 0) {
        const activePoolEntries = Object.entries(benefitPools).filter(([_, b]) => b.vaAvailable > 0);
        const subtotalActiveAvailable = activePoolEntries.reduce((sum, [_, b]) => sum + b.vaAvailable, 0);

        activePoolEntries.forEach(([resId, b]) => {
          const proportionalFactor = b.vaAvailable / subtotalActiveAvailable;
          const share = proportionalFactor * toCover;
          b.vaAvailable -= share;
          b.vaSpent += share;

          if (share > 0) {
            const resName = residents.find(r => r.id === resId)?.name || "Morador";
            exp.coverages.push({
              residentId: resId,
              residentName: resName,
              benefitType: "VA",
              amount: share
            });
          }
        });

        exp.coveredByVA += toCover;
        exp.remaining -= toCover;
        exp.totalCovered = exp.coveredByVA + exp.coveredByVR;
        exp.remainingSharedValue = exp.remaining;
      }
    }
  }

  // Sort out VR priorities 1 to 3
  for (let prio = 1; prio <= 3; prio++) {
    const group = expenseCoverages.filter((e: any) => e.vrPriority === prio && e.remaining > 0);
    for (const exp of group) {
      const totalAvailableVR = Object.values(benefitPools).reduce((sum, b) => sum + b.vrAvailable, 0);
      if (totalAvailableVR <= 0) break;

      const toCover = Math.min(exp.remaining, totalAvailableVR);
      if (toCover > 0) {
        const activePoolEntries = Object.entries(benefitPools).filter(([_, b]) => b.vrAvailable > 0);
        const subtotalActiveAvailable = activePoolEntries.reduce((sum, [_, b]) => sum + b.vrAvailable, 0);

        activePoolEntries.forEach(([resId, b]) => {
          const proportionalFactor = b.vrAvailable / subtotalActiveAvailable;
          const share = proportionalFactor * toCover;
          b.vrAvailable -= share;
          b.vrSpent += share;

          if (share > 0) {
            const resName = residents.find(r => r.id === resId)?.name || "Morador";
            exp.coverages.push({
              residentId: resId,
              residentName: resName,
              benefitType: "VR",
              amount: share
            });
          }
        });

        exp.coveredByVR += toCover;
        exp.remaining -= toCover;
        exp.totalCovered = exp.coveredByVA + exp.coveredByVR;
        exp.remainingSharedValue = exp.remaining;
      }
    }
  }

  // Clean priorities
  expenseCoverages.forEach((e: any) => {
    delete e.vaPriority;
    delete e.vrPriority;
  });

  const isDirectDependent = (activeMethod === "proportional_dependents" || activeMethod === "proportional_impact" || activeMethod === "equal");
  const isDirectPet = (activeMethod === "proportional_impact" || activeMethod === "equal");

  // Determine standard weights per resident
  const weights: { [id: string]: number } = {};
  let totalWeightSum = 0;

  residents.forEach(r => {
    let w = 1;
    if (activeMethod === "equal") {
      w = 1;
    } else if (activeMethod === "proportional_income") {
      w = (r.salary + r.extraIncome) || 1;
    } else if (activeMethod === "proportional_full") {
      w = (r.salary + r.extraIncome + r.foodVoucher + r.mealVoucher + r.otherBenefits) || 1;
    } else if (activeMethod === "proportional_dependents") {
      w = (r.salary + r.extraIncome) || 1;
    } else if (activeMethod === "proportional_impact") {
      w = (r.salary + r.extraIncome) || 1;
    } else if (activeMethod === "custom") {
      const cw = customWeights.find(cw => cw.residentId === r.id);
      w = cw ? cw.percentage : (100 / (residents.length || 1));
    }
    weights[r.id] = w;
    totalWeightSum += w;
  });

  const finalTotalWeight = totalWeightSum || 1;
  const targetProportions: { [id: string]: number } = {};
  residents.forEach(r => {
    targetProportions[r.id] = weights[r.id] / finalTotalWeight;
  });

  // Track progressive contributions (seeded with spent benefits)
  const accumulatedContribution: { [id: string]: number } = {};
  residents.forEach(r => {
    const vaSpent = benefitPools[r.id]?.vaSpent || 0;
    const vrSpent = benefitPools[r.id]?.vrSpent || 0;
    accumulatedContribution[r.id] = vaSpent + vrSpent;
  });

  // Progressive water-filling allocation algorithm to preserve budget parity of remaining expenses
  function waterFill(E_val: number): { [id: string]: number } {
    const allocations: { [id: string]: number } = {};
    residents.forEach(r => { allocations[r.id] = 0; });
    if (E_val <= 0) return allocations;

    let remainingExpense = E_val;

    while (remainingExpense > 0.001) {
      const currentRatios = residents.map(r => {
        const c = accumulatedContribution[r.id] + allocations[r.id];
        const p = targetProportions[r.id] || (1 / residents.length);
        return { id: r.id, ratio: c / p, p };
      });

      currentRatios.sort((a, b) => a.ratio - b.ratio);

      const minRatio = currentRatios[0].ratio;
      const minGroup = currentRatios.filter(item => Math.abs(item.ratio - minRatio) < 1e-5);
      const nextRatioItem = currentRatios.find(item => item.ratio > minRatio + 1e-5);
      const nextRatio = nextRatioItem ? nextRatioItem.ratio : Infinity;

      const sumP = minGroup.reduce((sum, item) => sum + item.p, 0);
      const stepCost = nextRatio === Infinity ? Infinity : (nextRatio - minRatio) * sumP;
      const toAllocate = Math.min(remainingExpense, stepCost);

      minGroup.forEach(item => {
        const share = (item.p / sumP) * toAllocate;
        allocations[item.id] += share;
      });

      remainingExpense -= toAllocate;

      if (nextRatio === Infinity) {
        break;
      }
    }

    return allocations;
  }

  // Pre-allocate resident tracking cash accumulators
  const billCashByResident: { [id: string]: number } = {};
  const dependentCashByResident: { [id: string]: number } = {};
  const petCashByResident: { [id: string]: number } = {};
  const reserveCashByResident: { [id: string]: number } = {};

  residents.forEach(r => {
    billCashByResident[r.id] = 0;
    dependentCashByResident[r.id] = 0;
    petCashByResident[r.id] = 0;
    reserveCashByResident[r.id] = 0;
  });

  const residentItemAllocations: { [resId: string]: { itemId: string; paid: number; percent: number }[] } = {};
  residents.forEach(r => {
    residentItemAllocations[r.id] = [];
  });

  // 1. Allocate standard shared expenses
  expenseCoverages.forEach(exp => {
    const benefitSpent: { [id: string]: number } = {};
    residents.forEach(r => { benefitSpent[r.id] = 0; });
    exp.coverages.forEach(c => {
      benefitSpent[c.residentId] += c.amount;
    });

    const cashAlloc = waterFill(exp.remaining);

    exp.allocations = [];
    residents.forEach(r => {
      const bAmt = benefitSpent[r.id];
      const cAmt = cashAlloc[r.id] || 0;
      const totalAmt = bAmt + cAmt;

      exp.allocations!.push({
        residentId: r.id,
        residentName: r.name,
        benefitAmount: bAmt,
        cashAmount: cAmt,
        totalAmount: totalAmt
      });

      billCashByResident[r.id] += cAmt;
      accumulatedContribution[r.id] += cAmt;

      residentItemAllocations[r.id].push({
        itemId: exp.expenseId,
        paid: totalAmt,
        percent: exp.value > 0 ? (totalAmt / exp.value) * 100 : 0
      });
    });
  });

  // Calculated stats helpers
  const sharedExpensesRaw = expenses.reduce((total, exp) => total + exp.value, 0);
  const totalDependentCosts = dependents.reduce((total, dep) => total + dep.monthlyCost, 0);
  const totalPetCosts = pets.reduce((total, pet) => {
    return total + pet.foodCost + pet.vetCost + pet.medsCost + pet.otherCost;
  }, 0);

  // 2. Allocate reserve funds
  let totalReserves = 0;
  rawHouseholdFunds.forEach(fund => {
    let fundVal = fund.value;
    if (fund.type === "percentage") {
      fundVal = (fund.value / 100) * sharedExpensesRaw;
    }
    totalReserves += fundVal;

    if (fund.residentId) {
      // Individual fund: paid entirely by its owner
      residents.forEach(r => {
        const isOwner = r.id === fund.residentId;
        const paidByMe = isOwner ? fundVal : 0;
        if (isOwner) {
          reserveCashByResident[r.id] += fundVal;
        }
        residentItemAllocations[r.id].push({
          itemId: fund.id,
          paid: paidByMe,
          percent: isOwner ? 100 : 0
        });
      });
    } else {
      // Collaborative household fund shared proportionally
      const alloc = waterFill(fundVal);
      residents.forEach(r => {
        reserveCashByResident[r.id] += alloc[r.id];
        accumulatedContribution[r.id] += alloc[r.id];

        residentItemAllocations[r.id].push({
          itemId: fund.id,
          paid: alloc[r.id],
          percent: fundVal > 0 ? (alloc[r.id] / fundVal) * 100 : 0
        });
      });
    }
  });

  // 3. Allocate goals
  let totalGoalsMonthly = 0;
  const goalContributionsByResident: { [residentId: string]: number } = {};
  residents.forEach(r => { goalContributionsByResident[r.id] = 0; });

  rawFinancialGoals.forEach(goal => {
    const monthlyCost = goal.deadlineMonths > 0 ? (goal.targetValue / goal.deadlineMonths) : 0;
    totalGoalsMonthly += monthlyCost;

    if (goal.residentId) {
      // Individual goal: paid entirely by its owner
      const ownerId = goal.residentId;
      if (goalContributionsByResident[ownerId] !== undefined) {
        goalContributionsByResident[ownerId] += monthlyCost;
      }
      residents.forEach(r => {
        const isOwner = r.id === ownerId;
        residentItemAllocations[r.id].push({
          itemId: goal.id,
          paid: isOwner ? monthlyCost : 0,
          percent: isOwner ? 100 : 0
        });
      });
    } else if (goal.responsibleIds && goal.responsibleIds.length > 0) {
      const splitCost = monthlyCost / goal.responsibleIds.length;
      goal.responsibleIds.forEach(resId => {
        if (goalContributionsByResident[resId] !== undefined) {
          goalContributionsByResident[resId] += splitCost;
        }
      });
      residents.forEach(r => {
        const isResp = goal.responsibleIds!.includes(r.id);
        const share = isResp ? splitCost : 0;
        residentItemAllocations[r.id].push({
          itemId: goal.id,
          paid: share,
          percent: isResp ? (100 / goal.responsibleIds!.length) : 0
        });
      });
    } else {
      const splitCost = monthlyCost / (residents.length || 1);
      residents.forEach(r => {
        goalContributionsByResident[r.id] += splitCost;
        residentItemAllocations[r.id].push({
          itemId: goal.id,
          paid: splitCost,
          percent: 100 / (residents.length || 1)
        });
      });
    }
  });

  // 4. Allocate dependent costs (shared or direct)
  if (!isDirectDependent) {
    dependents.forEach(d => {
      const alloc = waterFill(d.monthlyCost);
      residents.forEach(r => {
        dependentCashByResident[r.id] += alloc[r.id];
        accumulatedContribution[r.id] += alloc[r.id];

        residentItemAllocations[r.id].push({
          itemId: d.id,
          paid: alloc[r.id],
          percent: d.monthlyCost > 0 ? (alloc[r.id] / d.monthlyCost) * 100 : 0
        });
      });
    });
  } else {
    dependents.forEach(d => {
      residents.forEach(r => {
        const isResp = d.responsibleId === r.id;
        residentItemAllocations[r.id].push({
          itemId: d.id,
          paid: isResp ? d.monthlyCost : 0,
          percent: isResp ? 100 : 0
        });
      });
    });
  }

  // 5. Allocate pet costs (shared or direct)
  if (!isDirectPet) {
    pets.forEach(p => {
      const petCost = p.foodCost + p.vetCost + p.medsCost + p.otherCost;
      const alloc = waterFill(petCost);
      residents.forEach(r => {
        petCashByResident[r.id] += alloc[r.id];
        accumulatedContribution[r.id] += alloc[r.id];

        residentItemAllocations[r.id].push({
          itemId: p.id,
          paid: alloc[r.id],
          percent: petCost > 0 ? (alloc[r.id] / petCost) * 100 : 0
        });
      });
    });
  } else {
    pets.forEach(p => {
      const petCost = p.foodCost + p.vetCost + p.medsCost + p.otherCost;
      residents.forEach(r => {
        const isResp = p.responsibleId === r.id;
        residentItemAllocations[r.id].push({
          itemId: p.id,
          paid: isResp ? petCost : 0,
          percent: isResp ? 100 : 0
        });
      });
    });
  }

  const grandTotalCost = sharedExpensesRaw + totalReserves + totalGoalsMonthly + totalDependentCosts + totalPetCosts;
  const totalIncome = residents.reduce((sum, r) => sum + r.salary + r.extraIncome, 0);

  let methodExplanation = "";
  switch (activeMethod) {
    case "equal":
      methodExplanation = "As despesas gerais e fundos de reserva do lar são divididos igualmente entre todos os moradores. Já despesas extras de dependentes (filhos), animais de estimação (pets) e custos individuais são de custeio direto e integral de seus tutores/responsáveis.";
      break;
    case "proportional_income":
      methodExplanation = "A despesa da casa (incluindo dependentes e pets) é rateada de forma proporcional ao salário líquido básico e rendas adicionais das pessoas da residência, corrigida dinamicamente para compensar contribuições por benefícios.";
      break;
    case "proportional_full":
      methodExplanation = "A despesa da casa é rateada considerando a renda ampla global (incluindo tiquetes), corrigida dinamicamente para compensar contribuições por benefícios.";
      break;
    case "proportional_dependents":
      methodExplanation = "Contas compartilhadas e pets são divididos proporcionalmente ao salário. Os custos de dependentes (filhos) são de responsabilidade direta de seus tutores, balanceando eventuais desequilíbrios de vales de alimentação.";
      break;
    case "proportional_impact":
      methodExplanation = "Residências em que despesas básicas do lar e reserva são divididas proporcionalmente ao salário líquido básico, enquanto dependentes e pets são de custeio individual e integral de seus tutores, compensando automaticamente desvios de tickets de benefício.";
      break;
    case "custom":
      methodExplanation = "Moradores dividem contas utilizando pesos percentuais definidos consensualmente, compensando de forma em cadeia quaisquer benefícios utilizados nas despesas comuns.";
      break;
  }

  const splits: ResidentSplit[] = residents.map(r => {
    const baseInc = r.salary + r.extraIncome;
    const fullInc = baseInc + r.foodVoucher + r.mealVoucher + r.otherBenefits;
    const weightPercentage = (weights[r.id] / finalTotalWeight) * 100;

    const vaContribution = benefitPools[r.id]?.vaSpent || 0;
    const vrContribution = benefitPools[r.id]?.vrSpent || 0;
    const benefitContribution = vaContribution + vrContribution;

    const baseShare = billCashByResident[r.id] + benefitContribution;
    const reserveContribution = reserveCashByResident[r.id];
    const indirectDependentParts = dependentCashByResident[r.id];
    const indirectPetParts = petCashByResident[r.id];

    let directCost = 0;
    if (isDirectDependent) {
      directCost += dependents
        .filter(d => d.responsibleId === r.id)
        .reduce((sum, d) => sum + d.monthlyCost, 0);
    }
    if (isDirectPet) {
      directCost += pets
        .filter(p => p.responsibleId === r.id)
        .reduce((sum, p) => sum + p.foodCost + p.vetCost + p.medsCost + p.otherCost, 0);
    }

    const totalBaseShare = baseShare + indirectDependentParts + indirectPetParts;
    const rGoals = goalContributionsByResident[r.id] || 0;
    const budgetExpenses = rawIndividualExpenses.filter(ind => ind.responsibleId === r.id);
    const individualExpensesSum = budgetExpenses.reduce((sum, e) => sum + e.value, 0);

    const targetTotal = totalBaseShare + reserveContribution + directCost + rGoals;
    
    // totalPay is the transfer amount to the house, which excludes directCost, reserveContribution and goalContribution (as dependents, pets, reserves & goals are paid individually)
    const totalPay = Math.max(0, totalBaseShare - benefitContribution);
    const grandTotalContribution = totalPay + benefitContribution + directCost + reserveContribution + rGoals + individualExpensesSum;
    const totalCompromised = totalPay + directCost + reserveContribution + rGoals + individualExpensesSum;

    return {
      residentId: r.id,
      name: r.name,
      baseIncome: baseInc,
      fullIncome: fullInc,
      weight: weightPercentage,
      baseShare: totalBaseShare,
      directCost,
      reserveContribution,
      goalContribution: rGoals,
      individualExpensesSum,
      targetTotal,
      vaContribution,
      vrContribution,
      benefitContribution,
      totalPay,
      grandTotalContribution,
      totalCompromised,
      percentageOfTotal: grandTotalCost > 0 ? (targetTotal / grandTotalCost) * 100 : 0,
      itemAllocations: residentItemAllocations[r.id]
    };
  });

  // Ensure individual sum and ultimate compromised percentages are properly tracked.
  // 6. Calculate Financial Justice Index & Diagnóstico de Saúde
  // Formula based on proportional compromise relative to ability to pay.
  let justiceIndex = 90; // Default sweet spot

  if (splits.length > 0) {
    const compromisedRates = splits.map(s => s.baseIncome > 0 ? (s.totalPay / s.baseIncome) : 0);
    const maxCompromised = Math.max(...compromisedRates);
    const minCompromised = Math.min(...compromisedRates);
    const diffCompromised = maxCompromised - minCompromised;

    let penalty = 0;

    // Penalty for high difference in load
    if (diffCompromised > 0.25) {
      penalty += (diffCompromised - 0.25) * 60;
    }

    // Penalty for any single resident burdened above 50%
    splits.forEach(s => {
      const rComp = s.baseIncome > 0 ? (s.totalPay / s.baseIncome) : 0;
      if (rComp > 0.50) {
        penalty += (rComp - 0.50) * 80;
      }
      if (rComp > 0.70) {
        penalty += 20; // Massive hit for structural unsustainability
      }
    });

    // Method-specific unfairness penalty
    if (activeMethod === "equal") {
      const baseIncomes = residents.map(r => r.salary + r.extraIncome);
      const maxInc = Math.max(...baseIncomes);
      const minInc = Math.min(...baseIncomes);
      if (minInc > 0 && maxInc / minInc > 1.8) {
        // High wage discrepancy paired with equal split
        penalty += 22;
      }
    }

    justiceIndex = Math.max(10, Math.min(100, Math.round(100 - penalty)));
  }

  // 7. Household financial health summary
  let mostOverburdened = "Ninguém";
  let leastImpacted = "Ninguém";
  let maxCompVal = -1;
  let minCompVal = 9999;

  splits.forEach(s => {
    const compRate = s.baseIncome > 0 ? (s.totalPay / s.baseIncome) : 0;
    if (compRate > maxCompVal) {
      maxCompVal = compRate;
      mostOverburdened = s.name;
    }
    if (compRate < minCompVal) {
      minCompVal = compRate;
      leastImpacted = s.name;
    }
  });

  const totalHouseholdBaseIncome = residents.reduce((sum, r) => sum + r.salary + r.extraIncome, 0);
  const totalHouseholdExpensesAll = grandTotalCost + rawIndividualExpenses.reduce((sum, e) => sum + e.value, 0);
  const savingsCapacity = Math.max(0, totalHouseholdBaseIncome - totalHouseholdExpensesAll);

  let riskLevel: "Baixo" | "Médio" | "Alto" = "Baixo";
  if (justiceIndex < 50 || maxCompVal > 0.60) {
    riskLevel = "Alto";
  } else if (justiceIndex < 75 || maxCompVal > 0.45) {
    riskLevel = "Médio";
  }

  const recommendedReserve = Math.round(sharedExpensesRaw * 3);
  let sustainabilityMonths = 12; // Base scenario
  if (savingsCapacity <= 0) {
    sustainabilityMonths = 1;
  } else if (totalReserves > 0) {
    sustainabilityMonths = Math.min(12, Math.round(totalReserves / (sharedExpensesRaw || 1) + 6));
  }

  let healthAnalysis = "";
  if (justiceIndex >= 85) {
    healthAnalysis = "A residência desfruta de um excelente equilíbrio financeiro. A distribuição dos custos respeita a capacidade contributiva de cada integrante, resultando em um baixo nível de tensão financeira coletiva.";
  } else if (justiceIndex >= 60) {
    healthAnalysis = "Divisão aceitável, com pequenos gargalos estruturais. Embora as despesas estejam sendo cobertas, há margem para melhorar a equidade e reduzir o comprometimento de renda de certos moradores.";
  } else {
    healthAnalysis = "Risco financeiro iminente! Um ou mais moradores estão gravemente sobrecarregados financeiramente com as despesas fixas da casa, necessitando de uma transição urgente de método de rateio.";
  }

  // 8. Auto recommendations generator
  const recommendations: string[] = [];

  splits.forEach(s => {
    const rate = s.baseIncome > 0 ? (s.totalPay / s.baseIncome) * 100 : 0;
    if (rate > 55) {
      recommendations.push(
        `${s.name} compromete perigosamente ${rate.toFixed(0)}% de sua renda ordinária com despesas conjuntas da casa. Considere utilizar a divisão proporcional ou redistribuir pesos.`
      );
    }
  });

  if (activeMethod === "equal") {
    const baseIncomes = residents.map(r => r.salary + r.extraIncome);
    const maxInc = Math.max(...baseIncomes);
    const minInc = Math.min(...baseIncomes);
    if (minInc > 0 && maxInc / minInc > 1.8) {
      recommendations.push(
        "A divisão do lar é Igualitária, mas as rendas são severamente discrepantes. Mudar para a divisão 'Proporcional à Renda' redistribuiria os encargos com muito mais equidade."
      );
    }
  }

  if (totalReserves < sharedExpensesRaw * 0.1 || totalReserves === 0) {
    recommendations.push(
      `A reserva atual da casa (${totalReserves > 0 ? 'R$ ' + totalReserves.toFixed(0) : 'zerada'}) é extremamente baixa. O recomendado é criar fundos equivalentes a 10% a 20% das contas para evitar emergências.`
    );
  }

  const individualTotal = rawIndividualExpenses.reduce((sum, e) => sum + e.value, 0);
  if (individualTotal > sharedExpensesRaw * 0.5) {
    recommendations.push(
      `Os moradores acumulam um volume alto de despesas individuais (${rawIndividualExpenses.length} itens somando R$ ${individualTotal}). Reduzir custos pessoais supérfluos pode ajudar no caixa familiar.`
    );
  }

  rawFinancialGoals.forEach(g => {
    const monthlyNeeded = g.deadlineMonths > 0 ? (g.targetValue / g.deadlineMonths) : 0;
    recommendations.push(
      `A meta coletiva ativa '${g.name}' exige foco! O lar precisa depositar em conjunto R$ ${monthlyNeeded.toFixed(0)}/mês pelo período definido de ${g.deadlineMonths} meses.`
    );
  });

  if (recommendations.length === 0) {
    recommendations.push("Excelente gestão! Continue mantendo as contas registradas e auditadas para preservar o equilíbrio doméstico.");
  }

  return {
    sharedExpensesRaw,
    totalReserves,
    totalGoalsMonthly,
    totalDependentCosts,
    totalPetCosts,
    grandTotalCost,
    totalExpenses: sharedExpensesRaw, // Supporting legacy total field
    totalIncome,
    splits,
    methodExplanation,
    justiceIndex,
    healthStatus: {
      justiceIndex,
      mostOverburdened,
      leastImpacted,
      riskLevel,
      recommendedReserve,
      savingsCapacity,
      sustainabilityMonths,
      analysis: healthAnalysis
    },
    recommendations,
    expenseCoverages
  };
}
