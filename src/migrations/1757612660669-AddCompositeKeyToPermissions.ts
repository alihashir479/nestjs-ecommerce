import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCompositeKeyToPermissions1757612660669 implements MigrationInterface {
    name = 'AddCompositeKeyToPermissions1757612660669'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "PK_920331560282b8bd21bb02290df"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP COLUMN "id"`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "PK_252a396a3bb955fe946f963d57f" PRIMARY KEY ("roleName", "endpointId")`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "FK_53f68070ee08c76782391bda3c5"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "FK_4cf0f637dcc1354be8b3b51f688"`);
        await queryRunner.query(`ALTER TABLE "permissions" ALTER COLUMN "roleName" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" ALTER COLUMN "endpointId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "FK_53f68070ee08c76782391bda3c5" FOREIGN KEY ("roleName") REFERENCES "roles"("name") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "FK_4cf0f637dcc1354be8b3b51f688" FOREIGN KEY ("endpointId") REFERENCES "endpoints"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "FK_4cf0f637dcc1354be8b3b51f688"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "FK_53f68070ee08c76782391bda3c5"`);
        await queryRunner.query(`ALTER TABLE "permissions" ALTER COLUMN "endpointId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" ALTER COLUMN "roleName" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "FK_4cf0f637dcc1354be8b3b51f688" FOREIGN KEY ("endpointId") REFERENCES "endpoints"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "FK_53f68070ee08c76782391bda3c5" FOREIGN KEY ("roleName") REFERENCES "roles"("name") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "PK_252a396a3bb955fe946f963d57f"`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD "id" SERIAL NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "PK_920331560282b8bd21bb02290df" PRIMARY KEY ("id")`);
    }

}
