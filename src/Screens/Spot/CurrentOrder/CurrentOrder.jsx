// import { Button, Popconfirm, Table } from "antd";
// import { memo, useMemo, useState } from "react";
// import { OrdersContainer } from "../Spot.styles";
// import {
//   useCancelAdvanceAlgoOrderMutation,
//   useCancelAlgoOrderMutation,
//   useCancelOrderMutation,
//   useGetSpotOrderHistoryQuery,
// } from "../../../Services/Transaction";
// import { toast } from "react-toastify";
// import moment from "moment";
// import { FiRefreshCcw } from "react-icons/fi";
// import { useSelector } from "react-redux";

// const CurrentOrder = ({ baseAsset, quoteAsset }) => {
//   const [selectedFilter, setSelectedFilter] = useState("limit");
//   const token = useSelector((state) => state.global.token);

//   const {
//     data: openOrders,
//     isLoading: isLoadingOrder,
//     isFetching: isRefetchingOrder,
//     refetch,
//   } = useGetSpotOrderHistoryQuery(
//     {
//       symbol: `${baseAsset}${quoteAsset}`,
//       status: "NEW",
//     },
//     {
//       skip: !token,
//     }
//   );

//   const [cancelOrder] = useCancelOrderMutation();
//   const [cancelAlgoOrder] = useCancelAlgoOrderMutation();
//   const [cancelAdvanceAlgoOrder] = useCancelAdvanceAlgoOrderMutation();

//   const cancelOrderType = async (data, orderType) => {
//     let response = {};
//     if (["limit", "market", "post_only"].includes(orderType)) {
//       const formData = {
//         orderId: data?.orderId,
//         symbol: data?.symbol,
//       };
//       response = await cancelOrder(formData).unwrap();
//     } else if (orderType === "move_order_stop") {
//       const formData = {
//         data: [
//           {
//             algoId: data?.algoId,
//             instId: data?.instId,
//           },
//         ],
//       };
//       response = await cancelAdvanceAlgoOrder(formData).unwrap();
//     } else if (["conditional", "trigger", "oco"].includes(orderType)) {
//       const formData = {
//         data: [
//           {
//             algoId: data?.algoId,
//             instId: data?.instId,
//           },
//         ],
//       };
//       response = await cancelAlgoOrder(formData).unwrap();
//     }
//     return response;
//   };

//   const columns = useMemo(
//     () => [
//       {
//         title: "Order ID",
//         dataIndex: "orderId",
//         key: "orderId",
//       },
//       {
//         title: "Trading Pair",
//         dataIndex: "symbol",
//         key: "symbol",
//       },
//       {
//         title: "Side",
//         dataIndex: "side",
//         key: "side",
//       },
//       {
//         title: "Type",
//         dataIndex: "type",
//         key: "type",
//       },
//       {
//         title: "Price",
//         dataIndex: "price",
//         key: "price",
//       },
//       {
//         title: "Quantity",
//         dataIndex: "origQty",
//         key: "origQty",
//       },
//       {
//         title: "Executed Qty",
//         dataIndex: "executedQty",
//         key: "executedQty",
//       },
//       {
//         title: "Status",
//         dataIndex: "status",
//         key: "status",
//       },
//       {
//         title: "Time",
//         dataIndex: "time",
//         key: "time",
//         render: (timestamp) => moment(timestamp).format("YYYY-MM-DD HH:mm:ss"),
//       },
//       {
//         title: "Action",
//         key: "action",
//         render: (_, row) => (
//           <Popconfirm
//             title="Sure to cancel?"
//             onConfirm={async () => {
//               try {
//                 const response = await cancelOrderType(row, selectedFilter);
//                 if (
//                   response?.success &&
//                   response?.data?.status === "CANCELED"
//                 ) {
//                   toast.success(`Order ${response?.data?.orderId} is cancelled.`);
//                 } else {
//                   toast.error("Failed to cancel order.");
//                 }
//               } catch (error) {
//                 toast.error(error?.data?.message || "Error cancelling order");
//               }
//             }}
//           >
//             <a>Cancel Order</a>
//           </Popconfirm>
//         ),
//       },
//     ],
//     [cancelOrderType, selectedFilter]
//   );

//   const currentOrderFilters = useMemo(
//     () => [
//       { label: "Limit", value: "limit" },
//       { label: "Market", value: "market" },
//       { label: "Post only", value: "post_only" },
//       { label: "Conditional", value: "conditional" },
//       { label: "Oco", value: "oco" },
//       { label: "Trigger", value: "trigger" },
//       { label: "Trail", value: "move_order_stop" },
//     ],
//     []
//   );

//   return (
//     <OrdersContainer>
//       <div className="flex-space-between">
//         <div className="btns-container">
//           {currentOrderFilters.map((item, i) => (
//             <Button
//               key={i}
//               className={selectedFilter === item?.value ? "active" : ""}
//               size="medium"
//               onClick={() => setSelectedFilter(item?.value)}
//             >
//               {item?.label}
//             </Button>
//           ))}
//         </div>
//         <FiRefreshCcw
//           onClick={async () => {
//             await refetch();
//           }}
//         />
//       </div>
//       <Table
//         rowKey="orderId"
//         loading={isLoadingOrder || isRefetchingOrder}
//         className="orders-container-table"
//         dataSource={openOrders || []} // API returns an array directly
//         columns={columns}
//       />
//     </OrdersContainer>
//   );
// };

// export default memo(CurrentOrder);













import { Button, Popconfirm, Table } from "antd";
import { memo, useMemo, useState } from "react";
import { OrdersContainer } from "../Spot.styles";
import {
  useCancelAdvanceAlgoOrderMutation,
  useCancelAlgoOrderMutation,
  useCancelOrderMutation,
  useGetSpotOrderHistoryQuery,
} from "../../../Services/Transaction";
import { toast } from "react-toastify";
import moment from "moment";
import { FiRefreshCcw } from "react-icons/fi";
import { useSelector } from "react-redux";

const CurrentOrder = ({ baseAsset, quoteAsset }) => {
  const [selectedFilter, setSelectedFilter] = useState("limit");
  const token = useSelector((state) => state.global.token);

  // 🔹 Call API WITHOUT status filter
  const {
    data: allOrders,
    isLoading: isLoadingOrder,
    isFetching: isRefetchingOrder,
    refetch,
  } = useGetSpotOrderHistoryQuery(
    {
      symbol: `${baseAsset}${quoteAsset}`,
    },
    {
      skip: !token,
    }
  );

  // 🔹 Filter only "NEW" orders inside the component
  const newOrders = allOrders?.filter((order) => order?.status === "NEW") || [];

  const [cancelOrder] = useCancelOrderMutation();
  const [cancelAlgoOrder] = useCancelAlgoOrderMutation();
  const [cancelAdvanceAlgoOrder] = useCancelAdvanceAlgoOrderMutation();

  const cancelOrderType = async (data, orderType) => {
    let response = {};
    if (["limit", "market", "post_only"].includes(orderType)) {
      const formData = {
        orderId: data?.orderId,
        symbol: data?.symbol,
      };
      response = await cancelOrder(formData).unwrap();
    } else if (orderType === "move_order_stop") {
      const formData = {
        data: [
          {
            algoId: data?.algoId,
            instId: data?.instId,
          },
        ],
      };
      response = await cancelAdvanceAlgoOrder(formData).unwrap();
    } else if (["conditional", "trigger", "oco"].includes(orderType)) {
      const formData = {
        data: [
          {
            algoId: data?.algoId,
            instId: data?.instId,
          },
        ],
      };
      response = await cancelAlgoOrder(formData).unwrap();
    }
    return response;
  };

  const columns = useMemo(
    () => [
      {
        title: "Order ID",
        dataIndex: "orderId",
        key: "orderId",
      },
      {
        title: "Trading Pair",
        dataIndex: "symbol",
        key: "symbol",
      },
      {
        title: "Side",
        dataIndex: "side",
        key: "side",
      },
      {
        title: "Type",
        dataIndex: "type",
        key: "type",
      },
      {
        title: "Price",
        dataIndex: "price",
        key: "price",
      },
      {
        title: "Quantity",
        dataIndex: "origQty",
        key: "origQty",
      },
      {
        title: "Executed Qty",
        dataIndex: "executedQty",
        key: "executedQty",
      },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
      },
      {
        title: "Time",
        dataIndex: "time",
        key: "time",
        render: (timestamp) => moment(timestamp).format("YYYY-MM-DD HH:mm:ss"),
      },
      {
        title: "Action",
        key: "action",
        render: (_, row) => (
          <Popconfirm
            title="Sure to cancel?"
            onConfirm={async () => {
              try {
                const response = await cancelOrderType(row, selectedFilter);
                if (
                  response?.success &&
                  response?.data?.status === "CANCELED"
                ) {
                  toast.success(`Order ${response?.data?.orderId} is cancelled.`);
                  refetch();
                } else {
                  toast.error("Failed to cancel order.");
                }
              } catch (error) {
                toast.error(error?.data?.message || "Error cancelling order");
              }
            }}
          >
            <a>Cancel Order</a>
          </Popconfirm>
        ),
      },
    ],
    [cancelOrderType, selectedFilter, refetch]
  );

  const currentOrderFilters = useMemo(
    () => [
      { label: "Limit", value: "limit" },
      { label: "Market", value: "market" },
      { label: "Post only", value: "post_only" },
      { label: "Conditional", value: "conditional" },
      { label: "Oco", value: "oco" },
      { label: "Trigger", value: "trigger" },
      { label: "Trail", value: "move_order_stop" },
    ],
    []
  );

  return (
    <OrdersContainer>
      <div className="flex-space-between">
        <div className="btns-container">
          {currentOrderFilters.map((item, i) => (
            <Button
              key={i}
              className={selectedFilter === item?.value ? "active" : ""}
              size="medium"
              onClick={() => setSelectedFilter(item?.value)}
            >
              {item?.label}
            </Button>
          ))}
        </div>
        <FiRefreshCcw
          onClick={async () => {
            await refetch();
          }}
        />
      </div>
      <Table
        rowKey="orderId"
        loading={isLoadingOrder || isRefetchingOrder}
        className="orders-container-table"
        dataSource={newOrders} // 🔹 Only NEW orders
        columns={columns}
      />
    </OrdersContainer>
  );
};

export default memo(CurrentOrder);
