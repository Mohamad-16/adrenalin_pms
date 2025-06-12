/**
 * Interface for goal information details
 */
export interface GoalInfoDetail {
  GOAL_SETUP: string;
  COMPETENCY_DEVELPMENT_DET: any[];
  EXECUTION_STEPS_DET: any[];
  TRAINING_PROGRAM_DET: any[];
  COACHING_MENTORING_DET: any[];
  GOAL_UNIQUE_NUMBER: string;
  GOAL_SETTING_UNIQUE_NUMBER: string;
  GOAL_STATEMENT: string;
  GOAL_SHORT_TITLE: string;
  BALANCE_SCORE_CARD: string;
  GOAL_TYPE: string;
  TIME_TARGET: string;
  GSS_MONTH_TARGET_DATE: number;
  GSS_YEAR_TARGET_DATE: number;
  IS_TIME_TARGET_MONTHLY_BASED: string;
  WEIGHTAGE: string;
  SUCCESS_MEASURE: string;
  SUCCESS_MEASURE_DETAILS: string;
  SUCCESS_MEASURE_DESCRIPTION: string;
  IS_SUCCESS_MEASURE_ENABLE: string;
  FREQUECY_ON_REVIEW: string;
  GOAL_START_DATE: string;
  MILESTONE_ASSIGNED_BY: string;
  GOALID_PARENT: string;
  GOALID_MAIN: string;
  ON_THE_JOB_PROJECTS: string;
  USER_ACTION: string;
  TRANS_STATUS: string;
  COMMENTS: string;
  CREATED_ON: string;
  ISCASCADED: string;
  GOAL_DOC_ID: any;
  GOAL_DOC_NAME: any;
}

/**
 * Interface for workflow transaction data
 */
export interface WorkflowTrans {
  FLOW_ID: string;
  ADHOCSEQNO: string;
  LEVELNO: string;
  WF_STATUS: string;
  QUEUE_ID: string;
  FormCode: string;
  CALENDAR: string;
  SEQUENCENO: string;
  RAISEDFOR: string;
  RAISEDBY: string;
  IS_APPROVAL_FORM: string;
}

/**
 * Interface for dynamic field
 */
export interface DynamicField {
  FieldId: number;
}

/**
 * Interface for dynamic fields collection
 */
export interface DynamicFields {
  FormCode: string;
  Action: string;
  Fields: DynamicField[];
}

/**
 * Interface for complete goal data structure
 */
export interface GoalData {
  GOAL_INFO_DET: GoalInfoDetail[];
  WORKFLOWTRANS: WorkflowTrans[];
  EMP_STAFFID: string;
  DynamicFields: DynamicFields;
}

/**
 * Interface for API response
 */
export interface ApiResponse {
  IsValid: boolean;
  Data: any;
  Message?: string;
}

/**
 * Interface for calendar data
 */
export interface CalendarData {
  CALENDAR_ID: string;
  CALENDAR_NAME: string;
  CAL_PERIOD_START_DATE: string;
  CAL_PERIOD_END_DATE: string;
  GOAL_SETUP_ID: string;
}

/**
 * Interface for calendar item
 */
export interface CalendarItem {
  Text: string;
  Value: string;
}

/**
 * Interface for table item
 */
export interface TableItem {
  name: string;
  approvalStatus: string | null;
  weight: string;
  target: string;
  dueDate: string;
  trackingStatus: string;
}

/**
 * Interface for milestone data
 */
export interface MilestoneData {
  milestoneName: string;
  milestoneStatement: string;
  target: string;
  dueDate: string;
}

/**
 * Interface for target data (used for quantitative goals)
 */
export interface TargetData {
  target: string;
  targetUnit: string;
}

/**
 * Interface for base sub-goal data
 */
export interface BaseSubGoalData {
  subGoalName: string;
  subGoalStatement: string;
  targetType: 'Qualitative' | 'Quantitative';
  milestoneDataList: MilestoneData[];
}

/**
 * Interface for qualitative sub-goal
 */
export interface QualitativeSubGoalData extends BaseSubGoalData {
  targetType: 'Qualitative';
}

/**
 * Interface for quantitative sub-goal
 */
export interface QuantitativeSubGoalData extends BaseSubGoalData {
  targetType: 'Quantitative';
  dueDate: string;
  targetDataList: TargetData[];
}

/**
 * Union type for sub-goal data
 */
export type SubGoalData = QualitativeSubGoalData | QuantitativeSubGoalData;

/**
 * Interface for radio option
 */
export interface RadioOption {
  Text: string;
  Value: string;
}

/**
 * Interface for stepper data
 */
export interface StepperData {
  Text: string;
  Value: string;
  selected?: boolean;
}

/**
 * Interface for list item
 */
export interface ListItem {
  Text: string;
  Value: string;
} 