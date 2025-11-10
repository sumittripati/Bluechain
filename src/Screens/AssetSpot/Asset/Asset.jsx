// import React, { useEffect, useMemo, useState, useCallback } from "react";
// import { Button, Select } from "antd";
// import styled from "styled-components";
// import { JustifyBetween, StyledMarketTable } from "../Asset.styles";
// import { useTheme } from "styled-components";
// import { useScrollTop } from "../../../Hooks/useScrollTop";
// import { AiOutlineSearch } from "react-icons/ai";
// import {
//   useGetAccountInfoQuery,
// } from "../../../Services/Transaction";
// import CoinJson from "../../../Constants/Coin.json";
// import { Helmet } from "react-helmet-async";
// import { StyledTableSpan } from "../../../GlobalStyles";
// import { ROUTES } from "../../../Constants/Routes";
// import { StyledSearchInput } from "../../Market/Market.styles";
// import {
//   useGetSearchMarketDataQuery,
//   useIncrementSearchMutation,
// } from "../../../Services/Market";
// import { config } from "../../../config";
// import { useSelector } from "react-redux";
// import { SettingsContainer } from "../Asset.styles";

// const StyledAssetSelect = styled(Select)`
//   && {
//     width: 100%;
//     height: 48px;
//     border: 1px solid ${(props) => props.theme.colors.grey.semiLight};
//     border-radius: 8px;
//     background: ${(props) => props.theme.colors.white};
//     color: ${(props) => props.theme.colors.black};
//     font-size: ${(props) => props.theme.typography.text1};
//     transition: all 0.25s ease;

//     &:focus {
//       border-color: ${(props) => props.theme.colors.blue.dark};
//       box-shadow: 0 0 8px rgba(0, 123, 255, 0.25);
//       outline: none;
//     }

//     .ant-select-arrow {
//       color: ${(props) => props.theme.colors.black};
//     }

//     .ant-select-selector {
//       height: 48px !important;
//       border: none !important;
//       background: transparent !important;
//       padding: 0 14px !important;
//       display: flex !important;
//       align-items: center !important;
//     }

//     .ant-select-selection-item {
//       color: ${(props) => props.theme.colors.black} !important;
//       font-size: ${(props) => props.theme.typography.text1} !important;
//     }
//   }
// `;

// const Asset = ({ navigate }) => {
//   const theme = useTheme();
//   const token = useSelector((state) => state.global.token);

//   // 1) Fetch balances
//   const { data: accountInfo } = useGetAccountInfoQuery(
//     {},
//     { skip: !token }
//   );

//   // 2) Compute total USD estimate (summing free balances as-is)
//   const [availBalTotal, setAvailBalTotal] = useState(0);
//   const calculateTotal = useCallback(() => {
//     const total = accountInfo?.data?.reduce(
//       (acc, item) => acc + parseFloat(item.free),
//       0
//     );
//     setAvailBalTotal(total);
//   }, [accountInfo]);
//   useEffect(() => {
//     calculateTotal();
//   }, [calculateTotal]);

//   // 3) Search box state & mutations
//   const [searchValue, setSearchValue] = useState("");
//   const [incrementSearch] = useIncrementSearchMutation();
//   const { data: searchMarketData } = useGetSearchMarketDataQuery(
//     { search: searchValue, quote_asset: "USDT" },
//     { skip: searchValue.length === 0 }
//   );

//   // 4) Scroll to top on mount
//   useScrollTop();

//   // 5) Build table rows from API data
//   const rows = useMemo(() => {
//     return (
//       accountInfo?.data.map((item) => ({
//         key: item?.asset,
//         asset: item?.asset,
//         free: item?.free,
//         locked: item?.locked,
//       })) || []
//     );
//   }, [accountInfo]);

//   // 6) Table columns
//   const columns = useMemo(
//     () => [
//       {
//         title: "Coin",
//         dataIndex: "asset",
//         key: "asset",
//         render: (asset) => (
//           <div style={{ display: "flex", gap: 9, alignItems: "center" }}>
//             <img
//               src={CoinJson[asset]}
//               alt={`${asset} icon`}
//               style={{ height: 30 }}
//             />
//             <StyledTableSpan>{asset}</StyledTableSpan>
//           </div>
//         ),
//       },
//       {
//         title: "Available",
//         dataIndex: "free",
//         key: "free",
//         align: "center",
//         render: (free) => <span>{free || "0"}</span>,
//       },
//       {
//         title: "Frozen",
//         dataIndex: "locked",
//         key: "locked",
//         align: "center" ,
//         render: (locked) => <span>{locked || "0"}</span>,
//       },
//       {
//         title: "Operation",
//         key: "operation",
//         align: "center",
//         render: (record) => (
//           <span>
//             <span
//               className="text-blue mr-5"
//               onClick={() =>
//                 navigate(`${ROUTES.WITHDRAW}/${record.asset}`)
//               }
//             >
//               Withdraw
//             </span>
//             <span
//               className="text-blue"
//               onClick={() =>
//                 navigate(`${ROUTES.DEPOSIT}/${record.asset}`)
//               }
//             >
//               Deposit
//             </span>
//           </span>
//         ),
//       },
//     ],
//     [navigate]
//   );

//   return (
//     <div className="settings-main">
//       <Helmet>
//         <title>{config.APP_NAME}</title>
//       </Helmet>

//       {/* Est. Assets Header */}
//       <div className="settings-change-container asset-tab">
//         <JustifyBetween>
//           <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
//             <div style={{ color: theme.colors.black }}>Est. Assets</div>
//             <p className="last-change-date">
//               <span style={{ color: theme.colors.black }}>
//                 {availBalTotal?.toFixed(2)}{" "}
//               </span>
//               <img src="/Logo/Icons/tild.svg" alt="~" />{" "}
//               <span style={{ color: theme.colors.black }}>USD</span>
//             </p>
//           </div>

//           <JustifyBetween>
//               <Button
//               onClick={() => navigate(ROUTES.DEPOSIT)}
//               className="spot-deposit-btn"
//             >
//               <img src="/Logo/Icons/deposit.svg" alt="Deposit"/>
//               <span className="deposit-btn-span"  style={{color: "black"}}>Deposit</span>
//             </Button>
//             <Button
//               onClick={() => navigate(ROUTES.WITHDRAW)}
//               className="spot-withdraw-btn"
//             >
//               <img src="/Logo/Icons/withdrawal.svg" alt="Withdraw" />
//               <span className="withdraw-btn-span">Withdrawal</span>
//             </Button>
//           </JustifyBetween>
//         </JustifyBetween>
//       </div>

//       {/* Search + Balances Table */}
//       <div className="settings-change-container asset-tab">
//         <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
//           <StyledSearchInput
//             size="large"
//             placeholder="Search by coin/token"
//             showSearch
//             prefixIcon={<AiOutlineSearch />}
//             onChange={async (value) => {
//               await incrementSearch(value).unwrap();
//               navigate(ROUTES.COINDETAILS.replace(":id", value));
//             }}
//             onSearch={(value) => setSearchValue(value.toLowerCase())}
//             options={searchMarketData}
//             style={{ flex: 1}}
//           />
          
// {/* add choose option */}

//           <div style={{ width: "15rem", border: "2px solid red"}}>
//             <StyledAssetSelect
              // value={accountType}
//               onChange={setAccountType}
//               options={[
//                 { value: 'spot', label: 'Spot' },
//                 { value: 'perpetual', label: 'Perpetual' }
//               ]}
//             />
//           </div>
//         </div>

//         <StyledMarketTable style={{border: "2px solid red"}}
//           pagination={false}
//           columns={columns}
//           dataSource={rows}
//         />

        //   {accountType === "perpetual" && (
        //   <div style={{ textAlign: "center", marginTop: 20, color: "gray" }}>
        //     Perpetual balances are not available yet.
        //   </div>
        // )}

//       </div>
//     </div>
//   );
// };

// export default Asset;



import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Button, Select } from "antd";
import styled, { useTheme } from "styled-components";
import { JustifyBetween, StyledMarketTable } from "../Asset.styles";
import { useScrollTop } from "../../../Hooks/useScrollTop";
import { AiOutlineSearch } from "react-icons/ai";
import {
  useGetAccountInfoQuery,
  useGetSpotAccountInfoQuery,
} from "../../../Services/Transaction";
import CoinJson from "../../../Constants/Coin.json";
import { Helmet } from "react-helmet-async";
import { StyledTableSpan } from "../../../GlobalStyles";
import { ROUTES } from "../../../Constants/Routes";
import { StyledSearchInput } from "../../Market/Market.styles";
import {
  useGetSearchMarketDataQuery,
  useIncrementSearchMutation,
} from "../../../Services/Market";
import { config } from "../../../config";
import { useSelector } from "react-redux";

const StyledAssetSelect = styled(Select)`
  && {
    width: 100%;
    height: 48px;
    border: 1px solid ${(props) => props.theme.colors.grey.semiLight};
    border-radius: 8px;
    background: ${(props) => props.theme.colors.white};
    color: ${(props) => props.theme.colors.black};
    font-size: ${(props) => props.theme.typography.text1};
    transition: all 0.25s ease;

    &:focus {
      border-color: ${(props) => props.theme.colors.blue.dark};
      box-shadow: 0 0 8px rgba(0, 123, 255, 0.25);
      outline: none;
    }

    .ant-select-arrow {
      color: ${(props) => props.theme.colors.black};
    }

    .ant-select-selector {
      height: 48px !important;
      border: none !important;
      background: transparent !important;
      padding: 0 14px !important;
      display: flex !important;
      align-items: center !important;
    }

    .ant-select-selection-item {
      color: ${(props) => props.theme.colors.black} !important;
      font-size: ${(props) => props.theme.typography.text1} !important;
    }
  }
`;

const Asset = ({ navigate }) => {
  const theme = useTheme();
  const token = useSelector((state) => state.global.token);

  // dropdown selection (spot or perpetual)
  const [accountType, setAccountType] = useState("spot");

  // fetch Spot balances only if accountType === "spot"
  const { data: accountInfo } = useGetAccountInfoQuery(
    {},
    { skip: !token || accountType !== "spot" }
  );
console.log("Account Info:", accountInfo);

  // compute total (simple sum of free balances)
  const [availBalTotal, setAvailBalTotal] = useState(0);
  const [assetType, setAssetType] = useState("spot");

  const spotRows = useMemo(() => {
    return (
      accountInfo?.data.map((item) => ({
        key: item?.asset,
        asset: item?.asset,
        free: item?.free,
        locked: item?.locked,
      })) || []
    );
  }, [accountInfo]);

  const { data: perpetualInfo } = useGetAccountInfoQuery(
    {},
    { skip: !token }
  );
  console.log("Perpetual Account Info:", perpetualInfo);

  const perpetualRows = useMemo(() => {
    return (
      perpetualInfo?.data.map((item) => ({
        key: item?.asset,
        asset: item?.asset,
        free: item?.free,
        locked: item?.locked,
      })) || []
    );
  }, [perpetualInfo]);


  const calculateTotal = useCallback(() => {
    if (accountInfo?.data) {
      const total = accountInfo.data.reduce(
        (acc, item) => acc + parseFloat(item.free || 0),
        0
      );
      setAvailBalTotal(total);
    } else {
      setAvailBalTotal(0);
    }
  }, [accountInfo]);
  useEffect(() => {
    calculateTotal();
  }, [calculateTotal]);

  // search state
  const [searchValue, setSearchValue] = useState("");
  const [incrementSearch] = useIncrementSearchMutation();
  const { data: searchMarketData } = useGetSearchMarketDataQuery(
    { search: searchValue, quote_asset: "USDT" },
    { skip: searchValue.length === 0 }
  );

  useScrollTop();

  // 6) Table columns
  const columns = useMemo(
    () => [
      {
        title: "Coin",
        dataIndex: "asset",
        key: "asset",
        render: (asset) => (
          <div style={{ display: "flex", gap: 9, alignItems: "center" }}>
            <img
              src={CoinJson[asset]}
              alt={`${asset} icon`}
              style={{ height: 30 }}
            />
            <StyledTableSpan>{asset}</StyledTableSpan>
          </div>
        ),
      },
      {
        title: "Available",
        dataIndex: "free",
        key: "free",
        align: "center",
        render: (free) => <span>{free || "0"}</span>,
      },
      {
        title: "Frozen",
        dataIndex: "locked",
        key: "locked",
        align: "center",
        render: (locked) => <span>{locked || "0"}</span>,
      },
      {
        title: "Operation",
        key: "operation",
        align: "center",
        render: (_, record) => (
          <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            <Button
              type="primary"
              size="small"
              onClick={() => navigate(ROUTES.DEPOSIT.replace(":id", record.asset))}
            >
              Deposit
            </Button>
            <Button
              danger
              size="small"
              onClick={() =>
                navigate(ROUTES.WITHDRAW.replace(":id", record.asset))
              }
            >
              Withdraw
            </Button>
          </div>
        ),
      },
    ],
    [navigate]
  );

  return (
    <div className="settings-main">
      <Helmet>
        <title>{config.APP_NAME}</title>
      </Helmet>

      {/* Est. Assets Header */}
      <div className="settings-change-container asset-tab">
        <JustifyBetween>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <div style={{ color: theme.colors.black }}>Est. Assets</div>
            <p className="last-change-date">
              <span style={{ color: theme.colors.black }}>
                {availBalTotal?.toFixed(2)}
              </span>
              <img src="/Logo/Icons/tild.svg" alt="~" />{" "}
              <span style={{ color: theme.colors.black }}>USD</span>
            </p>
          </div>
        </JustifyBetween>
      </div>

      {/* Search + Balances Table */}
      <div className="settings-change-container asset-tab">
        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <StyledSearchInput
            size="large"
            placeholder="Search by coin/token"
            prefixIcon={<AiOutlineSearch />}
            onChange={async (value) => {
              await incrementSearch(value).unwrap();
              navigate(ROUTES.COINDETAILS.replace(":id", value));
            }}
            onSearch={(value) => setSearchValue(value.toLowerCase())}
            options={searchMarketData}
            style={{ flex: 1 }}
          />

          {/* choose option */}
          <div style={{ width: "15rem" }}>
            <StyledAssetSelect
              value={assetType}
              onChange={(val) => setAssetType(val)}
              options={[
                { value: "spot", label: "Spot" },
                { value: "perpetual", label: "Perpetual" }
              ]}
            />

          </div>
        </div>

        <StyledMarketTable
          pagination={false}
          columns={columns}
          dataSource={assetType === "spot" ? spotRows:perpetualRows}
        />

        {accountType === "perpetual" && (
          <div style={{ textAlign: "center", marginTop: 20, color: "gray" }}>
            Perpetual balances are not available yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default Asset;
