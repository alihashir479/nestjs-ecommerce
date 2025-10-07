import { MigrationInterface, QueryRunner } from "typeorm";

export class AddIsActiveToRole1757522010679 implements MigrationInterface {
    name = 'AddIsActiveToRole1757522010679'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "roles" ADD "isActive" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "roles" DROP COLUMN "isActive"`);
    }

}
