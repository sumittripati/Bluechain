import { Popconfirm } from "antd";
import React from "react";
import { useCancelFutureOrderMutation } from "../../../Services/Transaction";
import { toast } from "react-toastify";

const ModifyOrder = ({ row }) => {
  const [cancelOrder] = useCancelFutureOrderMutation();

  const cancelOrderType = async (data) => {
    let response = {};
    const formData = {
      orderId: data?.orderId,
      symbol: data?.symbol,
    };
    response = await cancelOrder(formData).unwrap();
    return response;
  };
  return (
    <div className="flex-container">
      {/* <div className="standar-color">Modify</div> */}
      <Popconfirm
        title="Sure to cancel?"
        onConfirm={async () => {
          try {
            const response = await cancelOrderType(row);
            if (response?.success && response.data?.status === "CANCELED") {
              toast.success("Order is cancelled.");
            }
          } catch (error) {
            toast.error(error?.data?.message);
          }
        }}
      >
        <a className="standar-color">Cancel</a>
      </Popconfirm>
    </div>
  );
};

export default ModifyOrder;
