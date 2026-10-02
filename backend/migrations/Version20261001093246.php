<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261001093246 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE recipe_categories (recipe_id INT NOT NULL, categories_id INT NOT NULL, PRIMARY KEY (recipe_id, categories_id))');
        $this->addSql('CREATE INDEX IDX_738DC00B59D8A214 ON recipe_categories (recipe_id)');
        $this->addSql('CREATE INDEX IDX_738DC00BA21214B7 ON recipe_categories (categories_id)');
        $this->addSql('ALTER TABLE recipe_categories ADD CONSTRAINT FK_738DC00B59D8A214 FOREIGN KEY (recipe_id) REFERENCES recipe (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE recipe_categories ADD CONSTRAINT FK_738DC00BA21214B7 FOREIGN KEY (categories_id) REFERENCES categories (id) ON DELETE CASCADE');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE SCHEMA db_accessadmin');
        $this->addSql('CREATE SCHEMA db_backupoperator');
        $this->addSql('CREATE SCHEMA db_datareader');
        $this->addSql('CREATE SCHEMA db_datawriter');
        $this->addSql('CREATE SCHEMA db_ddladmin');
        $this->addSql('CREATE SCHEMA db_denydatareader');
        $this->addSql('CREATE SCHEMA db_denydatawriter');
        $this->addSql('CREATE SCHEMA db_owner');
        $this->addSql('CREATE SCHEMA db_securityadmin');
        $this->addSql('ALTER TABLE recipe_categories DROP CONSTRAINT FK_738DC00B59D8A214');
        $this->addSql('ALTER TABLE recipe_categories DROP CONSTRAINT FK_738DC00BA21214B7');
        $this->addSql('DROP TABLE recipe_categories');
    }
}
