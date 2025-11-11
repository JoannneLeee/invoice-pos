const Pool = require("pg").Pool;
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "pos",
  password: "root123",
  port: 5432,
});
const ResponseClass = require("./model/response");

const createProduct = (request, response) => {
  const { name, picture, stock, price } = request.body;
  if (!name || !picture || !stock || !price) {
    response.status(400).send("Fill in all the fields!");
    return;
  }
  pool.query(
    "INSERT INTO product (name, picture, stock, price) VALUES ($1, $2, $3, $4)",
    [name, picture, stock, price],
    (error, results) => {
      if (error) {
        return response.status(500).json({ error: error.message });
      }
      response.status(201).send("Product added", results);
    }
  );
};

const getProduct = (request, response) => {
  var responseReturn = new ResponseClass();
  const offset = request.query.offset;
  const search = request.query.search;
  getLazyLoadedProducts(offset, search).then((item) => {
    responseReturn.status = true;
    responseReturn.code = 200;
    responseReturn.message = "Success";
    responseReturn.data = response.json(item.rows);
  });
};

const getLazyLoadedProducts = async (offset, search) => {
  if (!offset) {
    offset = 0;
  }
  const response = await new Promise((resolve, reject) => {
    try {
      const queryData = search
        ? `SELECT * FROM product WHERE name ILIKE '%${search}%' ORDER BY name ASC LIMIT 10 OFFSET ${offset}`
        : `SELECT * FROM product ORDER BY name ASC LIMIT 10 OFFSET ${offset}`;
      const data = pool.query(queryData);
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
  return response;
};

const createInvoice = (request, response) => {
  const { invoice_no, date, customer, salesperson, payment_type, notes } =
    request.body;
  if (!invoice_no || !date || !customer || !salesperson || !payment_type) {
    response.status(400).send("Fill in all the fields!");
    return;
  }
  pool.query(
    "INSERT INTO invoice (invoice_no, date, customer, salesperson, payment_type, notes) VALUES ($1, $2, $3, $4, $5, $6)",
    [invoice_no, date, customer, salesperson, payment_type, notes],
    (error, results) => {
      if (error) {
        return response.status(500).json({ error: error.message });
      }
      response.status(201).send("Invoice added", results);
    }
  );
};

const createProductsSold = (request, response) => {
  const io = request.app.get("io");
  const { invoice_no, item, quantity } = request.body;

  pool.query(
    "SELECT * FROM invoice WHERE invoice_no = $1",
    [invoice_no],
    (invoiceError, invoiceResult) => {
      if (invoiceError) {
        return response.status(500).json({ error: invoiceError.message });
      }

      if (invoiceResult.rowCount === 0) {
        return response.status(404).json({ error: "Invoice not found" });
      }

      pool.query(
        "SELECT * FROM product WHERE name = $1",
        [item],
        (productError, productResult) => {
          if (productError) {
            return response.status(500).json({ error: productError.message });
          }

          if (productResult.rowCount === 0) {
            return response.status(404).json({ error: "Product not found" });
          }

          pool.query(
            "INSERT INTO product_sold (invoice_no, item, quantity) VALUES ($1, $2, $3)",
            [invoice_no, item, quantity],
            (insertError) => {
              if (insertError) {
                return response
                  .status(500)
                  .json({ error: insertError.message });
              }

              io?.emit("graph:changed", { at: Date.now() });

              return response
                .status(201)
                .json({ message: "Product sold added" });
            }
          );
        }
      );
    }
  );
};

const getInvoice = (request, response) => {
  var responseReturn = new ResponseClass();
  const offset = request.query.offset;

  getLazyLoadedInvoice(offset).then(({ rows, count }) => {
    responseReturn.status = true;
    responseReturn.code = 200;
    responseReturn.message = "Success";
    responseReturn.count = count;
    responseReturn.data = rows.map((row) => {
      return {
        invoice_no: row.invoice_no,
        date: row.date,
        salesperson: row.salesperson,
        payment_type: row.payment_type,
        notes: row.notes,
        customer: row.customer,
        item: {
          name: row.name,
          picture: row.picture,
          price: row.price,
          quantity: row.quantity,
          total: row.price * row.quantity,
        },
      };
    });

    return response.status(200).json(responseReturn);
  });
};

const getLazyLoadedInvoice = async (offset) => {
  if (!offset) offset = 0;
  const dataQuery = `
    SELECT *
    FROM invoice
    INNER JOIN product_sold ON product_sold.invoice_no = invoice.invoice_no
    JOIN product ON product_sold.item = product.name
    ORDER BY invoice.invoice_no ASC
    LIMIT 10 OFFSET $1
  `;
  const countQuery = `
    SELECT COUNT(*) AS total
    FROM invoice
    INNER JOIN product_sold ON product_sold.invoice_no = invoice.invoice_no
    JOIN product ON product_sold.item = product.name
  `;
  const rowsResult = await pool.query(dataQuery, [offset]);
  const countResult = await pool.query(countQuery);

  return {
    rows: rowsResult.rows,
    count: Number(countResult.rows[0].total),
  };
};

const getGraph = (request, response) => {
  var responseReturn = new ResponseClass();
  const period = request.query.period || "daily";
  let query = "";
  switch (period) {
    case "daily":
      query = `SELECT CAST(t.date AS DATE) AS date, SUM(CAST(t.price AS NUMERIC) * CAST(t.quantity AS NUMERIC)) AS total_revenue
                FROM (
                    SELECT *
                    FROM invoice
                    INNER JOIN product_sold ON product_sold.invoice_no = invoice.invoice_no
                    JOIN product ON product_sold.item = product.name
                ) t
                WHERE CAST(t.date AS DATE) > current_date - interval '31' day
                GROUP BY 1
                ORDER BY 1;`;
      break;
    case "weekly":
      query = `SELECT  CAST(t.date AS DATE) AS date, SUM(CAST(t.price AS NUMERIC) * CAST(t.quantity AS NUMERIC)) AS total_revenue
                    FROM (
                        SELECT *
                        FROM invoice
                        INNER JOIN product_sold ON product_sold.invoice_no = invoice.invoice_no
                        JOIN product ON product_sold.item = product.name
                    ) t
                    WHERE CAST(t.date AS DATE) > current_date - interval '12 weeks'
                    GROUP BY 1
                    ORDER BY 1;`;
      break;

    case "monthly":
      query = `SELECT CAST(t.date AS DATE) AS date, SUM(CAST(t.price AS NUMERIC) * CAST(t.quantity AS NUMERIC)) AS total_revenue
                    FROM (
                        SELECT *
                        FROM invoice
                        INNER JOIN product_sold ON product_sold.invoice_no = invoice.invoice_no
                        JOIN product ON product_sold.item = product.name
                    ) t
                    WHERE CAST(t.date AS DATE) > current_date - interval '12 months'
                    GROUP BY 1
                    ORDER BY 1;`;
      break;
  }

  pool.query(query, (error, results) => {
    if (error) {
      throw error;
    }

    responseReturn.status = true;
    responseReturn.code = 200;
    responseReturn.message = "Success";
    responseReturn.data = results.rows;

    response.status(200).json(responseReturn);
  });
};

module.exports = {
  createProduct,
  getProduct,
  createInvoice,
  createProductsSold,
  getInvoice,
  getGraph,
};
