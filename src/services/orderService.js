
import Orders from "../models/Orders.js";

export const getAllOrders = async () => {
  return await Orders.find().populate("book"); // book details bhi populate ho jange
};

export const getOrderById = async (id) => {
  return await Orders.findById(id).populate("book");
};

export const createOrder = async (orderData) => {
  const order = new Order(orderData);
  return await order.save();
};

export const updateOrder = async (id, orderData) => {
  return await Orders.findByIdAndUpdate(id, orderData, { new: true });
};

export const deleteOrder = async (id) => {
  return await Orders.findByIdAndDelete(id);
};
