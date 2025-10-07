import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPermissionsTable1757611600033 implements MigrationInterface {
    name = 'AddPermissionsTable1757611600033'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "permissions" ("id" SERIAL NOT NULL, "isAllow" boolean NOT NULL, "roleName" character varying, "endpointId" integer, CONSTRAINT "PK_920331560282b8bd21bb02290df" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "FK_53f68070ee08c76782391bda3c5" FOREIGN KEY ("roleName") REFERENCES "roles"("name") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "FK_4cf0f637dcc1354be8b3b51f688" FOREIGN KEY ("endpointId") REFERENCES "endpoints"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "FK_4cf0f637dcc1354be8b3b51f688"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "FK_53f68070ee08c76782391bda3c5"`);
        await queryRunner.query(`DROP TABLE "permissions"`);
    }

}
