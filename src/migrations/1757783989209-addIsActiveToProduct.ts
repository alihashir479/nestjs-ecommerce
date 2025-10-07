import { MigrationInterface, QueryRunner } from "typeorm";

export class AddIsActiveToProduct1757783989209 implements MigrationInterface {
    name = 'AddIsActiveToProduct1757783989209'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" ADD "isActive" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "isActive"`);
    }

}
