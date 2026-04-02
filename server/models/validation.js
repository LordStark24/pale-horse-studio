module.exports = (sequelize, DataTypes) => {
  const Validation = sequelize.define("Validation", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    customerId: {
      // Use customerId instead of userId
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    emailVerificationToken: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    expiresAt: {
      type: DataTypes.DATE, // Optional expiration field
      allowNull: true,
    },
  });

  Validation.associate = (models) => {
    Validation.belongsTo(models.Customer, { foreignKey: "customerId" }); // Ensure association
  };

  return Validation;
};
