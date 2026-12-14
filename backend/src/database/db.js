import pg from "pg";
import dns from "node:dns";
import dotenv from "dotenv";

dotenv.config();

const originalLookup = dns.lookup;

// Temporary workaround for Neon DNS resolution
dns.lookup = function (hostname, options, callback) {
  if (typeof options === "function") {
    callback = options;
    options = {};
  }

  if (typeof options === "number") {
    options = { family: options };
  }

  if (!hostname?.endsWith(".neon.tech")) {
    return originalLookup(hostname, options, callback);
  }

  dns.resolve4(hostname, (error, addresses) => {
    if (error) return callback(error);

    if (!addresses.length) {
      return callback(new Error("No IP address found"));
    }

    if (options?.all) {
      return callback(
        null,
        addresses.map(address => ({
          address,
          family: 4
        }))
      );
    }

    callback(null, addresses[0], 4);
  });
};

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 10000
});

export const connectDB = async () => {
  try {
    const result = await pool.query("SELECT NOW()");

    console.log("PostgreSQL connected successfully");
    console.log(result.rows[0]);
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

export default pool;