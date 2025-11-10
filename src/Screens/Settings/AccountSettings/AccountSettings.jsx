// import { Button, Card, Col, Flex, Popconfirm, Popover, Row, Switch } from "antd";
// import { AccountSettingsContainer } from "../Settings.styles";
// import { ROUTES } from "../../../Constants/Routes";
// import { useNavigate } from "react-router";
// import LoginStatusManagement from "./Components/LoginStatusManagement/LoginStatusManagement";
// import LoginHistory from "./Components/LoginHistory/LoginHistory";
// import { useScrollTop } from "../../../Hooks/useScrollTop";
// import { useRef, useState } from "react";
// import {
//   useFreezeAccountMutation,
//   useGetUserQuery,
//   useCreateAccountMutation,
// } from "../../../Services/Auth";
// import { useGetAccountDetailsQuery, useCreateSubAccountMutation } from "../../../Services/Account";
// import VerifyTotp from "./Components/VerifyTotp/VerifyTotp";
// import FadeLoader from "../../../Components/FadeLoader/FadeLoader";
// import BindMobile from "../../../Components/BindMobile/BindMobile";
// import BindTotp from "../../../Components/BindTotp/BindTotp";
// import { toast } from "react-toastify";
// import { useSelector } from "react-redux";
// import { EditIcon } from "../../../Components/Icons/Icons";
// import { capitalizeWord } from "../../../Utils/common";
// import { useEffect } from "react";
// import axios from 'axios'
// import Column from "antd/es/table/Column";
// import { StyledLoginButton } from "../../../GlobalStyles";

// const AccountSettings = () => {
//   const navigate = useNavigate();
//   const bindMobileRef = useRef();
//   const bindTotpRef = useRef();

//   const [loadingType, setLoadingType] = useState(""); // Add loadingType state
//   const [isVerifyTotpModal, setIsVerifyTotpModal] = useState(false);

//   const [freezeAccount, { isLoading: freezeAccountLoading }] =
//     useFreezeAccountMutation();

//   const [createAccount, { isLoading: createAccountLoading }] =
//     useCreateAccountMutation();

//   const token = useSelector((state) => state.global.token);

//   const { data: user, isLoading: userDetailsLoading } = useGetUserQuery(
//     {},
//     { skip: !token }
//   );

//   const handleOk = () => setIsVerifyTotpModal(false);
//   const handleCancel = () => setIsVerifyTotpModal(false);


// // Email and creation account

// // Getting Email
//   const [email, setEmail] = useState("");

//   const { data: accountDetails } = useGetAccountDetailsQuery();;
//   console.log("Account Details Raw:", accountDetails?.data);

//   // Extract status array safely
//   // console.log("Account Details:", accountDetails.data);
//   const statuses = accountDetails?.data?.status || [];
//   // Get first two status flags (if they exist)
//   const isFuture1 = statuses[0]?.isFutureEnabled ?? false;
//   const isFuture2 = statuses[1]?.isFutureEnabled ?? false;

//   // Determine button disabled state dynamically
//   const disableSpot =
//     statuses.length === 1 ? !isFuture1 : !isFuture1 || !isFuture2;

//   const disableFutures =
//     statuses.length === 1 ? isFuture1 : isFuture1 || isFuture2;

//   useEffect(() => {
//     const storedEmail = localStorage.getItem("subAccountEmail");
//     if (storedEmail) {
//       setEmail(storedEmail);
//     }
//   }, []);

// // Button Click Handler for account creation
//   const subAccountEmail=localStorage.getItem("subAccountEmail");
//   const [accountType, setAccountType] = useState("spot");

//   useEffect(() => {
//     if (disableFutures) {
//       setAccountType("spot");
//     } else {
//       setAccountType("futures");
//     }
//   }, [disableFutures]);
//   console.log("Account Type that can be created:", accountType);  
//   const [createSubAccount] = useCreateSubAccountMutation();

//   const handleCreate = async () => {
//     try {
//       await createSubAccount({ email: subAccountEmail, Type: accountType }).unwrap();
//       console.log("Subaccount created:", data);
//     } catch (err) {
//       console.error("Error creating subaccount:", err);
//     }
//   };

//   useScrollTop();

//   return (
//     <AccountSettingsContainer>
//       {userDetailsLoading && <FadeLoader />}
//       {/* Profile Section */}
//       <div className="profile-container">
//         <img src="/Logo/Icons/profilepicture.svg" alt="profile" />
//         <div className="user-details">
//           <div className="user-details-inner">
//             <p className="username">{capitalizeWord(user?.user?.email)}</p>
//             <span>
//               <EditIcon />
//             </span>
//           </div>
//           <div>
//             <label className="label">Email : </label>
//             {/* <span className="value">{user?.user?.email}</span> */}
//              <span className="value">{email}</span>
//           </div>
//         </div>
//       </div>

//       {/* Settings Section */}
//       <div className="settings-main">
//         {/* Account Verification */}
//         <p className="title">Account Verification</p>
//         <div className="settings">
//           {/* Email */}
//           <div className="single-setting">
//             <div className="label-container">
//               <img src="/Logo/Icons/mail.svg" className="mail_icon" alt="mail" />
//               <label>Email</label>
//             </div>
//             <div className="label-container">
//               <img src="/Logo/Icons/tick.svg" alt="tick" />
//               <span>{user?.user?.email}</span>
//             </div>
//             <div className="label-container">
//               {/* <Button disabled className="change-btn">
//                 Change
//               </Button> */}
//             </div>
//           </div>

//           {/* Mobile Binding (Uncomment when ready) */}
//           {/*
//           <div className="single-setting">
//             <div className="label-container">
//               <img src="/Logo/Icons/phone.svg" alt="mail" />
//               <label>Mobile</label>
//             </div>
//             <div className="label-container">
//               {user?.user?.phone_flag ? (
//                 <>
//                   <img src="/Logo/Icons/tick.svg" alt="tick" />
//                   <span>{user?.user?.phone_number}</span>
//                 </>
//               ) : (
//                 <>
//                   <img src="/Logo/Icons/disable-tick.svg" alt="tick" />
//                   <span>Unbound</span>
//                 </>
//               )}
//             </div>
//             <div className="label-container">
//               <Button
//                 onClick={() => bindMobileRef?.current?.showModal()}
//                 className="change-btn"
//               >
//                 {user?.user?.phone_number ? "Change" : "Bind"}
//               </Button>
//               <BindMobile ref={bindMobileRef} />
//             </div>
//           </div>
//           */}

//           {/* TOTP */}
//           <div className="single-setting">
//             <div className="label-container">
//               <img src="/Logo/Icons/google.svg" alt="mail" />
//               <label>TOTP</label>
//             </div>
//             <div className="label-container">
//               {user?.user?.totp_flag ? (
//                 <>
//                   <img src="/Logo/Icons/tick.svg" alt="tick" />
//                   <span>Set</span>
//                 </>
//               ) : (
//                 <>
//                   <img src="/Logo/Icons/disable-tick.svg" alt="tick" />
//                   <span>Unbound</span>
//                 </>
//               )}
//             </div>
//             <div className="label-container">
//               {user?.user?.totp_flag ? (
//                 <>
//                   <Switch
//                     checked={user?.user?.totp_flag}
//                     onChange={() => setIsVerifyTotpModal(true)}
//                   />
//                   <VerifyTotp
//                     isModalOpen={isVerifyTotpModal}
//                     handleOk={handleOk}
//                     handleCancel={handleCancel}
//                   />
//                 </>
//               ) : (
//                 <Button
//                   onClick={() => bindTotpRef?.current?.showModal()}
//                   className="change-btn"
//                 >
//                   Bind
//                 </Button>
//               )}
//               <BindTotp ref={bindTotpRef} />
//             </div>
//           </div>
//         </div>
// {/* add button for creating Account */}
//         <div className="account-buttons"> 
            
//           {disableSpot ? (
//             <Popover
//               content="You already have a Spot account."
//             >
//               <StyledLoginButton disabled >
//                 Create Spot Account
//               </StyledLoginButton>
//             </Popover>
//           ) : (
//               <Popconfirm
//                 title="Are you sure you want to create a Spot Account?"
//                 onConfirm={handleCreate}   // ✅ call API here if user clicks Yes
//                 onCancel={() => { }}        // optional: just closes popover
//                 okText="Yes"
//                 cancelText="No"
//               >
//             <StyledLoginButton disabled={disableSpot} >
//               Create Spot Account
//             </StyledLoginButton>
//             </Popconfirm>
//           )}

//           {disableFutures ? (
//             <Popover
//               content="You have already have a futures account."
//             >
//               <StyledLoginButton disabled >
//                 Create Futures Account
//               </StyledLoginButton>
//             </Popover>
//           ) : (
//               <Popconfirm
//                 title="Are you sure you want to create a Futures Account?"
//                 onConfirm={handleCreate}   // ✅ call API here if user clicks Yes
//                 onCancel={() => { }}        // optional: just closes popover
//                 okText="Yes"
//                 cancelText="No"
//               >
//             <StyledLoginButton disabled={disableFutures}>
//               Create Futures Account
//             </StyledLoginButton>
//             </Popconfirm>
//           )}


//         </div>
//         {/* Advanced Settings */}
//         <p className="title">Advanced Settings</p>
//         <Row gutter={[22, 22]}>
//           <Col md={{ span: 12 }} sm={{ span: 24 }} xs={{ span: 24 }}>
//             <Card className="settings-card">
//               <img src="/Logo/Icons/resetlock.svg" alt="reset-lock" />
//               <p className="card-title">Password</p>
//               <p className="card-label">For login password management</p>
//               <Row align="middle" className="my-flex" justify="space-between">
//                 <Col>
//                   <Button
//                     onClick={() => navigate(ROUTES.RESETPASSWORD)}
//                     className="account-manage-btn"
//                   >
//                     Reset
//                   </Button>
//                 </Col>
//               </Row>
//             </Card>
//           </Col>
//           <Col md={{ span: 12 }} sm={{ span: 24 }} xs={{ span: 24 }}>
//             <Card className="settings-card">
//               <img src="/Logo/Icons/blockuser.svg" alt="block-user" />
//               <p className="card-title">Account Management</p>
//               <Row className="my-flex" gutter={48}>
//                 <Col>
//                   <Button
//                     loading={freezeAccountLoading}
//                     onClick={async () => {
//                       if (user?.user?.acc_freeze) {
//                         const response = await freezeAccount(user?.user?.email).unwrap();
//                         toast.success(response?.message);
//                       } else {
//                         navigate(ROUTES.FORBID.replace("basic/", ""));
//                       }
//                     }}
//                     className="account-manage-btn"
//                   >
//                     {user?.user?.acc_freeze ? "Unfreeze" : "Freeze"}
//                   </Button>
//                 </Col>
//               </Row>
//             </Card>
//           </Col>
//         </Row>
//         {/* Login History & Status */}
//         <LoginStatusManagement />
//         <LoginHistory />
//       </div>
//     </AccountSettingsContainer>
//   );
// };

// export default AccountSettings;







import { Button, Card, Col, Popconfirm, Popover, Row, Switch } from "antd";
import { AccountSettingsContainer } from "../Settings.styles";
import { ROUTES } from "../../../Constants/Routes";
import { useNavigate } from "react-router";
import LoginStatusManagement from "./Components/LoginStatusManagement/LoginStatusManagement";
import LoginHistory from "./Components/LoginHistory/LoginHistory";
import { useScrollTop } from "../../../Hooks/useScrollTop";
import { useRef, useState, useEffect } from "react";
import {
  useFreezeAccountMutation,
  useGetUserQuery,
  useCreateAccountMutation,
} from "../../../Services/Auth";
import {
  useGetAccountDetailsQuery,
  useCreateSubAccountMutation,
} from "../../../Services/Account";
import VerifyTotp from "./Components/VerifyTotp/VerifyTotp";
import FadeLoader from "../../../Components/FadeLoader/FadeLoader";
import BindMobile from "../../../Components/BindMobile/BindMobile";
import BindTotp from "../../../Components/BindTotp/BindTotp";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { EditIcon } from "../../../Components/Icons/Icons";
import { capitalizeWord } from "../../../Utils/common";
import { StyledLoginButton } from "../../../GlobalStyles";

const AccountSettings = () => {
  const navigate = useNavigate();
  const bindMobileRef = useRef();
  const bindTotpRef = useRef();

  const [isVerifyTotpModal, setIsVerifyTotpModal] = useState(false);

  const [freezeAccount, { isLoading: freezeAccountLoading }] =
    useFreezeAccountMutation();
  const [createAccount, { isLoading: createAccountLoading }] =
    useCreateAccountMutation();

  const token = useSelector((state) => state.global.token);

  // ✅ always refetch fresh data when mounted
  const { data: user, isLoading: userDetailsLoading } = useGetUserQuery(
    {},
    { skip: !token, refetchOnMountOrArgChange: true }
  );

  // ✅ force refetch for account details to avoid 304 cache issue
  const {
    data: accountDetails,
    isLoading: accountDetailsLoading,
    refetch,
  } = useGetAccountDetailsQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
  });
  console.log("Account Details Raw:", accountDetails?.data);
  const [email, setEmail] = useState("");
  useEffect(() => {
    const storedEmail = localStorage.getItem("subAccountEmail");
    if (storedEmail) {
      setEmail(storedEmail.replace(/"/g, "")); // clean JSON quotes
    }
  }, []);

  // ✅ Extract statuses safely
  const statuses = accountDetails?.data?.status || [];
  const isFuture1 = statuses[0]?.isFutureEnabled ?? false;
  const isFuture2 = statuses[1]?.isFutureEnabled ?? false;

  // ✅ Button disable logic
  const disableSpot = statuses.length === 1 ? !isFuture1 : !isFuture1 || !isFuture2;
  const disableFutures = statuses.length === 1 ? isFuture1 : isFuture1 || isFuture2;

  // ✅ Account type state
  const [accountType, setAccountType] = useState("spot");
  useEffect(() => {
    if (disableFutures) {
      setAccountType("spot");
    } else {
      setAccountType("futures");
    }
  }, [disableFutures]);

  const [createSubAccount] = useCreateSubAccountMutation();

  const handleCreate = async () => {
    try {
      const subAccountEmail = localStorage.getItem("subAccountEmail")?.replace(/"/g, "");
      if (!subAccountEmail) {
        toast.error("No subaccount email found. Please refresh page.");
        return;
      }
      const res = await createSubAccount({
        email: subAccountEmail,
        Type: accountType,
      }).unwrap();
      if(!res.success){
        toast.error(res?.message || "Failed to create subaccount");
        return;
      }
      toast.success("Subaccount created successfully!");
      console.log("Subaccount created:", res);
      refetch(); // refresh data after creation
    } catch (err) {
      console.error("Error creating subaccount:", err);
      toast.error(err?.data?.message || "Failed to create subaccount");
    }
  };

  const handleOk = () => setIsVerifyTotpModal(false);
  const handleCancel = () => setIsVerifyTotpModal(false);

  useScrollTop();

  return (
    <AccountSettingsContainer>
      {(userDetailsLoading || accountDetailsLoading) && <FadeLoader />}

      {/* Profile Section */}
      <div className="profile-container">
        <img src="/Logo/Icons/profilepicture.svg" alt="profile" />
        <div className="user-details">
          <div className="user-details-inner">
            <p className="username">{capitalizeWord(user?.user?.email || "")}</p>
            <span>
              <EditIcon />
            </span>
          </div>
          <div>
            <label className="label">Email : </label>
            <span className="value">{email}</span>
          </div>
        </div>
      </div>

      {/* Settings Section */}
      <div className="settings-main">
        {/* Account Verification */}
        <p className="title">Account Verification</p>
        <div className="settings">
          {/* Email */}
          <div className="single-setting">
            <div className="label-container">
              <img src="/Logo/Icons/mail.svg" className="mail_icon" alt="mail" />
              <label>Email</label>
            </div>
            <div className="label-container">
              <img src="/Logo/Icons/tick.svg" alt="tick" />
              <span>{user?.user?.email}</span>
            </div>
          </div>

          {/* TOTP */}
          <div className="single-setting">
            <div className="label-container">
              <img src="/Logo/Icons/google.svg" alt="mail" />
              <label>TOTP</label>
            </div>
            <div className="label-container">
              {user?.user?.totp_flag ? (
                <>
                  <img src="/Logo/Icons/tick.svg" alt="tick" />
                  <span>Set</span>
                </>
              ) : (
                <>
                  <img src="/Logo/Icons/disable-tick.svg" alt="tick" />
                  <span>Unbound</span>
                </>
              )}
            </div>
            <div className="label-container">
              {user?.user?.totp_flag ? (
                <>
                  <Switch
                    checked={user?.user?.totp_flag}
                    onChange={() => setIsVerifyTotpModal(true)}
                  />
                  <VerifyTotp
                    isModalOpen={isVerifyTotpModal}
                    handleOk={handleOk}
                    handleCancel={handleCancel}
                  />
                </>
              ) : (
                <Button
                  onClick={() => bindTotpRef?.current?.showModal()}
                  className="change-btn"
                >
                  Bind
                </Button>
              )}
              <BindTotp ref={bindTotpRef} />
            </div>
          </div>
        </div>

        {/* Add buttons for creating accounts */}
        <div className="account-buttons">
          {disableSpot ? (
            <Popover content="You already have a Spot account.">
              <StyledLoginButton disabled>Create Spot Account</StyledLoginButton>
            </Popover>
          ) : (
            <Popconfirm
              title="Are you sure you want to create a Spot Account?"
              onConfirm={handleCreate}
              okText="Yes"
              cancelText="No"
            >
              <StyledLoginButton>Create Spot Account</StyledLoginButton>
            </Popconfirm>
          )}

          {disableFutures ? (
            <Popover content="You already have a Futures account.">
              <StyledLoginButton disabled>Create Futures Account</StyledLoginButton>
            </Popover>
          ) : (
            <Popconfirm
              title="Are you sure you want to create a Futures Account?"
              onConfirm={handleCreate}
              okText="Yes"
              cancelText="No"
            >
              <StyledLoginButton>Create Futures Account</StyledLoginButton>
            </Popconfirm>
          )}
        </div>

        {/* Advanced Settings */}
        <p className="title">Advanced Settings</p>
        <Row gutter={[22, 22]}>
          <Col md={{ span: 12 }} sm={{ span: 24 }}>
            <Card className="settings-card">
              <img src="/Logo/Icons/resetlock.svg" alt="reset-lock" />
              <p className="card-title">Password</p>
              <p className="card-label">For login password management</p>
              <Row align="middle" justify="space-between">
                <Col>
                  <Button
                    onClick={() => navigate(ROUTES.RESETPASSWORD)}
                    className="account-manage-btn"
                  >
                    Reset
                  </Button>
                </Col>
              </Row>
            </Card>
          </Col>

          <Col md={{ span: 12 }} sm={{ span: 24 }}>
            <Card className="settings-card">
              <img src="/Logo/Icons/blockuser.svg" alt="block-user" />
              <p className="card-title">Account Management</p>
              <Row gutter={48}>
                <Col>
                  <Button
                    loading={freezeAccountLoading}
                    onClick={async () => {
                      if (user?.user?.acc_freeze) {
                        const response = await freezeAccount(user?.user?.email).unwrap();
                        toast.success(response?.message);
                      } else {
                        navigate(ROUTES.FORBID.replace("basic/", ""));
                      }
                    }}
                    className="account-manage-btn"
                  >
                    {user?.user?.acc_freeze ? "Unfreeze" : "Freeze"}
                  </Button>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>

        {/* Login History & Status */}
        <LoginStatusManagement />
        <LoginHistory />
      </div>
    </AccountSettingsContainer>
  );
};

export default AccountSettings;

