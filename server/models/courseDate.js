module.exports = (sequelize, DataTypes) => {
  const CourseDate = sequelize.define("CourseDate", {
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  return CourseDate;
};
