import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProductGallery1758211859727 implements MigrationInterface {
    name = 'AddProductGallery1758211859727'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "productGallery" ("id" SERIAL NOT NULL, "imagePath" character varying(150) NOT NULL, "productId" integer, CONSTRAINT "PK_bcea3ef464a6936a667a6e4a3b4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "productGallery" ADD CONSTRAINT "FK_e78fb5226cc3a3816bddb8c3922" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "productGallery" DROP CONSTRAINT "FK_e78fb5226cc3a3816bddb8c3922"`);
        await queryRunner.query(`DROP TABLE "productGallery"`);
    }

}
