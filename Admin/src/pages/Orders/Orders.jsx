import "./orders.css";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";
import PropTypes from "prop-types";

const Orders = ({ URl }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(URl + "/api/order/list");
      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error("Error loading orders");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error loading orders");
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(URl + "/api/order/status", {
        orderId,
        status: event.target.value,
      });

      if (response.data.success) {
        await fetchAllOrders();
      } else {
        toast.error("Error updating status");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error updating status");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="orders">
      <h3>Orders</h3>

      <div className="orders-list">
        {orders.map((order, index) => (
          <div key={index} className="orders-item">
            <div className="orders-left">
              <img src={assets.parcel_icon} alt="Parcel" />

              <div className="orders-details">
                <p className="orders-food">
                  {order.items
                    .map((item) => `${item.name} x ${item.quantity}`)
                    .join(", ")}
                </p>

                <p className="orders-name">
                  {order.address.firstName} {order.address.lastName}
                </p>

                <div className="orders-address">
                  <p>{order.address.street}</p>
                  <p>
                    {order.address.city}, {order.address.state},{" "}
                    {order.address.country}, {order.address.zipcode}
                  </p>
                </div>

                <p className="orders-phone">{order.address.phone}</p>
              </div>
            </div>

            <div className="orders-right">
              <p>Items: {order.items.length}</p>
              <p className="orders-amount">₹{order.amount}</p>

              <select
                onChange={(event) => statusHandler(event, order._id)}
                value={order.status}
              >
                <option value="Food is Getting Ready!">
                  Food is Getting Ready!
                </option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

Orders.propTypes = {
  URl: PropTypes.string.isRequired,
};

export default Orders;