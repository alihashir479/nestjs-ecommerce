import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCartItem1758555743339 implements MigrationInterface {
    name = 'AddCartItem1758555743339'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "cart-items" ("id" SERIAL NOT NULL, "price" numeric(10,2) NOT NULL, "quantity" integer NOT NULL, "itemId" integer, "cartId" integer, CONSTRAINT "PK_576f08d9adc41926cde7c2785ff" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "cart-items" ADD CONSTRAINT "FK_17a709ad58469e86fb298008af6" FOREIGN KEY ("itemId") REFERENCES "variant_items"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "cart-items" ADD CONSTRAINT "FK_9600f8e29eedc98e76181d6b5bb" FOREIGN KEY ("cartId") REFERENCES "carts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cart-items" DROP CONSTRAINT "FK_9600f8e29eedc98e76181d6b5bb"`);
        await queryRunner.query(`ALTER TABLE "cart-items" DROP CONSTRAINT "FK_17a709ad58469e86fb298008af6"`);
        await queryRunner.query(`DROP TABLE "cart-items"`);
    }

}
