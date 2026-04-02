module.exports = (sequelize, DataTypes) => {
  const Purchases = sequelize.define("purchase", {
    Id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Customer", // 'users' refers to table name
        key: "id", // 'id' refers to column name in users table
      },
    },
    orderNumber: {
      type: DataTypes.STRING, // or DataTypes.INTEGER, based on your numbering system
      unique: true,
    },
    subtotal: {
      type: DataTypes.NUMERIC(10, 2),
    },
    tax: {
      type: DataTypes.NUMERIC(10, 2),
    },
    total: {
      type: DataTypes.NUMERIC(10, 2),
    },
    purchaseDate: {
      type: DataTypes.DATEONLY,
    },
  });

  return Purchases;
};
