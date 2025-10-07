import { MigrationInterface, QueryRunner } from "typeorm";

export class ImproveProductScehma1757758310968 implements MigrationInterface {
    name = 'ImproveProductScehma1757758310968'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "name" character varying(50) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "shortDescription"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "shortDescription" character varying(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "longDescription"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "longDescription" text`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "price"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "price" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "offerPrice"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "offerPrice" numeric(10,2)`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "slug"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "slug" character varying(50) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "slug"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "slug" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "offerPrice"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "offerPrice" integer`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "price"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "price" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "longDescription"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "longDescription" character varying`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "shortDescription"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "shortDescription" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "products" ADD "name" character varying NOT NULL`);
    }

}
