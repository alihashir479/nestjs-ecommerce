import { MigrationInterface, QueryRunner } from "typeorm";

export class AddShippingAddress1758818313592 implements MigrationInterface {
    name = 'AddShippingAddress1758818313592'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "shipping-addresses" ("id" SERIAL NOT NULL, "address" text NOT NULL, "phone" character varying(12) NOT NULL, "userId" integer, CONSTRAINT "PK_047cf6154bcb3194eb905a4acac" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "shipping-addresses" ADD CONSTRAINT "FK_29272c488e6e77e88cd6e4d834a" FOREIGN KEY ("userId") REFERENCES "users "("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "shipping-addresses" DROP CONSTRAINT "FK_29272c488e6e77e88cd6e4d834a"`);
        await queryRunner.query(`DROP TABLE "shipping-addresses"`);
    }

}
