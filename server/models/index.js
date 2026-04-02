const { Sequelize, DataTypes } = require("sequelize");
const customLogger = require("../utils/logger");
require("dotenv").config();

// Initialize Sequelize instance
const sequelize = new Sequelize(
  process.env.DATABASE_NAME, // Your database name
  process.env.DATABASE_USER, // Your database username
  process.env.DATABASE_PASSWORD, // Your database password
  {
    host: process.env.DATABASE_HOST, // Your database host
    dialect: process.env.DIALECT,
    port: process.env.DATABASE_PORT || 3306, // Your database port
    logging: (msg) => customLogger(msg), // Custom logging function
  }
);

// Test database connection
sequelize
  .authenticate()
  .then(() => {
    customLogger(`Database connected to: ${process.env.DATABASE_NAME}`);
    console.log(`Database connected to: ${process.env.DATABASE_NAME}`);
  })
  .catch((err) => {
    console.log("Database connection error:", err);
  });

// Initialize models
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Customer = require("./customer")(sequelize, DataTypes);
db.Product = require("./product")(sequelize, DataTypes);
db.Course = require("./course")(sequelize, DataTypes);
db.CourseDate = require("./courseDate")(sequelize, DataTypes);
db.Enrollment = require("./enrollment")(sequelize, DataTypes);
db.Order = require("./order")(sequelize, DataTypes);
db.OrderItem = require("./orderItem")(sequelize, DataTypes);
db.Cart = require("./cart")(sequelize, DataTypes);
db.Validation = require("./validation")(sequelize, DataTypes);

// Define associations
// Customer and Cart
db.Customer.hasMany(db.Cart, { foreignKey: "customerId" });
db.Cart.belongsTo(db.Customer, { foreignKey: "customerId" });

// Cart and Product
db.Cart.belongsTo(db.Product, { foreignKey: "productId" });
db.Product.hasMany(db.Cart, { foreignKey: "productId" });

// Customer and Order
db.Customer.hasMany(db.Order, { foreignKey: "customerId" });
db.Order.belongsTo(db.Customer, { foreignKey: "customerId" });

// Order and OrderItem
db.Order.hasMany(db.OrderItem, { foreignKey: "orderId" });
db.OrderItem.belongsTo(db.Order, { foreignKey: "orderId" });

// Product and OrderItem
db.Product.hasMany(db.OrderItem, { foreignKey: "productId" });
db.OrderItem.belongsTo(db.Product, { foreignKey: "productId" });

// Customer and Enrollment
db.Customer.hasMany(db.Enrollment, { foreignKey: "customerId" });
db.Enrollment.belongsTo(db.Customer, { foreignKey: "customerId" });

// Course and CourseDate
db.Course.hasMany(db.CourseDate, { foreignKey: "courseId" });
db.CourseDate.belongsTo(db.Course, { foreignKey: "courseId" });

// CourseDate and Enrollment
db.CourseDate.hasMany(db.Enrollment, { foreignKey: "courseDateId" });
db.Enrollment.belongsTo(db.CourseDate, { foreignKey: "courseDateId" });

module.exports = db;
