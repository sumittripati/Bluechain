import { Table } from "antd";
import { OrdersContainer } from "../Spot.styles";
import { useMemo, useState, useEffect } from "react";
import { useGetFuturesOrderHistoryMutation } from "../../../Services/Transaction";
import moment from "moment";
import { FiRefreshCcw } from "react-icons/fi";
import coinJson from "../../../Constants/Coin.json";
import { useTheme } from "styled-components";
import TPSLModal from "./TPSLModal";

const MarketHistory = ({ baseAsset, quoteAsset }) => {
  const [selectedFilter, setSelectedFilter] = useState("market");
  const [isModelOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState({});
  const theme = useTheme();

  const [getOrders, { data: orders = [], isLoading, isError }] =
    useGetFuturesOrderHistoryMutation();

  // Initial fetch
  useEffect(() => {
    getOrders({ symbol: `${baseAsset}${quoteAsset}` });
  }, [getOrders, baseAsset, quoteAsset]);

  const columns = useMemo(() => {
    return [
      {
        dataIndex: "symbol",
        title: "Symbol",
        key: "symbol",
        render: (item, row) => {
          const baseSymbol = row?.symbol?.replace("USDT", "");
          const quoteSymbol = "USDT";
          return (
            <div className="flex-col">
              <div className="symbol-info">
                <img
                  className="table-icon"
                  src={coinJson[baseSymbol]}
                  alt="icon"
                />
                <p className="text-element">{`${baseSymbol}-${quoteSymbol} Perpetual`}</p>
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
          <div className="small-text self-bottom">
            <div>{moment(Number(time)).format("MM/DD/YYYY")}</div>
            <div>{moment(Number(time)).format("HH:mm:ss")}</div>
          </div>
        ),
      },
      {
        dataIndex: "side",
        title: "Side",
        key: "side",
        render: (item) => (
          <div
            className="small-text self-bottom"
            style={{
              color:
                item === "BUY" ? theme.colors.marketUp : theme.colors.marketDown,
            }}
          >
            {item}
          </div>
        ),
      },
      {
        dataIndex: "avgPrice",
        title: "Fill | Order price",
        key: "avgPrice",
        render: (item, row) => (
          <>
            <div className="small-text self-bottom">{row?.avgPrice}</div>
            <div className="small-text">{row?.type}</div>
          </>
        ),
      },
      {
        dataIndex: "executedQty",
        title: "Filled | Total",
        key: "executedQty",
        render: (item, row) => (
          <div className="small-text self-bottom">
            <div>{row?.executedQty}</div>
            <div>{row?.origQty}</div>
          </div>
        ),
      },
      {
        dataIndex: "status",
        title: "Status",
        key: "status",
        render: (status) => <div className="small-text self-bottom">{status}</div>,
      },
    ];
  }, [orders]);

  return (
    <OrdersContainer>
      <div className="flex-space-between">
        <div className="btns-container"></div>
        <FiRefreshCcw
          onClick={() => {
            getOrders({ symbol: `${baseAsset}${quoteAsset}` }); // re-fetch manually
          }}
        />
      </div>
      <Table
        loading={isLoading}
        className="orders-container-table"
        dataSource={orders}
        rowKey="orderId"
        columns={columns}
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

export default MarketHistory;
