module.exports = (sequelize, DataTypes) => {
  const Enrollment = sequelize.define("Enrollment", {
    status: {
      type: DataTypes.STRING,
      defaultValue: "enrolled", // Other possible values: 'completed', 'cancelled'
      validate: {
        isIn: [["enrolled", "completed", "cancelled"]],
      },
    },
  });

  return Enrollment;
};
