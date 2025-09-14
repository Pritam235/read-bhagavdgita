import { Routes } from '@angular/router';
import { Chapter1 } from './chapters/chapter1/chapter1';
import { Chapter2 } from './chapters/chapter2/chapter2';
import { Chapter3 } from './chapters/chapter3/chapter3';
import { Chapters } from './chapters/chapters';
import { Quotes } from './quotes/quotes';
import { About } from './about/about';
import { Chapter4 } from './chapter4/chapter4';
import { Chapter5 } from './chapter5/chapter5';
import { Chapter6 } from './chapter6/chapter6';
import { Chapter7 } from './chapter7/chapter7';
import { Chapter8 } from './chapter8/chapter8';
import { Chapter9 } from './chapter9/chapter9';
import { Chapter10 } from './chapters/chapter10/chapter10';
import { Chapter11 } from './chapters/chapter11/chapter11';
import { Chapter12 } from './chapters/chapter12/chapter12';
import { Chapter13 } from './chapters/chapter13/chapter13';
import { Chapter14 } from './chapters/chapter14/chapter14';
import { Chapter15 } from './chapters/chapter15/chapter15';
import { Chapter16 } from './chapters/chapter16/chapter16';
import { Chapter17 } from './chapters/chapter17/chapter17';
import { Chapter18 } from './chapters/chapter18/chapter18';
import { Aboutus } from './aboutus/aboutus';
import { GitaAi } from './gita-ai/gita-ai';
import { Privacy } from './privacy/privacy';
import { Terms } from './terms/terms';
import { Conatctus } from './conatctus/conatctus';




export const routes: Routes = [
    {
        path:'', component: Chapters
    },
     {
        path:'chapter1', component: Chapter1
    },
     {
        path:'chapter2', component: Chapter2
    },
     {
        path:'chapter3', component: Chapter3
    },
     {
        path:'chapter4', component: Chapter4
    },
     {
        path:'chapter5', component: Chapter5
    },
     {
        path:'chapter6', component: Chapter6
    },
     {
        path:'chapter7', component: Chapter7
    },
     {
        path:'chapter8', component: Chapter8
    },
     {
        path:'chapter9', component: Chapter9
    },
     {
        path:'chapter10', component: Chapter10
    },
     {
        path:'chapter11', component: Chapter11
    },
     {
        path:'chapter12', component: Chapter12
    },
     {
        path:'chapter13', component: Chapter13
    },
     {
        path:'chapter14', component: Chapter14
    },
     {
        path:'chapter15', component: Chapter15
    },
     {
        path:'chapter16', component: Chapter16
    },
     {
        path:'chapter17', component: Chapter17
    },
     {
        path:'chapter18', component: Chapter18
    },
    {
        path:'Aboutus', component: Aboutus
    },
   



    {
        path:'quotes', component: Quotes
    },

    {
        path:'about', component: About
    }, 
    {
        path:'GitaAi', component:GitaAi
    },
    {
        path:'privacy', component:Privacy
    },
    {
        path:'terms', component:Terms
    },
    {
        path:'contactus', component: Conatctus
    },
  

   
];
