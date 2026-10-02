import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

import { CategoryService } from '../../services/category';

@Component({
  selector: 'app-category-form',
  imports: [FormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css',
})
export class CategoryForm implements OnInit {
  name = '';

  categoryId: number | null = null;

  constructor(
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.categoryId = Number(id);
      this.loadCategory();
    }
  }

  loadCategory(): void {
    if (this.categoryId === null) {
      return;
    }

    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        const category = categories.find((category) => category.id === this.categoryId);

        if (!category) {
          return;
        }

        this.name = category.name;

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Erreur lors du chargement de la catégorie :', error);
      },
    });
  }

  saveCategory(): void {
    const category = {
      name: this.name,
    };

    if (this.categoryId === null) {
      this.categoryService.createCategory(category).subscribe({
        next: () => {
          this.router.navigate(['/categories']);
        },
        error: (error) => {
          console.error('Erreur lors de la création de la catégorie :', error);
        },
      });
    } else {
      this.categoryService.updateCategory(this.categoryId, category).subscribe({
        next: () => {
          this.router.navigate(['/categories']);
        },
        error: (error) => {
          console.error('Erreur lors de la modification de la catégorie :', error);
        },
      });
    }
  }
}
