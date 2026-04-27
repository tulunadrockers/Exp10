import React, { Component } from 'react'; 
 
class Users extends Component { 
 
 state = { 
  users: [], 
  search: '' 
 }; 

 componentDidMount() { 
  this.fetchUsers(); 
 } 
  
 componentDidUpdate(prevState) { 
  if (prevState.search !== this.state.search) { 
   this.fetchUsers(); 
  } 
 } 
 
 fetchUsers = () => { 
  fetch('https://jsonplaceholder.typicode.com/users') 
   .then(res => res.json()) 
   .then(data => { 
 
  const filtered = data.filter(user =>  user.name.includes(this.state.search) 
    ); 
 
  this.setState({ users: filtered }); 
 
   }); 
 } 
 
 handleChange = (e) => { 
  this.setState({ search: e.target.value }); 
 } 
 
 render() { 
 
  return ( 
   <div> 
 
    <h2>User List</h2> 
 
    <input 
     type="text" 
     placeholder="Search user" 
     onChange={this.handleChange} 
    /> 
 
    <ul> 
     {this.state.users.map(user => ( 
      <li > 
       {user.name} 
      </li> 
     ))} 
    </ul> 
 
   </div> 
  ) 
 
 } 
 
} 
 
export default Users;
