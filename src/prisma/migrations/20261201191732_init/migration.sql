-- CreateTable
CREATE TABLE "tb_orders" (
    "order_id" TEXT NOT NULL,
    "order_amount" DECIMAL(12,2) NOT NULL,
    "order_productId" TEXT NOT NULL,
    "order_quantity" INTEGER NOT NULL,
    "order_address" VARCHAR(255) NOT NULL,

    CONSTRAINT "tb_orders_pkey" PRIMARY KEY ("order_id")
);
