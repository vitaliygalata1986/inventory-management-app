const pool = require('../config/database');

const findAll = async (typeId = null) => {
  const params = [];

  let whereClause = '';

  if (typeId !== null) {
    whereClause = 'WHERE p.product_type_id = ?';
    params.push(typeId);
  }

  const [rows] = await pool.query(
    `
      SELECT
        p.id,
        p.serial_number AS serialNumber,
        p.title,
        p.photo,
        p.specification,
        p.warranty_start AS warrantyStart,
        p.warranty_end AS warrantyEnd,
        p.created_at AS createdAt,

        pt.id AS typeId,
        pt.name AS typeName,

        pc.id AS conditionId,
        pc.name AS conditionName,

        ps.id AS statusId,
        ps.name AS statusName,

        o.id AS orderId,
        o.title AS orderTitle,

        pp.amount AS priceValue,
        pp.is_default AS priceIsDefault,

        c.id AS currencyId,
        c.code AS currencyCode,
        c.symbol AS currencySymbol

      FROM products AS p

      INNER JOIN product_types AS pt
        ON pt.id = p.product_type_id

      INNER JOIN product_conditions AS pc
        ON pc.id = p.condition_id

      INNER JOIN product_statuses AS ps
        ON ps.id = p.status_id

      INNER JOIN orders AS o
        ON o.id = p.order_id

      LEFT JOIN product_prices AS pp
        ON pp.product_id = p.id

      LEFT JOIN currencies AS c
        ON c.id = pp.currency_id

      ${whereClause}

      ORDER BY
        p.id ASC,
        pp.is_default DESC,
        c.id ASC
    `,
    params,
  );

  return rows;
};

const deleteById = async (id) => {
  const [result] = await pool.query(
    `
      DELETE FROM products
      WHERE id = ?
    `,
    [id],
  );

  return result.affectedRows;
};

module.exports = {
  findAll,
  deleteById,
};
