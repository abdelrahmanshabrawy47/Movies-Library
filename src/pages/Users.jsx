
import '../styles/users.css'
import { useEffect , useState } from 'react';

function Users() {
    const [ users , setUSers ] = useState([]);
    const [ isLoading , setIsLoading ] = useState(true);
    const [ error , setError ] = useState("");
    
    useEffect(()=>{
        fetch("https://fooapi.com/api/users")
            .then(res => {
                // if response no ok
                if(!res.ok)throw new Error("failed to load Users")
                return res.json()
            })
            .then(data => {setUSers(data.data)})
            // this code for handling the error in connection
            .catch((problem) => {setError(problem.message)})
            // Hide Loading
            .finally(()=> setIsLoading(false))
    },[])
    return (
        <div className="users-page">
            <h1>Users</h1>
            {
                isLoading && <p className='loading-text'>User Is loading ......</p>
            }

            {
                error && <p>You Have Problem in you Network</p>
            }
            {
                !isLoading  && !error && users.length === 0 && <p>No User To showing....</p>
            }
            <div className="users-container">
                {users.map((item) => (
                    <div className="user-card" key={item.id}>
                        <div className="user-avatar">
                            {item.name.charAt(0)}
                        </div>

                        <h2>{item.name}</h2>
                        <p>Age: <span>{item.age}</span></p>
                        <p>Email: <span>{item.email}</span></p>
                        <p>Gender: <span>{item.gender}</span></p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Users;