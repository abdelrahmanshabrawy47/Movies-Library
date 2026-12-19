import users from "../data/Users";
import '../styles/users.css'
import { useEffect , useState } from 'react';

function Users() {
    const [ search , setSearch ] = useState("");
    console.log(search);
    console.log(setSearch);
    
    useEffect(()=>{
        
    },[])

    // fetch('https://fooapi.com/api/users')
    //     .then(res => res.json())
    //     .then(data => console.log(data))
    return (
        <div className="users-page">
            <h1>Users</h1>

            <div className="users-container">
                {users.map((item) => (
                    <div className="user-card" key={item.id}>
                        <div className="user-avatar">
                            {item.firstName.charAt(0)}
                        </div>

                        <h2>{item.firstName}</h2>
                        <p>Age: <span>{item.age}</span></p>
                        <p>Email: <span>{item.email}</span></p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Users;