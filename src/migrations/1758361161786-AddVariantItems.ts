import { MigrationInterface, QueryRunner } from "typeorm";

export class AddVariantItems1758361161786 implements MigrationInterface {
    name = 'AddVariantItems1758361161786'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "variant_items" ("id" SERIAL NOT NULL, "value" character varying(20) NOT NULL, "variantId" integer, CONSTRAINT "PK_9da8e12c88280439dd6d8c4b51b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "variant_items" ADD CONSTRAINT "FK_ddb20659c89c100e422b0098653" FOREIGN KEY ("variantId") REFERENCES "variants"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "variant_items" DROP CONSTRAINT "FK_ddb20659c89c100e422b0098653"`);
        await queryRunner.query(`DROP TABLE "variant_items"`);
    }

}
