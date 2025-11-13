-- CreateEnum
CREATE TYPE "EmployeeStatus" AS ENUM ('0', '1', '2');

-- CreateEnum
CREATE TYPE "EmployeeStatusASN" AS ENUM ('1', '2', '3');

-- CreateEnum
CREATE TYPE "StatusData" AS ENUM ('1', '0');

-- CreateTable
CREATE TABLE "ms_employee" (
    "id" TEXT NOT NULL,
    "fullname" TEXT,
    "nip" TEXT NOT NULL,
    "status" "EmployeeStatus" NOT NULL DEFAULT '1',
    "status_asn" "EmployeeStatusASN" NOT NULL DEFAULT '1',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "created_by" TEXT,
    "updated_by" TEXT,

    CONSTRAINT "ms_employee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sys_menu" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT,
    "component_path" TEXT,
    "menu_type" INTEGER,
    "menu_sort" INTEGER,
    "description" TEXT,
    "parent_id" TEXT,
    "menu_icon" TEXT,
    "menu_active" TEXT,
    "menu_hover" TEXT,
    "menu_color" TEXT,
    "status" "StatusData" NOT NULL DEFAULT '1',
    "created_by" TEXT,
    "updated_by" TEXT,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sys_menu_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sys_permission" (
    "id" TEXT NOT NULL,
    "role_id" TEXT NOT NULL,
    "menu_id" TEXT NOT NULL,
    "can_read" "StatusData" NOT NULL DEFAULT '1',
    "can_create" "StatusData" NOT NULL DEFAULT '1',
    "can_update" "StatusData" NOT NULL DEFAULT '1',
    "can_delete" "StatusData" NOT NULL DEFAULT '1',
    "can_approve" "StatusData" NOT NULL DEFAULT '1',
    "can_print" "StatusData" NOT NULL DEFAULT '1',
    "resource_key" TEXT,

    CONSTRAINT "sys_permission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sys_role" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" "StatusData" NOT NULL DEFAULT '1',
    "created_by" TEXT,
    "updated_by" TEXT,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sys_role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sys_user" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "ip_address" TEXT,
    "is_online" BOOLEAN NOT NULL DEFAULT false,
    "last_online" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "StatusData" NOT NULL DEFAULT '1',

    CONSTRAINT "sys_user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_role" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "role_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_role_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ms_employee_nip_key" ON "ms_employee"("nip");

-- CreateIndex
CREATE INDEX "ms_employee_status_asn_idx" ON "ms_employee"("status_asn");

-- CreateIndex
CREATE INDEX "ms_employee_status_idx" ON "ms_employee"("status");

-- CreateIndex
CREATE INDEX "sys_menu_parent_id_idx" ON "sys_menu"("parent_id");

-- CreateIndex
CREATE INDEX "sys_menu_status_idx" ON "sys_menu"("status");

-- CreateIndex
CREATE INDEX "sys_menu_url_idx" ON "sys_menu"("url");

-- CreateIndex
CREATE INDEX "sys_permission_menu_id_idx" ON "sys_permission"("menu_id");

-- CreateIndex
CREATE INDEX "sys_permission_role_id_idx" ON "sys_permission"("role_id");

-- CreateIndex
CREATE UNIQUE INDEX "sys_permission_role_id_menu_id_key" ON "sys_permission"("role_id", "menu_id");

-- CreateIndex
CREATE UNIQUE INDEX "sys_role_name_key" ON "sys_role"("name");

-- CreateIndex
CREATE INDEX "sys_role_status_idx" ON "sys_role"("status");

-- CreateIndex
CREATE UNIQUE INDEX "sys_user_username_key" ON "sys_user"("username");

-- CreateIndex
CREATE INDEX "sys_user_is_online_idx" ON "sys_user"("is_online");

-- CreateIndex
CREATE INDEX "sys_user_status_idx" ON "sys_user"("status");

-- CreateIndex
CREATE INDEX "sys_user_username_idx" ON "sys_user"("username");

-- CreateIndex
CREATE INDEX "user_role_role_id_idx" ON "user_role"("role_id");

-- CreateIndex
CREATE INDEX "user_role_user_id_idx" ON "user_role"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_role_user_id_role_id_key" ON "user_role"("user_id", "role_id");

-- AddForeignKey
ALTER TABLE "sys_menu" ADD CONSTRAINT "sys_menu_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "sys_menu"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sys_permission" ADD CONSTRAINT "sys_permission_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "sys_menu"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sys_permission" ADD CONSTRAINT "sys_permission_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "sys_role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sys_user" ADD CONSTRAINT "sys_user_username_fkey" FOREIGN KEY ("username") REFERENCES "ms_employee"("nip") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_role" ADD CONSTRAINT "user_role_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "sys_role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_role" ADD CONSTRAINT "user_role_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "sys_user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
