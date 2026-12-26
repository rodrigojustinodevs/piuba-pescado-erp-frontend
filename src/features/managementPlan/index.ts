/**
 * Barrel export para o módulo de ManagementPlan
 */

// Types
export type {
  ManagementPlan,
  ManagementPlanContent,
  ManagementPlanDraft,
  GenerateManagementPlanInput,
  ManagementPlanItem,
  ManagementPlanItemCategory,
  ManagementPlanStatus,
  ManagementPlanListParams,
  ManagementPlanListResponse,
  ManagementPlanRef,
  ReviewDecision,
  ReviewManagementPlanData,
  ApiManagementPlan,
  ApiManagementPlanListResponse,
  ApiManagementPlanResponse,
} from './types';

// Schemas
export { generateManagementPlanSchema, reviewManagementPlanSchema } from './schemas';
export type { ReviewManagementPlanFormData } from './schemas';

// Services
export { managementPlanService } from './services/managementPlanService';

// Permissions
export { MANAGEMENT_PLAN_VIEW_ROLES, MANAGEMENT_PLAN_REVIEW_ROLES } from './utils/permissions';

// Navegação
export { MANAGEMENT_PLAN_TAB, managementPlanTabHref } from './utils/navigation';

// Hooks
export {
  useManagementPlans,
  useManagementPlan,
  useGenerateManagementPlan,
  useReviewManagementPlan,
} from './hooks';

// Components
export {
  ManagementPlanStatusBadge,
  ManagementPlanItemsTable,
  MissingSpeciesBanner,
  GenerateManagementPlanButton,
  GenerateManagementPlanDialog,
  ReviewManagementPlanModal,
  ManagementPlanDetailPanel,
  ManagementPlanList,
  ManagementPlanSection,
} from './components';
