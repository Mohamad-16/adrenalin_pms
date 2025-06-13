import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnnualRequestComponent } from './main/annual-request/annual-request.component';
import { AnnualApprovalComponent } from './main/annual-approval/annual-approval.component';
import { MidLevelApprovalComponent } from './main/mid-level-approval/mid-level-approval.component';
import { MidLevelRequestComponent } from './main/mid-level-request/mid-level-request.component';
const routes: Routes = [
  { path: '', redirectTo: 'monthly-request', pathMatch: 'full' },
  { path: 'yearly-request', component: AnnualRequestComponent },
  { path: 'yearly-approval', component: AnnualApprovalComponent },
  { path: 'monthly-request', component: MidLevelRequestComponent },
  { path: 'monthly-approval', component: MidLevelApprovalComponent },
  { path: '**', component: AnnualRequestComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
