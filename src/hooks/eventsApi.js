export const eventsCreatedByEmail = (email, accessToken) =>{
    return fetch(`https://social-events-server.vercel.app/events?email=${email}`, {
        headers: {
            authorization: `Bearer ${accessToken}`
        }
    })
    .then(res=>res.json())
}