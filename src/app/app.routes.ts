import { Routes } from '@angular/router';
import {PreviewComponent} from "./codewars/001-odd-even-list/test-component";
import {DisplayComponent} from "./codewars/002-display-voter/display-component";

export const routes: Routes = [
    { path: '001-odd-even-list', component: PreviewComponent},
    { path: '002-voter', component: DisplayComponent}
];
