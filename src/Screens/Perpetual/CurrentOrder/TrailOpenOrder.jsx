import { Popconfirm, Table } from "antd";
import { memo, useMemo } from "react";
import { OrdersContainer } from "../Spot.styles";
import {
  useCancelFutureOrderMutation,
  useGetOpenOrdersQuery,
} from "../../../Services/Transaction";
import { toast } from "react-toastify";
import moment from "moment";
import { FiRefreshCcw } from "react-icons/fi";
import { useSelector } from "react-redux";
import coinJson from "../../../Constants/Coin.json";
import { useTheme } from "styled-components";

const TrailOpenOrder = ({ baseAsset, quoteAsset }) => {
  const theme = useTheme();
  const token = useSelector((state) => state.global.token);

  const {
    data: openOrders,
    isLoading: isLoadingOrder,
    isFetching: isRefetchingOrder,
    refetch,
  } = useGetOpenOrdersQuery(
    { symbol: `${baseAsset}${quoteAsset}`, status: "NEW" },
    { skip: !token }
  );

  const [cancelFutureOrder] = useCancelFutureOrderMutation();

  // Cancel function sends both symbol and orderId
  // const cancelOrder = async (order) => {
  //   try {
  //     const response = await cancelFutureOrder({
  //           orderId: order.orderId,
  //           symbol: order.symbol,
  //     }).unwrap();
  //     console.log("Cancel Response:", response);
  //     if (response?.data?.data[0]?.ordId) {
  //       toast.success("Order cancelled successfully.");
  //       await refetch();
  //     }
  //   } catch (err) {
  //     toast.error(err?.data?.message || "Failed to cancel order");
  //   }
  // };


  const cancelOrder = async (order) => {
    try {
      const response = await cancelFutureOrder({
        orderId: order.orderId,
        symbol: order.symbol,
      }).unwrap();

      console.log("Cancel Response:", response);

      // Check top-level data.success or data.status
      if (response?.success && response.data?.status === "CANCELED") {
        toast.success("Order cancelled successfully.");
        await refetch();
      } else {
        toast.error("Failed to cancel order");
      }
    } catch (err) {
      toast.error(err?.data?.message || "Failed to cancel order");
    }
  };

  const columns = useMemo(
    () => [
      {
        title: "Symbol",
        dataIndex: "symbol",
        key: "symbol",
        render: (symbol) => {
          // Extract base and quote symbols dynamically
          const quoteTokens = ["USDT", "BUSD", "BTC", "ETH"];
          let baseSymbol = symbol;
          let quoteSymbol = "";

          for (let qt of quoteTokens) {
            if (symbol.endsWith(qt)) {
              baseSymbol = symbol.slice(0, symbol.length - qt.length);
              quoteSymbol = qt;
              break;
            }
          }

          return (
            <div className="flex-col">
              <div className="symbol-info">
                <img
                  className="table-icon"
                  src={coinJson[baseSymbol] || "/fallback-icon.png"}
                  alt={baseSymbol}
                />
                <p className="text-element">{`${baseSymbol}-${quoteSymbol} Perpetual`}</p>
              </div>
            </div>
          );
        },
      },
      {
        title: "Order Time",
        dataIndex: "time",
        key: "time",
        render: (time) => (
          <div className="small-text">
            <div>{moment(Number(time)).format("MM/DD/YYYY")}</div>
            <div>{moment(Number(time)).format("HH:mm:ss")}</div>
          </div>
        ),
      },
      {
        title: "Side",
        dataIndex: "side",
        key: "side",
        render: (side) => (
          <div
            className="small-text"
            style={{
              color: side === "BUY" ? theme.colors.marketUp : theme.colors.marketDown,
            }}
          >
            {side}
          </div>
        ),
      },
      {
        title: "Type",
        dataIndex: "type",
        key: "type",
        render: (type) => (
          <div className="small-text">{String(type).toUpperCase()}</div>
        ),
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
        title: "Executed",
        dataIndex: "executedQty",
        key: "executedQty",
      },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
        render: (status) => <div className="small-text">{status}</div>,
      },
      {
        title: "Reduce-only",
        dataIndex: "reduceOnly",
        key: "reduceOnly",
        render: (reduceOnly) => <div className="small-text">{reduceOnly ? "Yes" : "No"}</div>,
      },
      {
        title: "Cancel",
        key: "cancel",
        render: (_, row) => (
          <Popconfirm
            title="Are you sure to cancel?"
            onConfirm={() => cancelOrder(row)}
          >
            <a>Cancel</a>
          </Popconfirm>
        ),
      },
    ],
    [cancelFutureOrder, theme.colors.marketUp, theme.colors.marketDown]
  );

  return (
    <OrdersContainer>
      <div className="flex-space-between">
        <div className="btns-container"></div>
        <FiRefreshCcw onClick={refetch} />
      </div>
      <Table
        loading={isLoadingOrder || isRefetchingOrder}
        className="orders-container-table"
        dataSource={
          Array.isArray(openOrders)
            ? openOrders.map((o) => ({ ...o, key: o.orderId }))
            : []
        }
        columns={columns}
      />
    </OrdersContainer>
  );
};

export default memo(TrailOpenOrder);
