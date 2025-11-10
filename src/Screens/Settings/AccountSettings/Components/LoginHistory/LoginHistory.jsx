import { useGetLoginHistoryQuery } from "../../../../../Services/User";
import { StyledLoginTable } from "../../../Settings.styles";

const columns = [
  { key: "time", dataIndex: "time", title: "Time" },
  { key: "device", dataIndex: "device", title: "Device" },
  { key: "ip", dataIndex: "ip", title: "IP" },
  { key: "location", dataIndex: "location", title: "Location" },
];

const LoginHistory = () => {
  const { data, isLoading, isError } = useGetLoginHistoryQuery();

  return (
    <>
      <p className="title">Login History</p>
      <StyledLoginTable
        pagination={false}
        columns={columns}
        scroll={{ y: 200 }}
        rowKey={(record, index) => record?.ip || index} // unique key for rows
        loading={isLoading}
        dataSource={data?.loginHistory || []} // fallback to empty array
      />
      {isError && <p style={{ color: "red" }}>Failed to load login history.</p>}
    </>
  );
};

export default LoginHistory;






// import React from 'react'

// const LoginHistory = () => {
//   return (
//     <div>
//       hiii
//     </div>
//   )
// }

// export default LoginHistory
