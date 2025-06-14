export const joinEventApplicationsPromise = (email, accessToken) =>{
    return fetch(`https://social-events-server.vercel.app/joinApplications?email=${email}`,{
        headers: {
            authorization: `Bearer ${accessToken}`
        }
    })
}