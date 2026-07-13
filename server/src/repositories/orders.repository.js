const pool = require('../config/database');

const findAll = async () => {
  const [rows] = await pool.query(`
    SELECT
      id,
      title,
      description,
      created_at,
      updated_at
    FROM orders
    ORDER BY created_at DESC
  `);

  return rows;
};

module.exports = {
  findAll,
};
