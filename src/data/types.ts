
type Category = "Debt Recovery" | "Pre-emptory actions against Debt Recovery" | "Labour or Property Disputes" | "Fundamental Right Actions, Defamation, Action by/against Regulators" | "Contractual Disputes, Banker/Customer Relationship or Intellectual Property Disputes" | "Uncategorized"

type RiskAssessment = "Very Low" | "Low" | "Medium" | "High"
export interface AppealsItem {
	CaseID: number;
	ReportSection: string;
	AppealNo: string | null;
	OriginalSuitNo: string | null;
	Parties: string;
	Appellant: string | null;
	NatureOfAppeal: string;
	Court: string;
	CaseStatus: string;
	RiskAssessment: RiskAssessment
	ExternalCounsel: string;
	BackgroundFacts: string;
	ReliefsSought: string | null;
	DefenceCounterclaimText: string | null;
	StatusDetails: string | null;
	RemarksRecommendation: string | null;
	category?: Category;

}

export type Appeals = AppealsItem[];export interface CasesByEcobankItem {
	id: number;
	suitNo: string;
	parties: string;
	causeOfAction: string;
	claimsMonetary: number | null;
	claimsCurrency: string;
	claimsText: string;
	court: string;
	status: string;
	riskAssessment: RiskAssessment
	externalCounsel: string;
	backgroundFacts: string;
	reliefsSoughtClaim: string;
	defenceCounterclaimResponse: string;
	statusDetails: string;
	remarksRecommendation: string;
	category: Category;
}

export type CasesByEcobank = CasesByEcobankItem[];
export interface MattersAgainstBankItem {
	CaseID: number;
	ReportSection: string;
	SuitNo: string;
	Parties: string;
	CauseOfAction: string;
	ClaimantMonetaryClaim?: number | null;
	BankCounterclaim: number | null;
	Currency: string;
	Court: string;
	CaseStatus: string;
	RiskAssessment: RiskAssessment
	ExternalCounsel: string;
	BackgroundFacts: string;
	ReliefsSought: string;
	DefenceCounterclaimText: string;
	StatusDetails: string;
	RemarksRecommendation: string;
	category: Category
}

export type MattersAgainstBank = MattersAgainstBankItem[];

