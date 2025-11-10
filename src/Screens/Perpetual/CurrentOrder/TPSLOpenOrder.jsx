import { Table } from "antd";
import { memo, useMemo } from "react";
import { OrdersContainer } from "../Spot.styles";
import { useGetOpenOrdersQuery } from "../../../Services/Transaction";
import moment from "moment";
import { FiRefreshCcw } from "react-icons/fi";
import { useSelector } from "react-redux";
import coinJson from "../../../Constants/Coin.json";
import { useTheme } from "styled-components";
import ModifyAlgoOrder from "./ModifyAlgoOrder";

const TPSLOpenOrder = ({ baseAsset, quoteAsset }) => {
  const theme = useTheme();
  const token = useSelector((state) => state.global.token);

  const {
    data: openOrders,
    isLoading: isLoadingOrder,
    isFetching: isRefetchingOrder,
    refetch,
  } = useGetOpenOrdersQuery(
    {
      symbol: `${baseAsset}${quoteAsset}`,
      status: "NEW",
    },
    {
      skip: !token,
    }
  );

  console.log("Open Orders Conditional Data:", openOrders);

  const columns = useMemo(() => {
    return [
      {
        dataIndex: "symbol",
        title: "Symbol",
        key: "symbol",
        render: (symbol) => {
          const baseSymbol = symbol.replace(quoteAsset, "");
          return (
            <div className="flex-col">
              <div className="symbol-info">
                <img
                  className="table-icon"
                  src={coinJson[baseSymbol]}
                  alt="icon"
                />
                <p className="text-element">{`${baseSymbol}-${quoteAsset}`}</p>
              </div>
            </div>
          );
        },
      },
      {
        dataIndex: "time",
        title: "Order Time",
        key: "time",
        render: (time) => (
          <div>
            <div>{moment(Number(time)).format("MM/DD/YYYY")}</div>
            <div>{moment(Number(time)).format("HH:mm:ss")}</div>
          </div>
        ),
      },
      {
        dataIndex: "side",
        title: "Side",
        key: "side",
        render: (side) => (
          <div className="small-text"
            style={{
              color:
                side === "BUY"
                  ? theme.colors.marketUp
                  : theme.colors.marketDown,
            }}
          >
            {side}
          </div>
        ),
      },
      {
        dataIndex: "origQty",
        title: "Amount",
        key: "origQty",
        render: (qty) => <div>{qty}</div>,
      },
      {
        dataIndex: "price",
        title: "Trigger Price",
        key: "price",
        render: (price) => (
          <div >
            {price && price !== "0" ? price : "~~"}
          </div>
        ),
      },
      {
        dataIndex: "avgPrice",
        title: "Order Price",
        key: "avgPrice",
        render: (avgPrice) => (
          <div >
            {avgPrice && avgPrice !== "0.00000" ? avgPrice : "~~"}
          </div>
        ),
      },
      {
        dataIndex: "executedQty",
        title: "Executed Qty",
        key: "executedQty",
        render: (qty) => <div >{qty}</div>,
      },
      {
        dataIndex: "type",
        title: "Order Type",
        key: "type",
        render: (type) => (
          <div className="small-text">{String(type).toUpperCase()}</div>
        ),
      },
      {
        dataIndex: "reduceOnly",
        title: "Reduce-only",
        key: "reduceOnly",
        render: (reduceOnly) => (
          <div className="small-text">{reduceOnly ? "Yes" : "No"}</div>
        ),
      },
      {
        dataIndex: "status",
        title: "Status",
        key: "status",
        render: (status) => <div className="small-text">{status}</div>,
      },
      {
        title: "Cancel",
        key: "operation",
        render: (_, row) => <ModifyAlgoOrder row={row} />,
      },
    ];
  }, [openOrders, quoteAsset, baseAsset]);

  return (
    <OrdersContainer>
      <div className="flex-space-between">
        <div className="btns-container"></div>
        <FiRefreshCcw
          onClick={async () => {
            await refetch();
          }}
        />
      </div>
      <Table
        loading={isLoadingOrder || isRefetchingOrder}
        className="orders-container-table"
        dataSource={Array.isArray(openOrders?.data) ? openOrders.data : openOrders || []}
        columns={columns}
        rowKey="orderId"
      />
    </OrdersContainer>
  );
};

export default memo(TPSLOpenOrder);
