import React , {useEffect , useState} from 'react'

const UserCrud = () => {
    const [user , setUser] = useState([]);
    const [loading , setLoading] = useState(false);
    const [error , setError] = useState("");
    const [name , setName] = useState("");
    const [Email , setEmail] = useState("");



    useEffect(() => {
        const fetchUsers = async ()=>{
            try {
                setLoading(true);
                setError("")
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if(!response.ok) throw new Error("Failed to fetch users");
                const data = await response.json();
                setUser(data);
            }
            catch(error) {
                setError(error.massage || "undefind error")
            }
            finally {
                setLoading(false)
            }
        }
        fetchUsers();

    },[])


    const Add = (e)=>{
        e.preventDefault() ;
        if (!name.trim() || !Email.trim())
            return;

        const newUser = {
            id:Date.now(),
            name:name.trim(),
            Email:Email.trim()
        };

        setUser((prev)=>[newUser,...prev]);
        setName("")
        setEmail("")
    }

    const Delete = (id) => setUser((prev)=>prev.filter((userr)=>userr.id !== id));

    console.log("users" , user)





  return (
    <div className=" p-4 space-y-4">
        <h2 className="text-xl font-bold">lists of users</h2>
        <form onSubmit={Add} className="grid grid-cols-1 md:grid-cols-1 gap-3">
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)}
            placeholder='Your Name' className="border rounded-lg  px-3 py-2" />

            <input type="Email" value={Email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email"
            className="border rounded-lg  px-3 py-2" />
            <button type="submit" className="bg-pink-400 text-white rounded-lg px-4 py-2"> Add user</button>
        </form>

        {loading && <p> loading ....</p>}
        {error && <p className="text-red-700"> error </p>}


        <ul>
        {user.map((userr) => (
                    <li key={userr.id} className="bg-blue-200 rounded flex items-center justify-between py-2 ">
                        <div>
                            <p className="font-medium">{userr.name}</p>
                            <p className="text-sm text-gray-500">{userr.email}</p>
                        </div>
                        <button  onClick={()=>Delete(userr.id)} className="bg-black text-pink-600 border rounded-xl px-2 py-1 rouned-lg w-[100px]">
                            Delete
                        </button>

                    </li>
                ))}
        </ul>
    </div>
  )
}

export default UserCrud