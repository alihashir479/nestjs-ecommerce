import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPriceToVariantItems1758391274180 implements MigrationInterface {
    name = 'AddPriceToVariantItems1758391274180'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "variant_items" ADD "price" numeric(10,2) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "variant_items" DROP COLUMN "price"`);
    }

}
