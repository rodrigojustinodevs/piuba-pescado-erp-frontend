/**
 * Tipos relacionados à entidade ManagementPlan (plano de manejo via IA)
 */

import type { ApiListResponse, ApiResponse } from '@/shared/types/api';

export type ManagementPlanStatus =
  | 'pending'
  | 'generating'
  | 'failed'
  | 'draft'
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'superseded';

export type CultureSystem = 'earthen_pond' | 'cage' | 'ras' | 'biofloc';

export type WaterParameter =
  | 'temperature'
  | 'dissolved_oxygen'
  | 'ph'
  | 'total_ammonia'
  | 'toxic_ammonia'
  | 'nitrite'
  | 'alkalinity'
  | 'transparency'
  | 'salinity';

export type ManagementPlanItemCategory = 'feeding' | 'water_quality' | 'biometry' | 'health_alert';

export interface ManagementPlanItem {
  id: string;
  category: ManagementPlanItemCategory;
  dayOffset: number;
  description: string;
  targetValue?: number | string | null;
  unit?: string | null;
}

export interface ManagementPlanRef {
  id: string;
  name: string;
}

export interface GenerateManagementPlanInput {
  targetWeightG?: number;
  /** AAAA-MM-DD */
  targetHarvestDate?: string;
  cultureSystem?: CultureSystem;
  notes?: string;
}

/** Números do backend. Existe desde `pending`. Nulo = sem dado para calcular. */
export interface ManagementPlanDraft {
  current: {
    alive: number;
    averageWeightG: number;
    biomassKg: number;
    survivalPct: number | null;
    observedDailyGainG: number | null;
    dailyFeedKg: number | null;
  };
  projection: {
    durationDays: number;
    harvestDate: string;
    harvestWeightG: number;
    aliveAtHarvest: number;
    harvestBiomassKg: number;
    totalFeedKg: number | null;
    /** Ração só dos dias com taxa de referência. Não use como total. */
    coveredFeedKg: number;
    feedConversion: number | null;
    referenceFcr: number | null;
    feedPricePerKg: number | null;
    estimatedFeedCost: number | null;
    fastingHours: number | null;
  };
  density: {
    cultureSystem: CultureSystem | null;
    tankVolumeM3: number | null;
    limitKgM3: number | null;
    limitSource: 'species' | 'application_default' | null;
    currentKgM3: number | null;
    projectedKgM3: number | null;
    exceedsLimit: boolean | null;
    maxAnimalsAtTarget: number | null;
  };
  phases: Array<{
    key: string;
    name: string;
    startDay: number;
    endDay: number;
    startDate: string;
    endDate: string;
    startWeightG: number;
    targetWeightG: number;
    dailyGainG: number;
  }>;
  feedingProgram: Array<{
    weightRangeG: string;
    feedRatePctBiomass: number;
    mealsPerDay: number;
    pelletSizeMm: string | null;
    crudeProteinPct: number | null;
    startDay: number;
    endDay: number;
    dailyFeedKgStart: number;
    dailyFeedKgEnd: number;
    totalFeedKg: number;
  }>;
  weeklyProjection: Array<{
    day: number;
    date: string;
    weightG: number;
    alive: number;
    biomassKg: number;
    dailyFeedKg: number | null;
  }>;
  waterAlerts: Array<{
    parameter: WaterParameter;
    value: number;
    unit: string;
    level: 'attention' | 'critical';
    idealMin: number | null;
    idealMax: number | null;
  }>;
  warnings: Array<{ code: string; message: string }>;
}

export type PlanOverallStatus = 'adequate' | 'attention' | 'critical';
export type PlanRiskSeverity = 'low' | 'medium' | 'high' | 'critical';

/**
 * Texto da IA, com os números já conferidos pelo backend. Nulo até `draft` e em `failed`.
 * `phases[i]` e `feedingProgram[i]` correspondem aos mesmos índices de `ManagementPlanDraft`.
 */
export interface ManagementPlanContent {
  summary: string;
  diagnosis: {
    structure: string;
    stocking: string;
    waterQuality: string;
    overallStatus: PlanOverallStatus;
  };
  phases: Array<{
    name: string;
    startDay: number;
    endDay: number;
    targetWeightG: number;
    objectives: string[];
    managementActions: string[];
  }>;
  feedingProgram: Array<{
    weightRangeG: string;
    feedRatePctBiomass: number;
    mealsPerDay: number;
    pelletSizeMm: string | null;
    crudeProteinPct: number | null;
    notes: string;
  }>;
  waterQualityMonitoring: Array<{
    parameter: WaterParameter;
    unit: string;
    frequency: string;
    idealMin: number | null;
    idealMax: number | null;
    criticalThreshold: string | null;
    correctiveAction: string;
  }>;
  biometryPlan: {
    frequencyDays: number;
    sampleSize: string;
    procedure: string;
    feedAdjustmentRule: string;
  };
  healthBiosecurity: {
    pondPreparation: string[];
    acclimation: string;
    prophylaxis: string[];
    warningSigns: string[];
    mortalityProtocol: string;
  };
  harvestPlan: {
    estimatedDate: string;
    fastingHours: number | null;
    procedure: string[];
    postHarvest: string[];
  };
  kpis: Array<{ name: string; target: string; alertCondition: string }>;
  risks: Array<{
    description: string;
    severity: PlanRiskSeverity;
    action: string;
  }>;
  assumptions: string[];
  technicalWarnings: string[];
  disclaimer: string;
}

export interface ManagementPlan {
  id: string;
  version: number | null;
  status: ManagementPlanStatus;
  isInProgress: boolean;
  /** Cita medicamento ou dosagem: a API não deixa aprovar. */
  requiresAttention: boolean;
  failureReason: string | null;
  generatedBy: string;
  /** Nulo enquanto gera. */
  aiModelVersion: string | null;
  promptVersion: string | null;
  requestedBy: string | null;
  reviewedBy: string | null;
  reviewedAt: string | null;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
  batch: ManagementPlanRef | null;
  tank: ManagementPlanRef | null;
  species: ManagementPlanRef | null;
  items: ManagementPlanItem[];
  /** Ausente na lista; nulo em planos antigos. */
  content: ManagementPlanContent | null;
  /** Ausente na lista; nulo em planos antigos. */
  calculatedDraft: ManagementPlanDraft | null;
}

/** Campos que a lista omite ou que a API anterior à geração assíncrona não envia. */
type OptionalApiField =
  | 'version'
  | 'isInProgress'
  | 'requiresAttention'
  | 'failureReason'
  | 'aiModelVersion'
  | 'promptVersion'
  | 'requestedBy'
  | 'reviewedBy'
  | 'reviewedAt'
  | 'rejectionReason'
  | 'batch'
  | 'tank'
  | 'species'
  | 'items'
  | 'content'
  | 'calculatedDraft';

export type ApiManagementPlan = Omit<ManagementPlan, OptionalApiField> &
  Partial<Pick<ManagementPlan, OptionalApiField>>;
export type ApiManagementPlanListResponse = ApiListResponse<ApiManagementPlan>;
export type ApiManagementPlanResponse = ApiResponse<ApiManagementPlan>;

export interface ManagementPlanListResponse {
  managementPlans: ManagementPlan[];
  total: number;
  page: number;
  limit: number;
}

export interface ManagementPlanListParams {
  companyId?: string;
  batchId?: string;
  status?: ManagementPlanStatus;
  page?: number;
  perPage?: number;
}

export type ReviewDecision = 'approved' | 'rejected';

export interface ReviewManagementPlanData {
  id: string;
  decision: ReviewDecision;
  rejectionReason?: string;
}
