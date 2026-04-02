const UserBillingInfo = () => {
  const [billingInfo, setBillingInfo] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    // Add other fields as needed
  });

  const handleChange = (event) => {
    setBillingInfo({
      ...billingInfo,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Process billing information here
    console.log(billingInfo);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col">
        <label>
          First Name:
          <input
            type="text"
            name="firstName"
            value={billingInfo.firstName}
            onChange={handleChange}
          />
        </label>

        <label>
          Last Name:
          <input
            type="text"
            name="lastName"
            value={billingInfo.lastName}
            onChange={handleChange}
          />
        </label>

        <label>
          Address:
          <input
            type="text"
            name="address"
            value={billingInfo.address}
            onChange={handleChange}
          />
        </label>

        <label>
          City:
          <input
            type="text"
            name="city"
            value={billingInfo.city}
            onChange={handleChange}
          />
        </label>

        <label>
          State:
          <input
            type="text"
            name="state"
            value={billingInfo.state}
            onChange={handleChange}
          />
        </label>

        <label>
          ZIP/Postal Code:
          <input
            type="text"
            name="zip"
            value={billingInfo.zip}
            onChange={handleChange}
          />
        </label>

        {/* Add other input fields as necessary */}

        <button type="submit">Submit Billing Information</button>
      </div>
    </form>
  );
};

export default UserBillingInfo;
