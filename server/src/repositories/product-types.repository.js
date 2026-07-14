const pool = require('../config/database');

const findAll = async () => {
  const [rows] = await pool.query(`
    SELECT
      id,
      name
    FROM product_types
    ORDER BY name ASC
  `);

  return rows;
};

module.exports = {
  findAll,
};
