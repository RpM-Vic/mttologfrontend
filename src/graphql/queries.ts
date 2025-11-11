import { gql, GraphQLClient } from 'graphql-request';

const location = window.location.origin
const apiUrl='/api/graphql'
const endpoint=location+apiUrl

const client = new GraphQLClient(endpoint);

export async function getPreventives() {
  const query = gql`
    query{
      preventives {
        description
        periodicity
        preventiveID
      }
    }
  `;
  try{
    const {preventives}= await client.request(query)
    return preventives
  }
  catch(error){
    return error
  }
}

export async function getOrderById(order_id: number) {
  const query = gql`
    query getOrderById($order_id: Int!) {
      order(order_id: $order_id) {
        order_id
        finished_date
        preventives {
          description
          denomination_id
          periodicity_id
        }
      }
    }
  `;
  
  const variables = { order_id };
  
  try {
    const { order } = await client.request(query, variables);
    return order;
  } catch (error) {
    return error;
  }
}

export async function getOrders() {
  const query=gql`
    query{
    orders {
      user_id
      order_id
      creation_date
      finished_date
      notes
    }
  }
  `
  try{
    const {orders}=await client.request(query)
    return orders
  }catch(error){
      return error
  }
}

export const getUsers=async()=>{
  const query=gql`
query ugetUsers{
  users {
    name
    user_id
  }
}
  `
  try{
    const {users}=await client.request(query)
    return users
  }catch(error){
      return error
  }
}

export const createOrder = async (user_id: string, sub_area_id: number) => {
  const mutation = gql`
    mutation CreateOrder($user_id: String!, $sub_area_id: Int!) {
      createOrder(user_id: $user_id, sub_area_id: $sub_area_id) {
        order_id
        user_id
        sub_area_id
        creation_date
      }
    }
  `;
  
  try {
    const variables = {
      user_id,
      sub_area_id
    };
    
    const order = await client.request(mutation, variables);
    return order;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error; // Better to throw than return the error
  }
};



export const editOrder = async (input:{
  order_id:number,
  notes?:string
  finished_date?:string
}) => {
  const mutation = gql`
  mutation editOrder($input:editOrderInput) {
    editOrder(input:$input){
      notes
      order_id
      finished_date
    }
  }
  `;
  
  try {
    const variables = {
      input
    };
    
    const order = await client.request(mutation, variables);
    return order;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error; // Better to throw than return the error
  }
};

