import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RecipeService } from '../../services/recipe';
import { Recipe } from '../../models/recipe';

@Component({
  selector: 'app-recipe-detail',
  imports: [RouterLink],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.css',
})
export class RecipeDetail implements OnInit {
  recipe: Recipe | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    console.log('ID de la recette :', id);

    this.recipeService.getRecipe(id).subscribe({
      next: (recipe) => {
        console.log('Recette reçue :', recipe);

        this.recipe = recipe;

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Erreur lors du chargement de la recette :', error);
      },
    });
  }

  deleteRecipe(): void {
    if (this.recipe === null) {
      return;
    }

    const confirmed = confirm(`Voulez-vous vraiment supprimer "${this.recipe.title}" ?`);

    if (!confirmed) {
      return;
    }

    this.recipeService.deleteRecipe(this.recipe.id).subscribe({
      next: () => {
        console.log('Recette supprimée');
        this.router.navigate(['/recipes']);
      },
      error: (error) => {
        console.error('Erreur lors de la suppression :', error);
      },
    });
  }
}
