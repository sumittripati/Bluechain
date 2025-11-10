import { Table } from "antd";
import { memo, useMemo, useState } from "react";
import { OrdersContainer } from "../Spot.styles";
import { useGetOpenOrdersQuery } from "../../../Services/Transaction";
import moment from "moment";
import { FiRefreshCcw } from "react-icons/fi";
import { useSelector } from "react-redux";
import TPSLModal from "../OrderHistory/TPSLModal";
import coinJson from "../../../Constants/Coin.json";
import { useTheme } from "styled-components";
import ModifyOrder from "./ModifyOrder";

const LimitOpenOrder = ({ baseAsset, quoteAsset }) => {
  const [isModelOpen, setIsModalOpen] = useState(false);
  const theme = useTheme();
  const [selectedRow, setSelectedRow] = useState({});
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

  console.log("Open Orders:", openOrders);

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
        dataIndex: "price",
        title: "Price",
        key: "price",
        render: (price) => <div className="small-text">{price}</div>,
      },
      {
        dataIndex: "origQty",
        title: "Quantity",
        key: "origQty",
        render: (qty) => <div className="small-text">{qty}</div>,
      },
      {
        dataIndex: "executedQty",
        title: "Executed Qty",
        key: "executedQty",
        render: (qty) => <div className="small-text">{qty}</div>,
      },
      {
        dataIndex: "avgPrice",
        title: "Avg Price",
        key: "avgPrice",
        render: (avgPrice) => <div className="small-text">{avgPrice}</div>,
      },
      {
        dataIndex: "type",
        title: "Type",
        key: "type",
        render: (type) => (
          <div className="small-text">{String(type).toUpperCase()}</div>
        ),
      },
      {
        dataIndex: "reduceOnly",
        title: "Reduce Only",
        key: "reduceOnly",
        render: (reduceOnly) => (
          <div>{reduceOnly ? "Yes" : "No"}</div>
        ),
      },
      {
        dataIndex: "status",
        title: "Status",
        key: "status",
        render: (status) => <div className="small-text">{status}</div>,
      },
      {
        title: "Operation",
        key: "operation",
        render: (_, row) => <ModifyOrder row={row} />,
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
      {console.log("Table DataSource:", Array.isArray(openOrders?.data) ? openOrders.data : openOrders)}

      <Table
        loading={isLoadingOrder || isRefetchingOrder}
        className="orders-container-table"
        dataSource={Array.isArray(openOrders?.data) ? openOrders.data : openOrders || []}
        columns={columns}
        rowKey="orderId"
      />
      <TPSLModal
        data={selectedRow}
        isModalOpen={isModelOpen}
        title={"TP | SL"}
        setIsModalOpen={setIsModalOpen}
      />
    </OrdersContainer>
  );
};

export default memo(LimitOpenOrder);
