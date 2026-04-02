const calculateShippingCost = (address, items) => {
  if (!address || !items || !Array.isArray(items)) {
    throw new Error("Invalid input: address or items missing");
  }

  const baseRate = 5.0; // Base cost
  const weightMultiplier = 1.0; // Per item weight multiplier
  const defaultWeight = 2.0; // Default weight in lbs

  // Calculate total weight, using defaultWeight for items without weight
  const weight = items.reduce(
    (total, item) => total + (item.weight || defaultWeight),
    0
  );

  if (!address.country) {
    throw new Error("Address must include a country");
  }

  if (address.country === "Canada") return baseRate + weight * weightMultiplier;
  if (address.country === "US")
    return baseRate + weight * weightMultiplier + 10;
  return baseRate + weight * weightMultiplier + 20; // International
};

module.exports = { calculateShippingCost };
