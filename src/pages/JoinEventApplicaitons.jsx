// import React, { use } from 'react';

// const JoinEventApplicaitons = ({joinEventApplicationsPromise}) => {
//     const joinEvent = use(joinEventApplicationsPromise)
//     return (
//         <div>
//             <h1 className="text-3xl">Total Join: {joinEvent.length}</h1>
//         </div>
//     );
// };

// export default JoinEventApplicaitons;



import React, { useEffect, useState } from 'react';

const JoinEventApplicaitons = ({ joinEventApplicationsPromise }) => {
    const [joinEvent, setJoinEvent] = useState([]);

    useEffect(() => {
        joinEventApplicationsPromise
            .then(res=>res.json())
            .then(data => setJoinEvent(data))
            .catch(err => console.error(err));
    }, [joinEventApplicationsPromise]);

    return (
        <div>
            <h1 className="text-3xl">Total Join: {joinEvent.length}</h1>
            <div className="overflow-x-auto p-4">
            <table className="min-w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <thead>
                    <tr className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-left text-sm uppercase">
                        <th className="px-4 py-3 border-b">#</th>
                        <th className="px-4 py-3 border-b">Event Image</th>
                        <th className="px-4 py-3 border-b">Event Name</th>
                        <th className="px-4 py-3 border-b">Event Location</th>
                        <th className="px-4 py-3 border-b">Event Date</th>
                        <th className="px-4 py-3 border-b">Email</th>
                        <th className="px-4 py-3 border-b">Applicant Name</th>
                        <th className="px-4 py-3 border-b">Mobile</th>
                    </tr>
                </thead>
                <tbody>
                    {joinEvent?.map((app, index) => (
                        <tr key={app._id || index} className="hover:bg-gray-50 dark:hover:bg-gray-600 transition">
                            <td className="px-4 py-3 border-b">{index + 1}</td>
                            <td className="px-4 py-3 border-b">
                                <img
                                    src={app.thumbnail}
                                    alt={app.thumbnail}
                                    className="w-16 h-16 object-cover rounded-md"
                                />
                            </td>
                            <td className="px-4 py-3 border-b">{app.title}</td>
                            <td className="px-4 py-3 border-b">{app.location}</td>
                            <td className="px-4 py-3 border-b">{app.date}</td>
                            <td className="px-4 py-3 border-b">{app.email}</td>
                            <td className="px-4 py-3 border-b">{app.name}</td>
                            <td className="px-4 py-3 border-b">{app.mobile}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </div>
    );
};

export default JoinEventApplicaitons;
