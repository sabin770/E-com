const Gender = {
  MALE: "male",
  FEMALE: "female",
  OTHER: "other",
};

const UserRoles = {
  ADMIN: "admin",
  SELLER: "seller",
  CUSTOMER: "customer",
};

const Status = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

const OrderDetailStatus = {
  PENDING: "pending",
  PROCESSING: "processing",
  CANCELLED: "cancelled",
  VERIFIED: "verified",
  COMPLETED: "completed",
};

const OrderPriceConstant = {
  deliveryCharge: 10000, // in paisa = NPR 100
};

module.exports = {
  Gender,
  UserRoles,
  Status,
  OrderDetailStatus,
  OrderPriceConstant,
};
