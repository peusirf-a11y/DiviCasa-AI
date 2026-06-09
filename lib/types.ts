export interface Resident {
  id: string;
  name: string;
  age: number;
  relationship: string; // "Titular" | "Morador" | "Cônjuge" | "Outro"
  jobSituation: string; // "CLT" | "Autônomo" | "Servidor Público" | "Estudante" | "Aposentado" | "Desempregado"
  salary: number;
  extraIncome: number;
  foodVoucher: number; // Vale Alimentação (VA)
  mealVoucher: number; // Vale Refeição (VR)
  otherBenefits: number;
}

export interface Dependent {
  id: string;
  name: string;
  age: number;
  type: "filho" | "outro";
  custody?: "integral" | "parcial"; // Only for children (filhos)
  monthlyCost: number;
  responsibleId?: string; // Responsible resident
}

export interface Pet {
  id: string;
  name: string;
  species: string; // "Cão" | "Gato" | "Ave" | "Outro"
  size: "Pequeno" | "Médio" | "Grande";
  foodCost: number;
  vetCost: number;
  medsCost: number;
  otherCost: number;
  responsibleId?: string; // Responsible resident
}

export interface Expense {
  id: string;
  name: string;
  category: string; 
  // "Aluguel ou Financiamento" | "Condomínio" | "Água" | "Energia" | "Gás" | "Internet" | "Mercado" | "Limpeza" | "Transporte" | "Saúde" | "Educação" | "Assinaturas" | "Pets" | "Outros"
  value: number;
  frequency: "mensal" | "anual" | "esporádico";
  notes?: string;
  status?: "approved" | "pending" | "rejected";
  createdBy?: string; // id of the resident who requested it
  pendingAction?: "delete" | "update";
  proposedChanges?: Partial<Expense>;
  actionRequestedBy?: string;
}

export type DivisionMethod = 
  | "equal" 
  | "proportional_income" 
  | "proportional_full" 
  | "proportional_dependents"
  | "proportional_impact" 
  | "custom";

export interface CustomSplitWeight {
  residentId: string;
  percentage: number;
}

export interface IndividualExpense {
  id: string;
  name: string;
  value: number;
  category: string;
  responsibleId: string;
}

export interface HouseholdFund {
  id: string;
  name: string; // "Reserva de emergência" | "Fundo de manutenção" | "Fundo para móveis" | "Fundo para férias" | "Fundo personalizado"
  type: "fixed" | "percentage"; // "fixed" = valor fixo em R$, "percentage" = % sobre despesas compartilhadas
  value: number; 
  residentId?: string;
}

export interface FinancialGoal {
  id: string;
  name: string;
  targetValue: number;
  deadlineMonths: number;
  responsibleIds: string[]; // IDs dos moradores responsáveis
  residentId?: string;
}

export interface HouseholdState {
  name: string;
  type: string; // "Apartamento" | "Casa" | "República" | "Outro"
  configured: boolean;
  activeMethod: DivisionMethod;
  residents: Resident[];
  dependents: Dependent[];
  pets: Pet[];
  expenses: Expense[];
  individualExpenses?: IndividualExpense[];
  householdFunds?: HouseholdFund[];
  financialGoals?: FinancialGoal[];
  customWeights: CustomSplitWeight[];
  maxResidentsLimit: number;
  maxChildrenLimit: number;
  maxPetsLimit: number;
  contributionHistory?: ContributionPayment[];
}

export interface ContributionPayment {
  id: string;
  residentId: string;
  amount: number;
  type: "Pix/Dinheiro" | "VA (Vale Alimentação)" | "VR (Vale Refeição)" | "Outro";
  date: string;
  notes?: string;
}
