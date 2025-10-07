import { MigrationInterface, QueryRunner } from "typeorm";

export class AddShippingRules1758905659955 implements MigrationInterface {
    name = 'AddShippingRules1758905659955'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."shipping-rules_type_enum" AS ENUM('urgent', 'fast', 'normal')`);
        await queryRunner.query(`CREATE TABLE "shipping-rules" ("id" SERIAL NOT NULL, "type" "public"."shipping-rules_type_enum" NOT NULL, "cost" numeric(3,2) NOT NULL, "estimatedDay" integer NOT NULL, "status" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_7991d5c71bdf14dc49f2e6a2143" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "shipping-rules"`);
        await queryRunner.query(`DROP TYPE "public"."shipping-rules_type_enum"`);
    }

}
