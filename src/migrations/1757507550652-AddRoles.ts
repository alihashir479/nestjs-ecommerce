import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRoles1757507550652 implements MigrationInterface {
    name = 'AddRoles1757507550652'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "roles" ("name" character varying NOT NULL, "description" character varying NOT NULL, CONSTRAINT "PK_648e3f5447f725579d7d4ffdfb7" PRIMARY KEY ("name"))`);
        await queryRunner.query(`ALTER TABLE "users " ADD "roleName" character varying`);
        await queryRunner.query(`ALTER TABLE "users " ADD CONSTRAINT "FK_e6ea5e237999d5bc4669f71d93c" FOREIGN KEY ("roleName") REFERENCES "roles"("name") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users " DROP CONSTRAINT "FK_e6ea5e237999d5bc4669f71d93c"`);
        await queryRunner.query(`ALTER TABLE "users " DROP COLUMN "roleName"`);
        await queryRunner.query(`DROP TABLE "roles"`);
    }

}
