import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

import { RecipeService } from '../../services/recipe';
import { Category } from '../../models/recipe';

@Component({
  selector: 'app-recipe-form',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  templateUrl: './recipe-form.html',
  styleUrl: './recipe-form.css',
})
export class RecipeForm implements OnInit {
  title = '';
  content = '';
  duration = 0;

  selectedCategories: number[] = [];
  categories: Category[] = [];

  recipeId: number | null = null;

  constructor(
    private recipeService: RecipeService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.recipeService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;

        console.log('Catégories reçues :', categories);
      },
      error: (error) => {
        console.error('Erreur lors du chargement des catégories :', error);
      },
    });

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.recipeId = Number(id);

      console.log('Mode édition, recette :', this.recipeId);

      this.loadRecipe();
    } else {
      console.log('Mode création');
    }
  }

  loadRecipe(): void {
    if (this.recipeId === null) {
      return;
    }

    this.recipeService.getRecipe(this.recipeId).subscribe({
      next: (recipe) => {
        this.title = recipe.title;
        this.content = recipe.content;
        this.duration = recipe.duration;

        this.selectedCategories = recipe.categories.map((category) => category.id);

        console.log('Recette chargée :', recipe);
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Erreur lors du chargement de la recette :', error);
      },
    });
  }

  createRecipe(): void {
    console.log('SUBMIT DÉTECTÉ');

    const recipe = {
      title: this.title,
      content: this.content,
      duration: this.duration,
      categories: this.selectedCategories,
    };

    console.log('Données envoyées :', recipe);

    if (this.recipeId === null) {
      // MODE CRÉATION
      this.recipeService.createRecipe(recipe).subscribe({
        next: (recipe) => {
          console.log('Recette créée :', recipe);
          this.router.navigate(['/recipes']);
        },

        error: (error) => {
          console.error('Erreur lors de la création :', error);
        },
      });
    } else {
      // MODE MODIFICATION
      this.recipeService.updateRecipe(this.recipeId, recipe).subscribe({
        next: (recipe) => {
          console.log('Recette modifiée :', recipe);
          this.router.navigate(['/recipes']);
        },

        error: (error) => {
          console.error('Erreur lors de la modification :', error);
        },
      });
    }
  }
}
