<?php

namespace App\Controller\Api;

use App\Entity\Recipe;
use App\Repository\CategoriesRepository;
use App\Repository\RecipeRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\String\Slugger\AsciiSlugger;
use Symfony\Component\Validator\Validator\ValidatorInterface;

class RecipeController extends AbstractController
{
    #[Route('/api/recipes', name: 'api.recipes.index', methods: ['GET'])]
    public function index(RecipeRepository $repository): Response
    {
        $recipes = $repository->findAll();

        return $this->json($recipes, context: [
            'groups' => ['recipe:read']
        ]);
    }

    #[Route('/api/recipes/{id}', name: 'api.recipes.show', methods: ['GET'])]
    public function show(Recipe $recipe): Response
    {
        return $this->json($recipe, context: [
            'groups' => ['recipe:read']
        ]);
    }

    #[Route('/api/recipes', name: 'api.recipes.create', methods: ['POST'])]
    public function create(
        Request $request,
        EntityManagerInterface $em,
        CategoriesRepository $categoriesRepository,
        ValidatorInterface $validator
    ): Response {
        $data = $request->toArray();

        $recipe = new Recipe();

        $recipe->setTitle($data['title']);

        if (empty($data['slug'])) {
            $slugger = new AsciiSlugger();
            $recipe->setSlug(strtolower($slugger->slug($data['title'])));
        } else {
            $recipe->setSlug($data['slug']);
        }

        $recipe->setContent($data['content']);
        $recipe->setDuration($data['duration']);

        foreach ($data['categories'] as $categoryId) {
            $category = $categoriesRepository->find($categoryId);

            if (!$category) {
                return $this->json([
                    'error' => 'Catégorie introuvable'
                ], 404);
            }

            $recipe->addCategory($category);
            $errors = $validator->validate($recipe);

            if (count($errors) > 0) {
                $validationErrors = [];

                foreach ($errors as $error) {
                    $validationErrors[] = [
                        'field' => $error->getPropertyPath(),
                        'message' => $error->getMessage(),
                    ];
                }

                return $this->json([
                    'errors' => $validationErrors
                ], 422);
            }
        }

        $now = new \DateTimeImmutable();

        $recipe->setCreatedAt($now);
        $recipe->setUpdatedAt($now);
        $em->persist($recipe);
        $em->flush();

        return $this->json($recipe, context: [
            'groups' => ['recipe:read']
        ], status: 201);
    }

    #[Route('/api/recipes/{id}', name: 'api.recipes.update', methods: ['PUT'])]
    public function update(
        Recipe $recipe,
        Request $request,
        EntityManagerInterface $em,
        CategoriesRepository $categoriesRepository,
        ValidatorInterface $validator
    ): Response {
        $data = $request->toArray();

        $recipe->setTitle($data['title']);

        if (empty($data['slug'])) {
            $slugger = new AsciiSlugger();
            $recipe->setSlug(strtolower($slugger->slug($data['title'])));
        } else {
            $recipe->setSlug($data['slug']);
        }

        $recipe->setContent($data['content']);
        $recipe->setDuration($data['duration']);

        $recipe->getCategories()->clear();

        foreach ($data['categories'] as $categoryId) {
            $category = $categoriesRepository->find($categoryId);

            if (!$category) {
                return $this->json([
                    'error' => 'Catégorie introuvable'
                ], 404);
            }

            $recipe->addCategory($category);
        }

        $recipe->setUpdatedAt(new \DateTimeImmutable());

        $errors = $validator->validate($recipe);

        if (count($errors) > 0) {
            $validationErrors = [];

            foreach ($errors as $error) {
                $validationErrors[] = [
                    'field' => $error->getPropertyPath(),
                    'message' => $error->getMessage(),
                ];
            }

            return $this->json([
                'errors' => $validationErrors
            ], 422);
        }

        $em->flush();

        return $this->json($recipe, context: [
            'groups' => ['recipe:read']
        ]);
    }

    #[Route('/api/recipes/{id}', name: 'api.recipes.delete', methods: ['DELETE'])]
    public function delete(
        Recipe $recipe,
        EntityManagerInterface $em
    ): Response {
        $em->remove($recipe);
        $em->flush();

        return $this->json(null, status: 204);
    }
}
