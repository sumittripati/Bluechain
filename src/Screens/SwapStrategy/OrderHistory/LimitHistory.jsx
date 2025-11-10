import { Table } from "antd";
import { OrdersContainer } from "../Spot.styles";
import { useMemo, useState } from "react";
import { useGetAllOrdersQuery } from "../../../Services/Transaction";
import moment from "moment";
import { INST_TYPE, leverageDecimal } from "../../../Constants/state";
import { FiRefreshCcw } from "react-icons/fi";
import coinJson from "../../../Constants/Coin.json";
import { useTheme } from "styled-components";
import TPSLModal from "./TPSLModal";

const LimitHistory = () => {
  const [selectedFilter, setSelectedFilter] = useState("limit");
  const [isModelOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState({});
  const theme = useTheme();
  const {
    data: allOrders,
    isLoading: isLoadingOrder,
    isFetching: isRefetchingOrder,
    refetch,
  } = useGetAllOrdersQuery({
    instType: INST_TYPE.swap,
    ordType: selectedFilter,
  });

  const columns = useMemo(() => {
    return [
      {
        title: "Symbol",
        dataIndex: "instId",
        key: "symbol",
        render: (item, row) => {
          const [baseSymbol, quoteSymbol] = String(item).split("-");
          return (
            <div className="flex-col">
              <div className="symbol-info">
                <div className="symbol-info">
                  <img
                    className="table-icon"
                    src={coinJson[baseSymbol]}
                    alt="icon"
                  />{" "}
                  <p className="text-element">{`${baseSymbol}-${quoteSymbol} Perpetual`}</p>
                </div>
              </div>
              <div className="small-text symbol-info">
                <span className="perp">{row?.tdMode}</span>
                <span className="perp">{row?.lever}x</span>
              </div>
            </div>
          );
        },
      },
      {
        title: "Order Time",
        dataIndex: "cTime",
        key: "time",
        render: (item, row) => {
          const openTime = moment.duration(row?.cTime);
          return (
            <div className="small-text self-bottom">
              <div>{moment(Number(openTime)).format("MM/DD/YYYY")}</div>
              <div>{moment(Number(openTime)).format("HH:MM:SS")}</div>
            </div>
          );
        },
      },
      {
        title: "Side",
        dataIndex: "posSide",
        key: "side",
        render: (item) => {
          return (
            <div
              className="small-text self-bottom"
              style={{
                color:
                  item === "long"
                    ? theme.colors.marketUp
                    : theme.colors.marketDown,
              }}
            >
              {item === "long" ? "Buy" : "Sell"}
            </div>
          );
        },
      },
      {
        title: "Fill | Order price",
        dataIndex: "posSide",
        key: "price",
        render: (item, row) => {
          return (
            <>
              <div className="small-text self-bottom">
                {row?.fillPx} {row?.rebateCcy}
              </div>
              <div className="small-text">
                {row?.px} {row?.rebateCcy}
              </div>
            </>
          );
        },
      },
      {
        title: "Filled | Total",
        dataIndex: "posSide",
        key: "total",
        render: (item, row) => {
          return (
            <div className="small-text self-bottom">
              <div>{row?.fillSz} Cont</div>
              <div>{row?.accFillSz} Cont</div>
            </div>
          );
        },
      },
      {
        title: "Filled | Order value",
        dataIndex: "posSide",
        key: "value",
        render: (item, row) => {
          return (
            <div className="small-text self-bottom">
              <div>$ {row?.px}</div>
              <div>$ {row?.fillPx}</div>
            </div>
          );
        },
      },
      {
        title: "PnL | PnL%",
        dataIndex: "state",
        align: "bottom",
        key: "pnl",
        render: (_, row) => {
          return (
            <div className="small-text self-bottom">
              <div className="value-info">
                <div className="fixed-width">PnL</div>
                <div
                  style={{
                    color:
                      Number(row?.pnl).toFixed(2) > 0
                        ? theme.colors.marketUp
                        : theme.colors.marketDown,
                  }}
                >
                  {Number(row?.pnl).toFixed(2)}
                </div>
              </div>
              <div className="value-info">
                <div className="fixed-width">PnL%</div>
                <div
                  style={{
                    color:
                      Number(row?.pnl).toFixed(2) > 0
                        ? theme.colors.marketUp
                        : theme.colors.marketDown,
                  }}
                >
                  {Number(Number(row?.pnl) / Number(row?.lever)).toFixed(2)}%
                </div>
              </div>
            </div>
          );
        },
      },
      {
        title: "Fee",
        dataIndex: "fee",
        key: "fee",
        render: (item, row) => {
          return (
            <div className="small-text self-bottom">
              <div>
                {row?.fee} {row?.feeCcy}
              </div>
            </div>
          );
        },
      },
      {
        title: "TP | SL",
        dataIndex: "posSide",
        key: "tpsl",
        render: (item, row) => {
          return (
            <div className="small-text self-bottom">
              {(row?.slTriggerPx || row?.tpTriggerPx) && (
                <div
                  className="standard-text"
                  onClick={() => {
                    setSelectedRow(row);
                    setIsModalOpen(true);
                  }}
                >
                  View
                </div>
              )}
              {!row?.slTriggerPx && !row?.tpTriggerPx && <div>~~</div>}
            </div>
          );
        },
      },
      {
        title: "Reduce-only",
        dataIndex: "posSide",
        key: "reduce_only",
        render: (item, row) => {
          return (
            <div className="small-text self-bottom">
              <div>{row?.reduceOnly} </div>
            </div>
          );
        },
      },
      {
        title: "Status",
        dataIndex: "state",
        key: "status",
        render: (_, row) => {
          return (
            <div className="small-text self-bottom">
              <div>{row?.state} </div>
            </div>
          );
        },
      },
    ];
  }, [allOrders]);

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
        dataSource={allOrders?.data}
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

export default LimitHistory;
