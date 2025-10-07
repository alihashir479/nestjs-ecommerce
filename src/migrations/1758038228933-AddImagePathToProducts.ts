import { MigrationInterface, QueryRunner } from "typeorm";

export class AddImagePathToProducts1758038228933 implements MigrationInterface {
    name = 'AddImagePathToProducts1758038228933'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" ADD "imagePath1" character varying(150)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "imagePath1"`);
    }

}
