import { MigrationInterface, QueryRunner } from "typeorm";

export class AddIsActiveToCategory1757698248804 implements MigrationInterface {
    name = 'AddIsActiveToCategory1757698248804'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "categories" ADD "isActive" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "categories" DROP COLUMN "isActive"`);
    }

}
