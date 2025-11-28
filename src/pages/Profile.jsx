import { useState, useEffect } from "react"
import api from "../services/api"
function Profile() {

    const [user, userSet] = useState(null)

    useEffect(() => {
        api.get('/users/1')
            .then((response) => { userSet(response.data) })
            .catch(error => { console.log(error) })

    }, [])

    return (
        <div>
            <h1>Profile Page</h1>
            {
                user ? (
                    <div className="profile-constainer">
                        <h1>Profile Details</h1>
                        <h1>Name:{user.name }</h1>
                        <h1>Username:{user.username }</h1>
                        <h1>Email:{ user.email}</h1>
                        <h1>Address:{ user.address?.street},{user.address?.city}</h1>
                        <h1>zipcode:{user.address?.zipcode }</h1>
                    </div>
                ) : (
                    <p>Loading...</p>
                )

            }
        </div>
    )
}
export default Profile;