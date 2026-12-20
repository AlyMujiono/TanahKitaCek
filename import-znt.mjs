import mysql from "mysql2/promise";
import { readFile } from "node:fs/promises";

const DB = {
  host: "127.0.0.1",
  port: 3306,
  user: "root",
  password: "", // Isi jika MySQL/MariaDB kamu memakai password
  database: "tanahkita_db",
};

const GEOJSON_PATH = "./data/purbalingga-znt-2026.geojson";

function numberOrNull(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

async function main() {
  let connection;
  let transactionStarted = false;

  try {
    console.log("Membaca file GeoJSON...");

    const raw = await readFile(GEOJSON_PATH, "utf8");
    const geojson = JSON.parse(raw);

    if (!Array.isArray(geojson.features)) {
      throw new Error("GeoJSON tidak memiliki array features.");
    }

    const features = geojson.features;

    console.log(`Total zona ditemukan: ${features.length}`);

    connection = await mysql.createConnection(DB);

    console.log("Koneksi database berhasil.");

    const [existing] = await connection.execute(
      "SELECT COUNT(*) AS total FROM znt_zones",
    );

    if (Number(existing[0].total) > 0) {
      throw new Error(
        "Tabel znt_zones tidak kosong. Import dibatalkan agar tidak terjadi duplikasi.",
      );
    }

    await connection.beginTransaction();
    transactionStarted = true;

    const sql = `
      INSERT INTO znt_zones (
        province,
        district,
        valuation_year,
        zone_number,
        usage_type,
        price_text,
        area_m2,
        properties,
        geom
      )
      VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?, 
        ST_GeomFromText(
          ST_AsText(ST_GeomFromGeoJSON(?, 2)),
          4326
        )
      )
    `;

    let imported = 0;

    for (const feature of features) {
      const p = feature.properties || {};
      const geometry = feature.geometry;

      if (!geometry) {
        throw new Error(`Geometri zona ${imported + 1} kosong.`);
      }

      if (!["Polygon", "MultiPolygon"].includes(geometry.type)) {
        throw new Error(`Geometri tidak didukung: ${geometry.type}`);
      }

      const values = [
        p.WADMPR ?? null,
        p.WADMKK ?? null,
        numberOrNull(p.THNNILAI),
        numberOrNull(p.NOZN),
        p.PENGGUNAAN ?? null,
        p.NILBULAT == null ? null : String(p.NILBULAT),
        numberOrNull(p.Luas_M2),
        JSON.stringify(p),
        JSON.stringify(geometry),
      ];

      await connection.execute(sql, values);

      imported++;

      if (imported % 50 === 0 || imported === features.length) {
        console.log(`Progress: ${imported}/${features.length}`);
      }
    }

    await connection.commit();
    transactionStarted = false;

    const [result] = await connection.execute(
      "SELECT COUNT(*) AS total FROM znt_zones",
    );

    console.log("\n================================");
    console.log("IMPORT BERHASIL");
    console.log("Total GeoJSON:", features.length);
    console.log("Total database:", result[0].total);
    console.log("================================");
  } catch (error) {
    if (connection && transactionStarted) {
      await connection.rollback();
    }

    console.error("\nIMPORT GAGAL:", error.message);
    process.exitCode = 1;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

main();
