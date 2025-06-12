import { ChangeDetectorRef, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatAutocompleteTrigger, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatExpansionPanel } from '@angular/material/expansion';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { startWith, map } from 'rxjs/operators';
import { GoalService } from 'src/app/services/goal.service';

@Component({
  selector: 'app-mid-level-approval',
  templateUrl: './mid-level-approval.component.html',
  styleUrls: ['./mid-level-approval.component.css']
})
export class MidLevelApprovalComponent implements OnInit {

 
  searchValue:string = '';
  selectedIndex:number = 0;
  inkBarLeft = 0;
  inkBarWidth = 0;
  expandedPanels: boolean[] = [];
  dropdownOptions = [
    { value: '2022-23', label: 'PMS 2022-23' },
    { value: '2021-22', label: 'PMS 2021-22' },
  ];
  selectedValue = this.dropdownOptions[0].value;
  tabs = [
    { label: 'Goals', count: 4, hide: false },
    { label: 'Competencies', count: 3, hide: false },
    { label: 'Dynamic Input', count: 3, hide: false },
    { label: 'Dynamic fields', count: 0, hide: false }
  ];
  dropdownFields = [
    { value: '1 - Poor', label: '1 - Poor' },
    { value: '2 - Needs Improvement', label: '2 - Needs Improvement' },
    { value: '3 - Meets Expectations', label: '3 - Meets Expectations' },
    { value: '4 - Exceeds Expectations', label: '4 - Exceeds Expectations' },
    { value: '5 - Outstanding', label: '5 - Outstanding' },
  ];

  @ViewChild('tabGroup', { static: false, read: ElementRef }) tabGroupRef!: ElementRef;
  @ViewChildren(MatExpansionPanel) panels!: QueryList<MatExpansionPanel>;

  employeeCtrl = new FormControl();
  employees = [
    { name: 'Chavi Jain', code: '2305668' },
    { name: 'Lalit Y Prajapati', code: '2305220' },
    { name: 'Ruchira Ghormare', code: '2305050' },
  ];
  filteredEmployees: Observable<any[]> = of([]);

  @ViewChild(MatAutocompleteTrigger) autocompleteTrigger!: MatAutocompleteTrigger;
  pageName: string = 'yearly-request';

  isAttach:boolean = true;

  moreMenuOptions = [
    { label: 'View', value: 'view' },
    { label: 'Edit', value: 'edit' },
    { label: 'Download', value: 'download' }
  ];

   columnsConfig = [
    { key: 'goalName', label: 'Goal Name', type: 'text', width: '13rem' },
    { key: 'weightage', label: 'Weightage', type: 'text', width: '6rem' },
    { key: 'targetDate', label: 'Target Date', type: 'text', width: '7.875rem' },
    { key: 'trackingStatus', label: 'Tracking Status', type: 'checkbox', width: '7.875rem' },
    { key: 'goalRating', label: 'Goal Rating', type: 'dropdown', width: '11.938rem' },
    { key: 'achievements', label: 'Achievements', type: 'input', width: '20rem' },
    { key: 'attachment', label: 'Attachment', type: 'icon', width: '5rem' },
  ];

  columnsYearlyApproval = [
    { key: 'goalName', label: 'Goal Name', type: 'text', width: '10.875rem' },
    { key: 'weightage', label: 'Weightage', type: 'text', width: '6rem' },
    { key: 'ws', label: 'WS', type: 'text', width: '3rem' },
    { key: 'targetDate', label: 'Target Date', type: 'text', width: '7.875rem' },
    { key: 'trackingStatus', label: 'Tracking Status', type: 'checkbox', width: '7.875rem' },
    { key: 'overallRating', label: 'Overall Rating*', type: 'dropdown', width: '11.938rem' },
    { key: 'overallComments', label: 'Overall Comments*', type: 'input', width: '20rem' },
    { key: 'attachment', label: 'Attachment', type: 'icon', width: '5rem' },
  ];

  columnsConfig1 = [
    { key: 'compentencyName', label: 'Compentency Name', type: 'text', width: '20.438rem' },
    { key: 'weightage', label: 'Weightage', type: 'text', width: '6rem' },
    { key: 'ws', label: 'WS', type: 'text', width: '3.25rem' },
    { key: 'evaluation', label: 'Evaluation', type: 'dropdown', width: '14.938rem' },
    { key: 'criticalIncident', label: 'Critical Incident', type: 'input', width: '22.438rem' },
    { key: 'attachment', label: 'Attachment', type: 'icon', width: '6.563rem' },
  ];

  columnsYearlyApproval1 = [
    { key: 'compentencyName', label: 'Compentency Name', type: 'text', width: '20.438rem' },
    { key: 'weightage', label: 'Weightage', type: 'text', width: '6rem' },
    { key: 'ws', label: 'WS', type: 'text', width: '3.25rem' },
    { key: 'overallRating', label: 'Overall Rating*', type: 'dropdown', width: '14.938re' },
    { key: 'overallComments', label: 'Overall Comments*', type: 'input', width: '22.438rem' },
    { key: 'attachment', label: 'Attachment', type: 'icon', width: '6.563rem' },
  ];

  columnsMidReview = [
    { key: 'goalName', label: 'Goal Name', type: 'text', width: '12rem' },
    { key: 'bscPerspective', label: 'BSC Perspective', type: 'text', width: '8.25rem' },
    { key: 'weightage', label: 'Weightage', type: 'text', width: '6rem' },
    { key: 'target', label: 'Target', type: 'text', width: '11.125rem' },
    { key: 'trackingStatus', label: 'Tracking Status', type: 'dropdownOrCheckbox', width: '9.25rem' },
    { key: 'achievement', label: 'Achievement', type: 'input', width: '20rem' },
    { key: 'attachment', label: 'Attachment', type: 'icon', width: '5rem' },
  ];

  columnsDynamicInputYearlyRequest = {
    dynamicInput: true,
    gridLayout: '1',
    accordion:[
      {
        heading: 'What Worker',
        fields: [
          {
            type: 'input',
            label: 'Employee Comments *',
            value: '',
            required: true,
          },
          {
            type: 'input',
            label: 'Manager Comments',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Reviewer Comments',
            value: '',
            required: false,
          }
        ]
      },
      {
        heading: 'What Could Have Been Better',
        fields: [
          {
            type: 'input',
            label: 'Employee Comments *',
            value: '',
            required: true,
          },
          {
            type: 'input',
            label: 'Manager Comments',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Reviewer Comments',
            value: '',
            required: false,
          }
        ]
      },
      {
        heading: 'Training Needs',
        fields: [
          {
            type: 'input',
            label: 'Program',
            value: '',
            required: true,
          },
          {
            type: 'input',
            label: 'Others',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Manager Comments',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Reviewer Comments',
            value: '',
            required: false,
          }
        ]
      }
    ]
  }

  columnsDynamicInputYearlyApproval = {
    dynamicInput: true,
    gridLayout: '1',
    accordion:[
      {
        heading: 'What Worker',
        fields: [
          {
            type: 'input',
            label: 'Employee Comments',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Manager Comments *',
            value: '',
            required: true,
          },
          {
            type: 'input',
            label: 'Reviewer Comments',
            value: '',
            required: false,
          }
        ]
      },
      {
        heading: 'What Could Have Been Better',
        fields: [
          {
            type: 'input',
            label: 'Employee Comments',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Manager Comments *',
            value: '',
            required: true,
          },
          {
            type: 'input',
            label: 'Action Plan',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Reviewer Comments',
            value: '',
            required: false,
          }
        ]
      },
      {
        heading: 'Training Needs',
        fields: [
          {
            type: 'dropdown',
            label: 'Program',
            value: '',
            required: true,
          },
          {
            type: 'input',
            label: 'Others',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Manager Comments *',
            value: '',
            required: true,
          },
          {
            type: 'input',
            label: 'Reviewer Comments',
            value: '',
            required: false,
          }
        ]
      },
      {
        heading: 'One on One Meeting *',
        fields: [
          {
            label: 'One on One Meeting Completed ?',
            type: 'radio',
            list: [
              { label: 'Yes', value: 'Yes' },
              { label: 'No', value: 'No' }
            ],
            value: 'No',
          }
        ]
      }
    ]
  }

  columnsDynamicInputMonthly = {
    dynamicInput: true,
    gridLayout: '1',
    accordion:[
      {
        heading: 'Overall Employee Comments',
        fields: [
          {
            type: 'input',
            label: 'Key Achievements',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Challenges',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Support Required',
            value: '',
            required: false,
          }
        ]
      },
      {
        heading: 'Overall Manager Comments',
        fields: [
          {
            type: 'dropdown',
            label: 'Overall Status *',
            value: '',
            required: true,
          },
          {
            type: 'input',
            label: 'Manager Comments *',
            value: '',
            required: true,
          },
          {
            type: 'dropdown',
            label: 'One on One Meeting Completed ?',
            value: '',
            required: false,
          }
        ]
      },
    ]
  }

  columnsDynamicFieldsApproval = [
    {
      type: 'dropdown',
      label: 'Comments',
      value: '',
    },
    {
      type: 'input',
      label: 'Comments',
      placeholder: 'Comments',
      value: '',
    }
  ]
  
  dataList = [
    {
      goalName: 'Business Continuity Resilience',
      weightage: '25%',
      targetDate: '01-Jan-2024',
      trackingStatus: 'On Track',
      goalRating: '1 - Need Improvement',
      achievements: 'Good',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        targetType: 'Qualitative',
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        },
        workflowLevel: '1 - Need Improvement',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
        performanceFields : [
          { key: 'scoreActual', placeholder: 'Score/Actual' },
          { key: 'evaluation', placeholder: 'Evaluation' },
          { key: 'actual', placeholder: 'Actual' },
          { key: 'criticalIncidence', placeholder: 'Critical Incidence' }
        ]
      }
    },
    {
      goalName: 'Brand Health Performance',
      weightage: '25%',
      targetDate: '01-Jan-2024',
      trackingStatus: 'On Track',
      goalRating: '1 - Need Improvement',
      achievements: 'Good',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        targetType: 'Qualitative',
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        },
        workflowLevel: '1 - Need Improvement',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
        performanceFields : [
          { key: 'scoreActual', placeholder: 'Score/Actual' },
          { key: 'evaluation', placeholder: 'Evaluation' },
          { key: 'actual', placeholder: 'Actual' },
          { key: 'criticalIncidence', placeholder: 'Critical Incidence' }
        ]
      }
    },
    {
      goalName: 'Consumer Centric Innovation',
      weightage: '25%',
      targetDate: '01-Jan-2024',
      trackingStatus: 'On Track',
      goalRating: '1 - Need Improvement',
      achievements: 'Good',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        targetType: 'Qualitative',
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        },
        workflowLevel: '1 - Need Improvement',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
        performanceFields : [
          { key: 'scoreActual', placeholder: 'Score/Actual' },
          { key: 'evaluation', placeholder: 'Evaluation' },
          { key: 'actual', placeholder: 'Actual' },
          { key: 'criticalIncidence', placeholder: 'Critical Incidence' }
        ]
      }
    }
  ];

  dataList1 = [
    {
      compentencyName: 'Delivery Excellence_Lo3',
      weightage: '25%',
      ws: '0.05',
      evaluation: '1 - Need Improvement',
      criticalIncident: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        tabName: 'Competencies',
        competencyStatement: 'Acts to enhance performance with in the team [1. Achievement Orientation, 2. Taking Accountability, 3. Quality of Output]',
        workflowLevel: '1 - Need Improvement',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
      }
    },
    {
      compentencyName: 'Entrepreneurial Decisions Making_Lo3',
      weightage: '25%',
      ws: '0.05',
      evaluation: '1 - Need Improvement',
      criticalIncident: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        tabName: 'Competencies',
        competencyStatement: 'Acts to enhance performance with in the team [1. Achievement Orientation, 2. Taking Accountability]',
        workflowLevel: '1 - Need Improvement',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
      }
    },
    {
      compentencyName: 'Team Leadership_Lo3',
      weightage: '25%',
      ws: '0.05',
      evaluation: '1 - Need Improvement',
      criticalIncident: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        tabName: 'Competencies',
        competencyStatement: 'Acts to enhance performance with in the team [1. Achievement Orientation, 2. Taking Accountability]',
        workflowLevel: '1 - Need Improvement',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
      }
    },
  ];

  dataListYearlyApproval = [
    {
      goalName: 'Business Continuity Resilience',
      weightage: '25%',
      ws: '0.01',
      targetDate: '01-Jan-2024',
      trackingStatus: 'On Track',
      overallRating: '1 - Need Improvement',
      overallComments: 'Good',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        yearlyApproval: true,
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        },
        workflowLevel: ' -',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
        employee: 'Lalit Y Prajapati',
        evaluation: '5 - 90% and above',
        weightageScore: '78.13',
        actuals: 'Test',
        CommentWorkflowLevel: '0',
        performanceFields : [
          { key: 'scoreActual', placeholder: 'Score/Actual', type: 'text' },
          { key: 'evaluation', placeholder: 'Evaluation', type: 'dropdown' },
          { key: 'actual', placeholder: 'Actual', type: 'text' },
          { key: 'criticalIncidence', placeholder: 'Critical Incidence', type: 'text' }
        ]
      }
    },
    {
      goalName: 'Brand Health Performance',
      weightage: '25%',
      ws: '0.05',
      targetDate: '01-Jan-2024',
      trackingStatus: 'On Track',
      overallRating: '1 - Need Improvement',
      overallComments: 'Good',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        yearlyApproval: true,
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        },
        workflowLevel: ' -',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
        employee: 'Lalit Y Prajapati',
        evaluation: '5 - 90% and above',
        weightageScore: '78.13',
        actuals: 'Test',
        CommentWorkflowLevel: '0',
        performanceFields : [
          { key: 'scoreActual', placeholder: 'Score/Actual', type: 'text' },
          { key: 'evaluation', placeholder: 'Evaluation', type: 'dropdown' },
          { key: 'actual', placeholder: 'Actual', type: 'text' },
          { key: 'criticalIncidence', placeholder: 'Critical Incidence', type: 'text' }
        ]
      }
    },
    {
      goalName: 'Consumer Centric Innovation',
      weightage: '25%',
      ws: '0.03',
      targetDate: '01-Jan-2024',
      trackingStatus: 'On Track',
      overallRating: '1 - Need Improvement',
      overallComments: 'Good',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        yearlyApproval: true,
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        },
        workflowLevel: ' -',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
        employee: 'Lalit Y Prajapati',
        evaluation: '5 - 90% and above',
        weightageScore: '78.13',
        actuals: 'Test',
        CommentWorkflowLevel: '0',
        performanceFields : [
          { key: 'scoreActual', placeholder: 'Score/Actual', type: 'text' },
          { key: 'evaluation', placeholder: 'Evaluation', type: 'dropdown' },
          { key: 'actual', placeholder: 'Actual', type: 'text' },
          { key: 'criticalIncidence', placeholder: 'Critical Incidence', type: 'text' }
        ]
      }
    }
  ];

  dataListYearlyApproval1 = [
    {
      yearlyApproval: true,
      compentencyName: 'Delivery Excellence_Lo3',
      weightage: '25%',
      ws: '0.05',
      overallRating: '1 - Need Improvement',
      overallComments: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        tabName: 'Competencies',
        competencyStatement: 'Acts to enhance performance with in the team [1. Achievement Orientation, 2. Taking Accountability, 3. Quality of Output]',
        workflowLevel: '1 - Need Improvement',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
        employee: 'Lalit Y Prajapati',
        evaluation: '5 - 90% and above',
        weightageScore: '78.13',
        actuals: 'Test',
        CommentWorkflowLevel: '0',
      }
    },
    {
      yearlyApproval: true,
      compentencyName: 'Entrepreneurial Decisions Making_Lo3',
      weightage: '25%',
      ws: '0.05',
      overallRating: '1 - Need Improvement',
      overallComments: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        tabName: 'Competencies',
        competencyStatement: 'Acts to enhance performance with in the team [1. Achievement Orientation, 2. Taking Accountability]',
        workflowLevel: '1 - Need Improvement',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
        employee: 'Lalit Y Prajapati',
        evaluation: '5 - 90% and above',
        weightageScore: '78.13',
        actuals: 'Test',
        CommentWorkflowLevel: '0',
      }
    },
    {
      yearlyApproval: true,
      compentencyName: 'Team Leadership_Lo3',
      weightage: '25%',
      ws: '0.05',
      overallRating: '1 - Need Improvement',
      overallComments: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        tabName: 'Competencies',
        competencyStatement: 'Acts to enhance performance with in the team [1. Achievement Orientation, 2. Taking Accountability]',
        workflowLevel: '1 - Need Improvement',
        goalOverallScore: '78.13',
        rating: '0.3',
        overallRating: '78.14',
        employee: 'Lalit Y Prajapati',
        evaluation: '5 - 90% and above',
        weightageScore: '78.13',
        actuals: 'Test',
        CommentWorkflowLevel: '0',
      }
    },
  ];

  dataListMidReview: MidReviewData[] = [];

  dataListMidReview1 = [
    {
      goalName: 'Business Continuity Resilience',
      bscPerspective: 'Financial',
      weightage: '25%',
      target: 'Upward 800 [AMOUNT] [LAKHS] [Upward Goal]',
      trackingStatus: 'On Track',
      trackingField:'checkbox',
      achievement: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        midReview: true,
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        targetType: 'Qualitative',
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        }
      }
    },
    {
      goalName: 'Brand Health Performance',
      bscPerspective: 'Financial',
      weightage: '20%',
      target: 'Upward 800 [AMOUNT] [LAKHS] [Upward Goal]',
      trackingStatus: 'On Track',
      trackingField:'checkbox',
      achievement: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        midReview: true,
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        targetType: 'Qualitative',
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        }
      }
    },
    {
      goalName: 'Consumer Centric Innovation',
      bscPerspective: 'Financial',
      weightage: '30%',
      target: 'Upward 800 [AMOUNT] [LAKHS] [Upward Goal]',
      trackingStatus: 'On Track',
      trackingField:'checkbox',
      achievement: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        midReview: true,
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        targetType: 'Qualitative',
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        }
      }
    }
  ];

  constructor(
    private router: Router, 
    private goalService: GoalService,
    private cdr: ChangeDetectorRef
  ) {
     this.pageName = this.router.url.split('/')[1];
     console.log(this.pageName,'page name');
     if(this.pageName === 'monthly-request' || this.pageName === 'monthly-approval') {
      this.tabs[1].hide = true;
     }
     if(this.pageName === 'yearly-request'){
      this.getYearlyRequest();
     }else if(this.pageName === 'yearly-approval'){
      this.getYearlyApproval();
     }else if(this.pageName === 'monthly-request'){
      this.getMonthlyRequest();
     }else if(this.pageName === 'monthly-approval'){
      this.getMonthlyApproval();
     }
  }

  ngOnInit(): void {
    this.expandedPanels = this.columnsDynamicInputYearlyRequest.accordion.map(() => true);
    this.filteredEmployees = this.employeeCtrl.valueChanges.pipe(
      startWith(''),
      map((value: string) => this._filterEmployees(value))
    );
  }

  ngAfterViewInit() {
    this.cdr.detectChanges();
    this.updateInkBar();
    setTimeout(() => {
      this.panels.forEach(panel => panel.open());
    });
  }

  onTabChange(index: number) {
    this.selectedIndex = index;
    this.cdr.detectChanges();
    this.updateInkBar();
  }

  updateInkBar() {
    const tabHeader = this.tabGroupRef.nativeElement.querySelector('.mat-tab-header');
    const tabLabels = tabHeader.querySelectorAll('.mat-tab-label');
    if (tabLabels.length > 0 && tabLabels[this.selectedIndex]) {
      const activeTab = tabLabels[this.selectedIndex];
      this.inkBarLeft = activeTab.offsetLeft;
      this.inkBarWidth = activeTab.offsetWidth;
    }
  }

  getYearlyRequest() {
    const calendarId = '6F83D4F2512E4CED';
    const perfReviewSetupId = '20AD89896B484061';
    const token = 'sH0rAfUMDH7dKR4P/ToedBczlEbHITw9yAsfdWjbiYJ9Re9dxqAjOweJu26wgxSvTKo/DDQ2RRowx1E+d9TyUI61X9T9h2LEOkY8W23EliP5T2EN/WoGxFfXEk1TjbXEbBbb4c/IjOYGUrd4OOaI9ervIcxGA6jL3PeG8Qaczu0UpXjQslANaCMgt4JzSQ73j95wTmHijH8mM/JdUxX0kg28mvONqdNDkkESf3cLSniwasDV/CijmsawJkfqVUjgA8x/Eo1hv/4xfBRLhVMI5gOg4/OVLcO+FdwFA5wuzqmu6c8yGI2g6vFU5TowAph8zicLlJvvstCpbf54QeK8BJL8zaCPY3bKj071lhejhPOS5M9Odvu00niLiqoPFYAV4iU+EXiGnWkskDxD/zp9FePfYXX8ymbsX646o4/I3WP692QicMMfnzwkNTI8j1TxVYFw7Z751KGMNuUKlWmBWpqu4pHO20J3kAeQcpyzpr/KMSFl0IAE+E9hstN90AxTh0Bs9oQOR3HcBATQco2HtvY/i/cDibXNB/9BmV59zMZ2f/0/fxuJoHya9iXtb3pD';

    this.goalService.getGoalReview(token, calendarId, perfReviewSetupId).subscribe(
      (res: any) => {
        console.log(res.Data[0][0], 'res');
      },
      (err:any) => {
        console.error('API error:', err);
      }
    );
  }

  getYearlyApproval() {
    const calendarId = '6F83D4F2512E4CED';
    const perfReviewSetupId = '20AD89896B484061';
    const token = 'sH0rAfUMDH7dKR4P/ToedBczlEbHITw9yAsfdWjbiYJ9Re9dxqAjOweJu26wgxSvTKo/DDQ2RRowx1E+d9TyUI61X9T9h2LEOkY8W23EliP5T2EN/WoGxFfXEk1TjbXEbBbb4c/IjOYGUrd4OOaI9ervIcxGA6jL3PeG8Qaczu0UpXjQslANaCMgt4JzSQ73j95wTmHijH8mM/JdUxX0kg28mvONqdNDkkESf3cLSniwasDV/CijmsawJkfqVUjgA8x/Eo1hv/4xfBRLhVMI5gOg4/OVLcO+FdwFA5wuzqmu6c8yGI2g6vFU5TowAph8zicLlJvvstCpbf54QeK8BJL8zaCPY3bKj071lhejhPOS5M9Odvu00niLiqoPFYAV4iU+EXiGnWkskDxD/zp9FePfYXX8ymbsX646o4/I3WP692QicMMfnzwkNTI8j1TxVYFw7Z751KGMNuUKlWmBWpqu4pHO20J3kAeQcpyzpr/KMSFl0IAE+E9hstN90AxTh0Bs9oQOR3HcBATQco2HtvY/i/cDibXNB/9BmV59zMZ2f/0/fxuJoHya9iXtb3pD';

    this.goalService.getGoalReview(token, calendarId, perfReviewSetupId).subscribe(
      (res: any) => {
        console.log(res.Data[0][0], 'res');
      },
      (err:any) => {
        console.error('API error:', err);
      }
    );
  }

  getMonthlyRequest() {
    const calendarId = '778108854EB1469C';
    const perfReviewSetupId = 'DD72FD8D275C40FD';
    const token = "CeSE0lgXrB+lK2hP7HD41OwQMiTHgl/kQp8H1zXNUNmNwyN2o6zgNytbs6iP81Ah9r/4QDVnF+oX1fEylUAHw1cTRS/vty1wcSPKjQWDBL0TpegbUS1LW2m/e5ZyBmD0VxBo/4uMw9JLyjaCFlt/vxuflwNTgQv0WQxd9Km5iVCj4W9r63f8gX9Wenh6eHKOmlJlociNCNz4iF6fE1S8GozvAGolCIJr0wVDckbQQWAWEN+jMD+73ltBv3mFz3fG3wfpEN7fhoOWF2HD8wFBA3OaSWVFoVCxSgr8gjPhPvm5xkNEtcB4va98cWaXBQgQTgsm0SVnoIdsDAfx2e7Vj4G5O0VO8XbjBt39umQDqrzz5qaV0tG/07FcdGHtlCoKJ2LkKdvo0rPbwuww0RlpoBlEYzcGHim2q2SiPN74R8qLITbYn9hOHWXmeeA6OCTpkimxN/HKelNB5WiXnnZ1TY0IdudmYlMYufrB6sPnZ9oIFY2C4k482A9SlRvxrc+fF0MHENO4XT1eHroMyI560Zw4QNwcnx20WiBdCN2lz4QsNPO3QCg3Ur2ynBb6OHOo8GkFHJF0n2ipj4eN06iqlf2yCx4Kj/0ClJSIV3M5my6twaUMWITAhzmnJF8qw/D2uEAYC73IVeE021pByM2rhzO6oPpyZGQuxy1XOS4E4OHALMNvDZ10JaI+j8bzkTnK";

    this.goalService.getGoalReview(token, calendarId, perfReviewSetupId).subscribe(
      (res: any) => {
        if (!res || !res.Data) {
          console.error('Invalid response format: Response or Data is undefined');
          this.dataListMidReview = [];
          return;
        }

        const response = Array.isArray(res.Data) ? res.Data[0] : res.Data;
        
        if (!response || !Array.isArray(response)) {
          console.error('Invalid response format: Response is not an array');
          this.dataListMidReview = [];
          return;
        }

        this.dataListMidReview = response.map((item: any): MidReviewData | null => {
          if (!item) return null;

          const executionSteps = Array.isArray(item.EXECUTION_STEPS_DET) ? item.EXECUTION_STEPS_DET : [];
          
          return {
            goalName: item.GOAL_STATEMENT || '-',
            bscPerspective: item.BSC_PERSPECTIVE || '-',
            weightage: item.WEIGHTAGE || '-',
            target: item.TARGET || '-',
            trackingStatus: item.SUCCESS_MEASURE || '-',
            trackingField: 'dropdown',
            achievement: item.EMPLOYEE_COMMENT || '',
            attachment: {
              icon: 'assets/icons/attach_file.svg',
              attachIcon: 'assets/icons/file_04.svg',
              fileName: item.EMP_ATTACHMENT_ID ? String(item.EMP_ATTACHMENT_ID).trim() : '',
            },
            accordionBody: {
              midReview: true,
              tabName: 'Goals',
              goalDescription: item.GS_GOAL_SHORT_TITLE || '-',
              successMeasure: Boolean(item.GSS_SUCC_IS_MEASURES),
              successMeasureDetails: item.GSS_SUCC_MEASURES_DSC || '-',
              startDate: item.GOAL_START_DATE || '-',
              BSCPerspective: item.BSC_PERSPECTIVE || '-',
              target: item.TARGET || '-',
              targetType: item.SUCC_TYPE_NAME || '-',
              milestoneData: {
                M1description: executionSteps[0]?.MILES_DESCRIPTION || '-',
                M1Date: executionSteps[0]?.MILES_MEASURES || '-',
                M1CompletedDate: executionSteps[0]?.MILES_COMPLETION_DATE || '-',
                M1Status: executionSteps[0]?.STATUS || '-',
                M1Radio: Boolean(executionSteps[0]?.COMMENTS_DET?.[0]?.IS_COMPLETED),
                M1Feedback: executionSteps[0]?.COMMENTS_DET?.[0]?.EMPLOYEE_COMMENT || '',
                M2description: executionSteps[1]?.MILES_DESCRIPTION || '-',
                M2Date: executionSteps[1]?.MILES_MEASURES || '-',
                M2CompletedDate: executionSteps[1]?.MILES_COMPLETION_DATE || '-',
                M2Status: executionSteps[1]?.STATUS || '-',
                M2Radio: Boolean(executionSteps[1]?.COMMENTS_DET?.[0]?.IS_COMPLETED),
                M2Feedback: executionSteps[1]?.COMMENTS_DET?.[0]?.EMPLOYEE_COMMENT || '',
                M3description: executionSteps[2]?.MILES_DESCRIPTION || '-',
                M3Date: executionSteps[2]?.MILES_MEASURES || '-',
                M3CompletedDate: executionSteps[2]?.MILES_COMPLETION_DATE || '-',
                M3Status: executionSteps[2]?.STATUS || '-',
                M3Radio: Boolean(executionSteps[2]?.COMMENTS_DET?.[0]?.IS_COMPLETED),
                M3Feedback: executionSteps[2]?.COMMENTS_DET?.[0]?.EMPLOYEE_COMMENT || ''
              },
              performanceFields: [
                { key: 'scoreActual', placeholder: 'Score/Actual', type: 'text' },
                { key: 'evaluation', placeholder: 'Evaluation', type: 'dropdown' },
                { key: 'actual', placeholder: 'Actual', type: 'text' },
                { key: 'criticalIncidence', placeholder: 'Critical Incidence', type: 'text' }
              ]
            }
          };
        }).filter((item): item is MidReviewData => item !== null);

        console.log('Mapped data:', this.dataListMidReview);
      },
      (err: any) => {
        console.error('API error:', err);
        this.dataListMidReview = [];
      }
    );
  }

  getMonthlyApproval() {
    const calendarId = '6F83D4F2512E4CED';
    const perfReviewSetupId = '20AD89896B484061';
    const token = 'sH0rAfUMDH7dKR4P/ToedBczlEbHITw9yAsfdWjbiYJ9Re9dxqAjOweJu26wgxSvTKo/DDQ2RRowx1E+d9TyUI61X9T9h2LEOkY8W23EliP5T2EN/WoGxFfXEk1TjbXEbBbb4c/IjOYGUrd4OOaI9ervIcxGA6jL3PeG8Qaczu0UpXjQslANaCMgt4JzSQ73j95wTmHijH8mM/JdUxX0kg28mvONqdNDkkESf3cLSniwasDV/CijmsawJkfqVUjgA8x/Eo1hv/4xfBRLhVMI5gOg4/OVLcO+FdwFA5wuzqmu6c8yGI2g6vFU5TowAph8zicLlJvvstCpbf54QeK8BJL8zaCPY3bKj071lhejhPOS5M9Odvu00niLiqoPFYAV4iU+EXiGnWkskDxD/zp9FePfYXX8ymbsX646o4/I3WP692QicMMfnzwkNTI8j1TxVYFw7Z751KGMNuUKlWmBWpqu4pHO20J3kAeQcpyzpr/KMSFl0IAE+E9hstN90AxTh0Bs9oQOR3HcBATQco2HtvY/i/cDibXNB/9BmV59zMZ2f/0/fxuJoHya9iXtb3pD';

    this.goalService.getGoalReview(token, calendarId, perfReviewSetupId).subscribe(
      (res: any) => {
        console.log(res.Data[0][0], 'res');
      },
      (err:any) => {
        console.error('API error:', err);
      }
    );
  }

  formatCellValue(element: any, key: string): any {
    return element[key];
  }

  get displayedColumnKeys(): string[] {
    return this.columnsConfig?.map(col => col.key) || [];
  }

  onFileSelected(event: { file: File, fileName: string, rowIndex: number, columnKey: string, columnIndex: number }) {
    console.log('Selected file:', event.file);
    console.log('File name:', event.fileName);
    console.log('Row index:', event.rowIndex);
    console.log('Column key:', event.columnKey);
    console.log('Column index:', event.columnIndex);
  }

  nextOnClick(event: MouseEvent): void {
    console.log('Next button clicked', event);
  }

  submitGoalOnClick(event: MouseEvent): void {
    console.log('Submit button clicked', event);
  }

  onMoreMenuSelected(event: any) {
    console.log('Selected menu option:', event);
  }

  togglePanel(panel: MatExpansionPanel, event: Event) {
    event.stopPropagation();
    panel.toggle();
  }

  radioChange(event: any) {
    console.log('Radio button changed:', event);
  }

  getFields(fields: any): any[] {
    return Array.isArray(fields) ? fields : [];
  }

  private _filterEmployees(value: string): any[] {
    const filterValue = value ? value.toLowerCase() : '';
    return this.employees.filter(emp =>
      emp.name.toLowerCase().includes(filterValue) ||
      emp.code.includes(filterValue)
    );
  }

  onSearchValueChange(value: string) {
    this.searchValue = value;
    this.employeeCtrl.setValue(value);
  }

  openAutocomplete() {
    setTimeout(() => {
      this.autocompleteTrigger.openPanel();
    });
  }

  onOptionSelected(event: MatAutocompleteSelectedEvent) {
    const selected = this.employees.find(emp => emp.code === event.option.value);
    if (selected) {
      this.employeeCtrl.setValue(`${selected.name} (${selected.code})`);
    }
  }
}

interface MidReviewData {
  goalName: string;
  bscPerspective: string;
  weightage: string | number;
  target: string | number;
  trackingStatus: string;
  trackingField: string;
  achievement: string;
  attachment: {
    icon: string;
    attachIcon: string;
    fileName: string;
  };
  accordionBody: {
    midReview: boolean;
    tabName: string;
    goalDescription: string;
    successMeasure: boolean;
    successMeasureDetails: string;
    startDate: string;
    BSCPerspective: string;
    target: string | number;
    targetType: string;
    milestoneData: {
      M1description: string;
      M1Date: string;
      M1CompletedDate: string;
      M1Status: string;
      M1Radio: boolean;
      M1Feedback: string;
      M2description: string;
      M2Date: string;
      M2CompletedDate: string;
      M2Status: string;
      M2Radio: boolean;
      M2Feedback: string;
      M3description: string;
      M3Date: string;
      M3CompletedDate: string;
      M3Status: string;
      M3Radio: boolean;
      M3Feedback: string;
    };
    performanceFields: {
      key: string;
      placeholder: string;
      type?: string;
    }[];
  };

}
