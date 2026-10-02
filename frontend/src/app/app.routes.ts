import { Routes } from '@angular/router';
import { RecipeForm } from './pages/recipe-form/recipe-form';
import { RecipeDetail } from './pages/recipe-detail/recipe-detail';
import { RecipeList } from './pages/recipe-list/recipe-list';
import { CategoryList } from './pages/category-list/category-list';
import { CategoryForm } from './pages/category-form/category-form';

export const routes: Routes = [
  {
    path: 'recipes/new',
    component: RecipeForm,
  },
  {
    path: 'recipes/:id/edit',
    component: RecipeForm,
  },
  {
    path: 'recipes',
    component: RecipeList,
  },
  {
    path: 'recipes/:id',
    component: RecipeDetail,
  },
  {
    path: 'categories',
    component: CategoryList,
  },

  {
    path: 'categories/new',
    component: CategoryForm,
  },
  {
    path: 'categories/:id/edit',
    component: CategoryForm,
  },
];
