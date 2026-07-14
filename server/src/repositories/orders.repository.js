const pool = require('../config/database');

const findAll = async () => {
  const [rows] = await pool.query(`
    SELECT
      o.id,
      o.title,
      o.description,
      o.created_at AS createdAt,
      o.updated_at AS updatedAt,

      COUNT(DISTINCT p.id) AS productCount,

      COALESCE(
        SUM(
          CASE
            WHEN c.code = 'USD' THEN pp.amount
            ELSE 0
          END
        ),
        0
      ) AS totalUsd,

      COALESCE(
        SUM(
          CASE
            WHEN c.code = 'UAH' THEN pp.amount
            ELSE 0
          END
        ),
        0
      ) AS totalUah

    FROM orders AS o

    LEFT JOIN products AS p
      ON p.order_id = o.id

    LEFT JOIN product_prices AS pp
      ON pp.product_id = p.id

    LEFT JOIN currencies AS c
      ON c.id = pp.currency_id

    GROUP BY
      o.id,
      o.title,
      o.description,
      o.created_at,
      o.updated_at

    ORDER BY o.created_at DESC
  `);

  return rows;
};

module.exports = {
  findAll,
};
