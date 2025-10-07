import { MigrationInterface, QueryRunner } from "typeorm";

export class AddquantitytoProduct1757759821272 implements MigrationInterface {
    name = 'AddquantitytoProduct1757759821272'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" ADD "quantity" smallint NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "quantity"`);
    }

}
