using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Persistence.Migrations
{
    /// <inheritdoc />
    public partial class addComplex : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<Guid>(
                name: "ComplexId",
                table: "Products",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Complexs",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Image = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ImageList = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    City = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Complexs", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Products_ComplexId",
                table: "Products",
                column: "ComplexId");

            migrationBuilder.AddForeignKey(
                name: "FK_Products_Complexs_ComplexId",
                table: "Products",
                column: "ComplexId",
                principalTable: "Complexs",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Products_Complexs_ComplexId",
                table: "Products");

            migrationBuilder.DropTable(
                name: "Complexs");

            migrationBuilder.DropIndex(
                name: "IX_Products_ComplexId",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "ComplexId",
                table: "Products");
        }
    }
}
