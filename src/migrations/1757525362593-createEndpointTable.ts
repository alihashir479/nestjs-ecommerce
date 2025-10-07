import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEndpointTable1757525362593 implements MigrationInterface {
    name = 'CreateEndpointTable1757525362593'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."endpoints_method_enum" AS ENUM('POST', 'GET', 'PATCH', 'DELETE')`);
        await queryRunner.query(`CREATE TABLE "endpoints" ("id" SERIAL NOT NULL, "url" character varying NOT NULL, "method" "public"."endpoints_method_enum" NOT NULL, CONSTRAINT "PK_70835610dfa54ad5d990e02f70a" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "endpoints"`);
        await queryRunner.query(`DROP TYPE "public"."endpoints_method_enum"`);
    }

}
