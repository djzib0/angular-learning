import { Routes } from '@angular/router';
import { Admin } from './components/admin/admin';
import { ControlFlow } from './components/control-flow/control-flow';
import { DataBinding } from './components/data-binding/data-binding';
import { SignalExample } from './components/signal-example/signal-example';
import { Summary } from './components/summary/summary';
import { AttDirective } from './components/att-directive/att-directive';
import { GetApi } from './components/get-api/get-api';
import { User } from './components/user/user';
import { NotFound } from './components/not-found/not-found';
import { DynamicCssClass } from './components/dynamic-css-class/dynamic-css-class';
import { UserMaster } from './components/user-master/user-master';
import { ReactiveForm } from './components/reactive-form/reactive-form';
import { BatchMaster } from './components/batch-master/batch-master';
import { TestForm } from './components/test-form/test-form';
import { SurveysList } from './survey/components/surveys-list/surveys-list';
import { CollegeUsersList } from './college/components/college-users-list/college-users-list';
import { EmployeeList } from './employee/components/employee-list/employee-list';
import { EmployeeDetails } from './employee/components/employee-details/employee-details';
import { EmployeeSection } from './employee/components/employee-section/employee-section';
import { EmployeeForm } from './employee/components/employee-form/employee-form';

export const routes: Routes = [
    {
        path:'',
        redirectTo: 'data-binding',
        pathMatch: 'full'
    },
    {
        path:'admin',
        component: Admin
    },
    {
        path:'control-flow-statement',
        component: ControlFlow,
    },
    {
        path:'data-binding',
        component: DataBinding,
    },
    {
        path:'signal',
        component: SignalExample,
        children: [
            {
                path: "summary",
                component: Summary
            },
            {
                path: "admin",
                component: Admin
            }
        ]
    },
    {
        path: 'directives',
        component: AttDirective
    },
    {
        path: 'get-api',
        component: GetApi
    },
    {
        path: 'users',
        component: User
    },
    {
        path: 'dynamic-css-class',
        component: DynamicCssClass
    },
    {
        path: 'userMasters',
        component: UserMaster
    },
    {
        path: 'reactive-form',
        component: ReactiveForm
    },
    {
        path: 'batch-master',
        component: BatchMaster
    },
    {
        path: 'test-form',
        component: TestForm
    },
    {
        path: 'employee-app',
        component: EmployeeSection,
        children: [
            {
                path: 'employees',
                component: EmployeeList
            },
            {
                path: 'employees/new',
                component: EmployeeForm
            },
            {
                path: 'employees/:id',
                component: EmployeeDetails
            },
        ]
    },
    {
        path: 'survey',
        component: SurveysList
    },
    {
        path: 'college',
        component: CollegeUsersList
    },

    // {
    //     path: 'employee-details/:id',
    //     component: EmployeesDetails
    // },
    {
        path: '**',
        component: NotFound
    },
];
