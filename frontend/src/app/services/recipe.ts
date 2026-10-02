import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Recipe, Category } from '../models/recipe';

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  private apiUrl = 'http://localhost:8000/api/recipes';

  constructor(private http: HttpClient) {}

  getRecipes(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(this.apiUrl);
  }

  getRecipe(id: number): Observable<Recipe> {
    return this.http.get<Recipe>(`${this.apiUrl}/${id}`);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>('http://localhost:8000/api/categories');
  }

  createRecipe(recipe: { title: string; content: string; duration: number; categories: number[] }) {
    return this.http.post<Recipe>(this.apiUrl, recipe);
  }

  updateRecipe(
    id: number,
    recipe: {
      title: string;
      content: string;
      duration: number;
      categories: number[];
    },
  ) {
    return this.http.put<Recipe>(`${this.apiUrl}/${id}`, recipe);
  }

  deleteRecipe(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
