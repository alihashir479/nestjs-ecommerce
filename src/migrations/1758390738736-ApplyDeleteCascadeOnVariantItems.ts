import { MigrationInterface, QueryRunner } from "typeorm";

export class ApplyDeleteCascadeOnVariantItems1758390738736 implements MigrationInterface {
    name = 'ApplyDeleteCascadeOnVariantItems1758390738736'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "variant_items" DROP CONSTRAINT "FK_ddb20659c89c100e422b0098653"`);
        await queryRunner.query(`ALTER TABLE "variant_items" ADD CONSTRAINT "FK_ddb20659c89c100e422b0098653" FOREIGN KEY ("variantId") REFERENCES "variants"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "variant_items" DROP CONSTRAINT "FK_ddb20659c89c100e422b0098653"`);
        await queryRunner.query(`ALTER TABLE "variant_items" ADD CONSTRAINT "FK_ddb20659c89c100e422b0098653" FOREIGN KEY ("variantId") REFERENCES "variants"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
