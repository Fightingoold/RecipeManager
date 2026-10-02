<?php

namespace App\Controller\Api;

use App\Entity\Categories;
use App\Repository\CategoriesRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class CategoryController extends AbstractController
{
    #[Route('/api/categories', name: 'api.categories.index', methods: ['GET'])]
    public function index(CategoriesRepository $repository): Response
    {
        $categories = $repository->findAll();

        return $this->json($categories, context: [
            'groups' => ['recipe:read']
        ]);
    }

    #[Route('/api/categories', name: 'api.categories.create', methods: ['POST'])]
    public function create(
        Request $request,
        EntityManagerInterface $em
    ): Response {
        $data = $request->toArray();

        $category = new Categories();
        $category->setName($data['name']);
        $category->setSlug(
            strtolower(
                trim(
                    preg_replace(
                        '/[^a-z0-9]+/i',
                        '-',
                        iconv('UTF-8', 'ASCII//TRANSLIT', $data['name'])
                    ),
                    '-'
                )
            )
        );
        $em->persist($category);
        $em->flush();

        return $this->json($category, status: 201, context: [
            'groups' => ['recipe:read']
        ]);
    }

    #[Route('/api/categories/{id}', name: 'api.categories.update', methods: ['PUT'])]
    public function update(
        Categories $category,
        Request $request,
        EntityManagerInterface $em
    ): Response {
        $data = $request->toArray();

        $category->setName($data['name']);
        $category->setSlug(
            strtolower(
                trim(
                    preg_replace(
                        '/[^a-z0-9]+/i',
                        '-',
                        iconv('UTF-8', 'ASCII//TRANSLIT', $data['name'])
                    ),
                    '-'
                )
            )
        );
        $em->flush();

        return $this->json($category, context: [
            'groups' => ['recipe:read']
        ]);
    }

    #[Route('/api/categories/{id}', name: 'api.categories.delete', methods: ['DELETE'])]
    public function delete(
        Categories $category,
        EntityManagerInterface $em
    ): Response {
        $em->remove($category);
        $em->flush();

        return $this->json(null, status: 204);
    }
}
