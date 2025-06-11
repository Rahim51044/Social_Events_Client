export const joinEventApplicationsPromise = email =>{
    return fetch(`http://localhost:3000/joinApplications?email=${email}`)
}