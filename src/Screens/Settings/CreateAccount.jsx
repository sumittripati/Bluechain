// import React, { useState } from 'react';
// import { Button, Input, Form } from 'antd';
// import { useNavigate, useParams } from 'react-router';
// import { toast } from 'react-toastify';
// import { useCreateAccountMutation } from '../../Services/Auth';
// import { CreateAccountContainer } from './CreateAccount.styles';

// const CreateAccount = () => {
//   const [email, setEmail] = useState('');
//   const navigate = useNavigate();
//   const { type } = useParams();
//   const [createAccount] = useCreateAccountMutation(); 

//   const handleSubmit = async () => {
//     try {
//       const response = await createAccount({ email, accountType: type }).unwrap();
//       toast.success(response.message);
//       navigate('/'); // Redirect to home or appropriate page after account creation
//     } catch (error) {
//       toast.error(error.data.message);
//     }
//   };

//   return (
//     <CreateAccountContainer>
//       <h2 style={{paddingBottom: "1rem"}}>Create {type} Account</h2>
//       <Form onFinish={handleSubmit}>
//         <Form.Item
//           label="Email" className='labelEmail'
//           rules={[{ required: true, message: 'Please input your email!' }]}
//         >
//           <Input
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//           />
//         </Form.Item>
//         <Form.Item>
//           <Button type="primary" htmlType="submit">
//             Create Account
//           </Button>
//         </Form.Item>
//       </Form>
//     </CreateAccountContainer>
//   );
// };

// export default CreateAccount;
