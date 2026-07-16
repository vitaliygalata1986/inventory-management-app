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
      ) AS totalUah,

      (
        SELECT p_preview.title
        FROM products AS p_preview
        WHERE p_preview.order_id = o.id
        ORDER BY p_preview.id ASC
        LIMIT 1
      ) AS previewProductTitle,

      (
        SELECT p_preview.serial_number
        FROM products AS p_preview
        WHERE p_preview.order_id = o.id
        ORDER BY p_preview.id ASC
        LIMIT 1
      ) AS previewProductSerialNumber,

      (
        SELECT p_preview.photo
        FROM products AS p_preview
        WHERE p_preview.order_id = o.id
        ORDER BY p_preview.id ASC
        LIMIT 1
      ) AS previewProductPhoto,

            (
        SELECT ps_preview.id
        FROM products AS p_preview
        LEFT JOIN product_statuses AS ps_preview
          ON ps_preview.id = p_preview.status_id
        WHERE p_preview.order_id = o.id
        ORDER BY p_preview.id ASC
        LIMIT 1
      ) AS previewProductStatusId,

      (
        SELECT ps_preview.name
        FROM products AS p_preview
        LEFT JOIN product_statuses AS ps_preview
          ON ps_preview.id = p_preview.status_id
        WHERE p_preview.order_id = o.id
        ORDER BY p_preview.id ASC
        LIMIT 1
      ) AS previewProductStatusName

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

const findById = async (id) => {
  const [rows] = await pool.query(
    `
      SELECT
        o.id,
        o.title,
        o.description,
        o.created_at AS createdAt,
        o.updated_at AS updatedAt,

        p.id AS productId,
        p.serial_number AS serialNumber,
        p.title AS productTitle,
        p.photo,
        p.specification,
        p.warranty_start AS warrantyStart,
        p.warranty_end AS warrantyEnd,

        pt.id AS typeId,
        pt.name AS typeName,

        pc.id AS conditionId,
        pc.name AS conditionName,

        ps.id AS statusId,
        ps.name AS statusName

      FROM orders AS o

      LEFT JOIN products AS p
        ON p.order_id = o.id

      LEFT JOIN product_types AS pt
        ON pt.id = p.product_type_id

      LEFT JOIN product_conditions AS pc
        ON pc.id = p.condition_id

      LEFT JOIN product_statuses AS ps
        ON ps.id = p.status_id

      WHERE o.id = ?

      ORDER BY p.id ASC
    `,
    [id],
  );

  return rows;
};

const deleteById = async (id) => {
  const [result] = await pool.query(
    `
      DELETE FROM orders
      WHERE id = ?
    `,
    [id],
  );

  return result.affectedRows;
};

module.exports = {
  findAll,
  findById,
  deleteById,
};
